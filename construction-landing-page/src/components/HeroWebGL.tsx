import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroWebGLProps {
  blueprintMode?: boolean;
}

export const HeroWebGL: React.FC<HeroWebGLProps> = ({ blueprintMode = false }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 16);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Architectural Root Group
    const villaGroup = new THREE.Group();

    // Materials Palette
    const concreteMat = new THREE.MeshStandardMaterial({
      color: blueprintMode ? 0x9E6945 : 0xD5CDC2,
      roughness: 0.85,
      metalness: 0.1,
      wireframe: blueprintMode,
    });

    const darkSlabMat = new THREE.MeshStandardMaterial({
      color: blueprintMode ? 0xC58F6B : 0x222120,
      roughness: 0.7,
      metalness: 0.2,
      wireframe: blueprintMode,
    });

    const woodSlatMat = new THREE.MeshStandardMaterial({
      color: blueprintMode ? 0xE0A37A : 0x8C5E3C,
      roughness: 0.6,
      wireframe: blueprintMode,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: blueprintMode ? 0x9E6945 : 0xEEEEEE,
      transparent: true,
      opacity: blueprintMode ? 0.3 : 0.45,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.5,
      wireframe: blueprintMode,
    });

    // 1. Foundation Ground Podium
    const groundGeo = new THREE.BoxGeometry(16, 0.4, 12);
    const ground = new THREE.Mesh(groundGeo, concreteMat);
    ground.position.set(0, -3.2, 0);
    ground.receiveShadow = true;
    villaGroup.add(ground);

    // 2. Entry Step Cantilever Plates
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(7 - i * 0.4, 0.18, 2),
        concreteMat
      );
      step.position.set(0, -3.0 + i * 0.22, 5.5 - i * 0.5);
      step.receiveShadow = true;
      villaGroup.add(step);
    }

    // 3. Ground Floor Main Volume
    const gfVolume = new THREE.Mesh(
      new THREE.BoxGeometry(10, 2.8, 6),
      darkSlabMat
    );
    gfVolume.position.set(-1, -1.6, -0.5);
    gfVolume.castShadow = true;
    gfVolume.receiveShadow = true;
    villaGroup.add(gfVolume);

    // 4. Ground Floor Glass Facade
    const gfGlass = new THREE.Mesh(
      new THREE.BoxGeometry(7, 2.4, 0.1),
      glassMat
    );
    gfGlass.position.set(-0.5, -1.6, 2.55);
    villaGroup.add(gfGlass);

    // 5. Middle Cantilever Separation Slab
    const midSlab = new THREE.Mesh(
      new THREE.BoxGeometry(13, 0.35, 8),
      concreteMat
    );
    midSlab.position.set(0.5, 0, 0);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;
    villaGroup.add(midSlab);

    // 6. Upper Floor Cantilevered Master Box
    const upperBox = new THREE.Mesh(
      new THREE.BoxGeometry(8, 2.6, 6),
      concreteMat
    );
    upperBox.position.set(1.8, 1.5, 0.5);
    upperBox.castShadow = true;
    upperBox.receiveShadow = true;
    villaGroup.add(upperBox);

    // 7. Upper Floor Panoramic Glazing
    const upperGlass = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 2.2, 0.1),
      glassMat
    );
    upperGlass.position.set(2.8, 1.5, 3.55);
    villaGroup.add(upperGlass);

    // 8. 3D Architectural Timber Slats (Louvers)
    const slatCount = 14;
    const slatGeo = new THREE.BoxGeometry(0.08, 2.4, 0.25);
    for (let i = 0; i < slatCount; i++) {
      const slat = new THREE.Mesh(slatGeo, woodSlatMat);
      slat.position.set(-1.8 + i * 0.32, 1.5, 3.58);
      slat.castShadow = true;
      villaGroup.add(slat);
    }

    // 9. Roof Cantilever Canopy
    const roofSlab = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.3, 8.5),
      concreteMat
    );
    roofSlab.position.set(0.8, 3.0, 0.5);
    roofSlab.castShadow = true;
    villaGroup.add(roofSlab);

    // 10. Vertical Structural Columns
    const colGeo = new THREE.CylinderGeometry(0.12, 0.12, 6, 16);
    const col1 = new THREE.Mesh(colGeo, darkSlabMat);
    col1.position.set(-5.5, 0, 3.2);
    col1.castShadow = true;
    villaGroup.add(col1);

    const col2 = new THREE.Mesh(colGeo, darkSlabMat);
    col2.position.set(-5.5, 0, -3.2);
    col2.castShadow = true;
    villaGroup.add(col2);

    // 11. Subtle Perspective Grid
    const gridHelper = new THREE.GridHelper(24, 24, 0x9E6945, 0x333333);
    gridHelper.position.y = -3.22;
    if (blueprintMode) {
      gridHelper.material.opacity = 0.4;
      gridHelper.material.transparent = true;
    } else {
      gridHelper.material.opacity = 0.15;
      gridHelper.material.transparent = true;
    }
    villaGroup.add(gridHelper);

    // 12. Ambient Floating Dust/Light Particles
    const particleCount = 100;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 26;
      posArray[i + 1] = (Math.random() - 0.5) * 18;
      posArray[i + 2] = (Math.random() - 0.5) * 16;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      color: blueprintMode ? 0xBA8059 : 0xCCCCCC,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    villaGroup.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(
      blueprintMode ? 0x9E6945 : 0xFFFFFF,
      blueprintMode ? 0.8 : 0.6
    );
    scene.add(ambientLight);

    // Warm Sunset / Twilight Key Light
    const dirLight = new THREE.DirectionalLight(0xFFE8D0, 1.8);
    dirLight.position.set(12, 16, 12);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // Interior Warm Architectural Spotlights
    const interiorLight1 = new THREE.PointLight(0xFFA850, 2.2, 10);
    interiorLight1.position.set(-0.5, -1.4, 1.5);
    villaGroup.add(interiorLight1);

    const interiorLight2 = new THREE.PointLight(0xFFA850, 2.5, 10);
    interiorLight2.position.set(2.5, 1.6, 2.0);
    villaGroup.add(interiorLight2);

    // Step Accent Spotlights
    const stepLight = new THREE.PointLight(0xFFB866, 1.5, 6);
    stepLight.position.set(0, -2.5, 5.0);
    villaGroup.add(stepLight);

    // Add everything to scene
    scene.add(villaGroup);

    // Position and angle
    villaGroup.rotation.y = -0.38;
    villaGroup.rotation.x = 0.12;

    // Mouse Parallax Physics
    let targetRotY = -0.38;
    let targetRotX = 0.12;
    let targetCamZ = 16;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      targetRotY = -0.38 + x * 0.6;
      targetRotX = 0.12 + y * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth damping interpolation
      villaGroup.rotation.y += (targetRotY - villaGroup.rotation.y) * 0.05;
      villaGroup.rotation.x += (targetRotX - villaGroup.rotation.x) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;

      // Subtle architectural breathing
      villaGroup.position.y = Math.sin(elapsedTime * 0.6) * 0.1;
      particles.rotation.y = elapsedTime * 0.015;

      // Pulse interior lighting slightly
      interiorLight1.intensity = 2.0 + Math.sin(elapsedTime * 1.5) * 0.3;
      interiorLight2.intensity = 2.3 + Math.cos(elapsedTime * 1.2) * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [blueprintMode]);

  return <div ref={mountRef} className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing" />;
};
