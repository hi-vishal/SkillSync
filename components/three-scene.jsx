"use client";

import { useEffect, useRef } from "react";

export default function ThreeScene({ className = "" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer, scene, camera, frameId;
    let wire, core, points;
    let disposed = false;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const width = mount.clientWidth;
      const height = mount.clientHeight;

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 5.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambient);

      const violet = new THREE.PointLight(0x8b5cf6, 8, 20);
      violet.position.set(-3, 2, 3);
      scene.add(violet);

      const cyan = new THREE.PointLight(0x22d3ee, 7, 20);
      cyan.position.set(3, -2, 3);
      scene.add(cyan);

      const fuchsia = new THREE.PointLight(0xf472b6, 5, 20);
      fuchsia.position.set(0, 3, -2);
      scene.add(fuchsia);

      // Wireframe icosahedron — crystalline
      const wireGeo = new THREE.IcosahedronGeometry(1.55, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      wire = new THREE.Mesh(wireGeo, wireMat);
      scene.add(wire);

      // Solid inner core with iridescent shading
      const coreGeo = new THREE.IcosahedronGeometry(1.1, 3);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        metalness: 0.85,
        roughness: 0.18,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.25,
        flatShading: true,
      });
      core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      // Floating particles
      const particleCount = 180;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const r = 2.6 + Math.random() * 1.6;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      const particleMat = new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 0.03,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      });
      points = new THREE.Points(particleGeo, particleMat);
      scene.add(points);

      // Mouse tracking
      const onMouseMove = (e) => {
        const rect = mount.getBoundingClientRect();
        mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMouseMove);

      // Resize
      const onResize = () => {
        if (!renderer || !mount) return;
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      // Animate
      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Ease mouse
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;

        wire.rotation.y = t * 0.18 + mouse.x * 0.3;
        wire.rotation.x = t * 0.09 + mouse.y * 0.2;

        core.rotation.y = -t * 0.22 + mouse.x * 0.25;
        core.rotation.x = -t * 0.12 + mouse.y * 0.18;

        points.rotation.y = t * 0.05;
        points.rotation.x = t * 0.03;

        // Gentle breathing
        const s = 1 + Math.sin(t * 0.9) * 0.02;
        core.scale.setScalar(s);

        renderer.render(scene, camera);
      };
      animate();

      // Cleanup closure
      mount._cleanup = () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        wireGeo.dispose();
        wireMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    })();

    return () => {
      disposed = true;
      if (mount && mount._cleanup) mount._cleanup();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={`pointer-events-none ${className}`}
    />
  );
}
