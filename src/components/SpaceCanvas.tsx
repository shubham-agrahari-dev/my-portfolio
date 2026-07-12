"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SpaceCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    // ---- Starfield --------------------------------------------------
    const STAR_COUNT = window.innerWidth < 640 ? 1600 : 3200;
    const starGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);

    for (let i = 0; i < STAR_COUNT; i++) {
      // distribute in a large sphere shell so stars surround the camera path
      const radius = 80 + Math.random() * 620;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 200;
      sizes[i] = Math.random() * 1.6 + 0.3;
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // second, closer, sparser layer for subtle parallax depth
    const NEAR_COUNT = window.innerWidth < 640 ? 200 : 400;
    const nearGeometry = new THREE.BufferGeometry();
    const nearPositions = new Float32Array(NEAR_COUNT * 3);
    for (let i = 0; i < NEAR_COUNT; i++) {
      nearPositions[i * 3] = (Math.random() - 0.5) * 300;
      nearPositions[i * 3 + 1] = (Math.random() - 0.5) * 300;
      nearPositions[i * 3 + 2] = Math.random() * -400;
    }
    nearGeometry.setAttribute("position", new THREE.BufferAttribute(nearPositions, 3));
    const nearMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.8,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const nearStars = new THREE.Points(nearGeometry, nearMaterial);
    scene.add(nearStars);

    // ---- Signature wireframe form ------------------------------------
    const icoGeometry = new THREE.IcosahedronGeometry(16, 1);
    const icoMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const ico = new THREE.Mesh(icoGeometry, icoMaterial);
    ico.position.set(26, 4, -40);
    scene.add(ico);

    const ringGeometry = new THREE.TorusGeometry(30, 0.05, 8, 120);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.copy(ico.position);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    // ---- Interaction state ------------------------------------------
    const pointer = { x: 0, y: 0 };
    const targetRotation = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduced) window.addEventListener("pointermove", onPointerMove, { passive: true });

    const scrollTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        scrollProgress = self.progress;
      },
    });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!reduced) {
        targetRotation.x += (pointer.y * 0.15 - targetRotation.x) * 0.03;
        targetRotation.y += (pointer.x * 0.2 - targetRotation.y) * 0.03;

        stars.rotation.y = elapsed * 0.006 + targetRotation.y * 0.4;
        stars.rotation.x = targetRotation.x * 0.3;
        nearStars.rotation.y = elapsed * 0.012;

        ico.rotation.x = elapsed * 0.08;
        ico.rotation.y = elapsed * 0.11;
        ring.rotation.z = elapsed * 0.05;

        // scroll "flight" - camera glides forward through the field
        camera.position.z = 60 - scrollProgress * 140;
        camera.position.x = targetRotation.y * 6;
        camera.position.y = -targetRotation.x * 4;
        camera.lookAt(0, 0, -200);
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      scrollTrigger.kill();
      starGeometry.dispose();
      starMaterial.dispose();
      nearGeometry.dispose();
      nearMaterial.dispose();
      icoGeometry.dispose();
      icoMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
