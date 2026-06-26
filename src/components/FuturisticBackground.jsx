import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const FuturisticBackground = () => {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene Setup
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 80;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 2. Create Particle Fields
    const particleCount = 150;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const colorChoices = [
      new THREE.Color('#A855F7'), // Primary Purple
      new THREE.Color('#22D3EE'), // Secondary Cyan
      new THREE.Color('#7C3AED')  // Accent Violet
    ];

    for (let i = 0; i < particleCount; i++) {
      // Positions
      positions[i * 3] = (Math.random() - 0.5) * 160;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 160;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;

      // Colors
      const chosenColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;

      // Sizes
      sizes[i] = Math.random() * 2 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Texture (Create a circular dot in Canvas)
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const ctx = pCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(8, 8, 8, 0, Math.PI * 2);
    ctx.fill();

    const particleTexture = new THREE.CanvasTexture(pCanvas);

    const material = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 3. Floating Geometric Shapes
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    const shapeMaterial = new THREE.MeshBasicMaterial({
      color: 0x22D3EE,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });

    const shapes = [];
    for (let i = 0; i < 8; i++) {
      let geom;
      const type = Math.floor(Math.random() * 3);
      if (type === 0) {
        geom = new THREE.TetrahedronGeometry(Math.random() * 4 + 2);
      } else if (type === 1) {
        geom = new THREE.OctahedronGeometry(Math.random() * 3 + 2);
      } else {
        geom = new THREE.IcosahedronGeometry(Math.random() * 3 + 2);
      }

      const mesh = new THREE.Mesh(geom, shapeMaterial);
      mesh.position.set(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 40
      );

      mesh.userData = {
        rotationSpeedX: (Math.random() - 0.5) * 0.01,
        rotationSpeedY: (Math.random() - 0.5) * 0.01,
        floatSpeed: Math.random() * 0.005 + 0.002,
        floatRange: Math.random() * 4 + 2,
        initialY: mesh.position.y,
        time: Math.random() * 100
      };

      shapesGroup.add(mesh);
      shapes.push(mesh);
    }

    // 4. Mouse Move Event Handler
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates (-1 to 1)
      targetMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 5. Window Resize Handler
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 6. Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse tracking (lerp)
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

      // Parallax effect on particles and camera
      particles.rotation.y = mouseRef.current.x * 0.15;
      particles.rotation.x = -mouseRef.current.y * 0.15;

      // Slow drift of particle positions
      const positionsArr = geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        // Slowly drift along Y axis
        positionsArr[i * 3 + 1] += Math.sin(elapsedTime * 0.1 + i) * 0.01;
      }
      geometry.attributes.position.needsUpdate = true;

      // Animate shapes
      shapes.forEach((shape) => {
        shape.rotation.x += shape.userData.rotationSpeedX;
        shape.rotation.y += shape.userData.rotationSpeedY;

        shape.userData.time += shape.userData.floatSpeed;
        shape.position.y = shape.userData.initialY + Math.sin(shape.userData.time) * shape.userData.floatRange;
      });

      // Render
      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none bg-[#070B17]">
      {/* 1. Animated Canvas for Three.js Particles & Shapes */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* 2. Futuristic Blueprint Grids */}
      <div className="absolute inset-0 w-full h-full blueprint-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 w-full h-full blueprint-grid-fine opacity-20 pointer-events-none" />

      {/* 3. Soft Radial Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/8 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] left-[60%] w-[350px] h-[350px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />
    </div>
  );
};

export default FuturisticBackground;
