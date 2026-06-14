import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    // Renderer setup with transparency
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Geometry - Torus Knot or Sphere
    // Let's use an Icosahedron with detail for organic vertex manipulation
    const geometry = new THREE.IcosahedronGeometry(2, 64);
    
    // Store original positions for deformation
    const positionAttribute = geometry.attributes.position;
    const originalPositions = [];
    for (let i = 0; i < positionAttribute.count; i++) {
      originalPositions.push(
        new THREE.Vector3(
          positionAttribute.getX(i),
          positionAttribute.getY(i),
          positionAttribute.getZ(i)
        )
      );
    }

    // Material - Premium Glassmorphism (MeshPhysicalMaterial)
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x00FF7F,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.9, // Glass transparency
      thickness: 1.5, // Refraction thickness
      ior: 1.5, // Index of refraction
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      flatShading: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Key bright mint directional light
    const dirLight1 = new THREE.DirectionalLight(0x00FF7F, 3.0);
    dirLight1.position.set(5, 5, 2);
    scene.add(dirLight1);

    // Back fill purple/blue light for rich color accents
    const dirLight2 = new THREE.DirectionalLight(0xaa3bff, 4.0);
    dirLight2.position.set(-5, -3, 3);
    scene.add(dirLight2);

    // Pointer/Mouse movement handler
    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      // Normalize coordinate: -1 to +1
      targetMouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow (lerp)
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.08;

      // Rotate geometry based on mouse and time
      mesh.rotation.y = elapsedTime * 0.15 + mouseRef.current.x * 0.5;
      mesh.rotation.x = elapsedTime * 0.1 + mouseRef.current.y * 0.5;

      // Vertex displacement for morphing jelly/glass blob effect
      const positions = geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const vertex = originalPositions[i];
        
        // Compute wave distortion based on vertex coordinates and time
        const wave = Math.sin(vertex.x * 2.0 + elapsedTime * 1.5) * 
                     Math.cos(vertex.y * 2.0 + elapsedTime * 1.2) * 
                     Math.sin(vertex.z * 2.0 + elapsedTime * 1.8) * 0.25;

        // Displace vertex outward along its normal
        const normal = vertex.clone().normalize();
        const displacedPosition = vertex.clone().add(normal.multiplyScalar(wave));

        positions.setXYZ(i, displacedPosition.x, displacedPosition.y, displacedPosition.z);
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[350px] md:min-h-[450px] cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    />
  );
}
