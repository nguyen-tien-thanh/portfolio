"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Scene + camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
    camera.position.z = 60;

    // ── Particles ──────────────────────────────────────────────────────────
    const PARTICLE_COUNT = 700;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 160;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
      sizes[i] = Math.random() * 1.5 + 0.3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    particleGeo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const particleMat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.35,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Floating orbs ──────────────────────────────────────────────────────
    const orbData: {
      mesh: THREE.Mesh;
      speed: THREE.Vector3;
      rotSpeed: THREE.Vector3;
    }[] = [];
    const orbColors = [0x6366f1, 0x8b5cf6, 0x06b6d4, 0x4f46e5];

    for (let i = 0; i < 6; i++) {
      const radius = Math.random() * 2.5 + 1;
      const geo = new THREE.IcosahedronGeometry(radius, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: orbColors[i % orbColors.length],
        wireframe: true,
        transparent: true,
        opacity: Math.random() * 0.12 + 0.05,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 30 - 10,
      );
      scene.add(mesh);
      orbData.push({
        mesh,
        speed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.01,
          0,
        ),
        rotSpeed: new THREE.Vector3(
          Math.random() * 0.004,
          Math.random() * 0.006,
          Math.random() * 0.003,
        ),
      });
    }

    // ── Connection lines (sparse) ──────────────────────────────────────────
    const LINE_PAIRS = 80;
    const linePositions = new Float32Array(LINE_PAIRS * 2 * 3);
    for (let i = 0; i < LINE_PAIRS * 2; i++) {
      linePositions[i * 3] = (Math.random() - 0.5) * 160;
      linePositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      linePositions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3),
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.06,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // ── Mouse parallax ─────────────────────────────────────────────────────
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // ── Resize ─────────────────────────────────────────────────────────────
    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // ── Animation loop ─────────────────────────────────────────────────────
    let frameId: number;
    const clock = new THREE.Timer();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsed();

      // Slow particle rotation
      particles.rotation.y = t * 0.012;
      particles.rotation.x = Math.sin(t * 0.007) * 0.08;

      // Mouse parallax on camera
      camera.position.x += (mouseX * 4 - camera.position.x) * 0.03;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);

      // Orbs drift + rotate
      for (const { mesh, speed, rotSpeed } of orbData) {
        mesh.position.x += speed.x;
        mesh.position.y += speed.y;
        mesh.rotation.x += rotSpeed.x;
        mesh.rotation.y += rotSpeed.y;
        mesh.rotation.z += rotSpeed.z;

        // Bounce within bounds
        if (Math.abs(mesh.position.x) > 55) speed.x *= -1;
        if (Math.abs(mesh.position.y) > 35) speed.y *= -1;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={mountRef} className="absolute inset-0 -z-10" aria-hidden="true" />
  );
}
