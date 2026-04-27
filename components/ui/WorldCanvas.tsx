"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Lerp helper
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function WorldCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      500,
    );
    camera.position.z = 55;

    // ── Shared state ──────────────────────────────────────────────────────
    const mouse = { x: 0, y: 0 };
    const camPos = { x: 0, y: 0 }; // smoothed camera offset

    // ── Section 0: Hero — already has ThreeBackground, skip ──────────────

    // ── Section 1: About — floating icosahedra + octahedra ───────────────
    const aboutGroup = new THREE.Group();
    scene.add(aboutGroup);
    type FloatShape = { mesh: THREE.Mesh; rv: THREE.Vector3; floatOff: number };
    const aboutShapes: FloatShape[] = [];
    const shapeColors = [0x6366f1, 0x8b5cf6, 0x06b6d4, 0x4f46e5, 0xa78bfa];
    // Cluster shapes in corners, away from text/cards
    const aboutDefs = [
      // top-right corner cluster
      [36, 20, -25],
      [44, 14, -30],
      [38, 28, -28],
      // bottom-left corner cluster
      [-38, -20, -25],
      [-44, -14, -30],
    ];
    aboutDefs.forEach(([x, y, z], i) => {
      const size = 1.8 + Math.random() * 1.6;
      const geo =
        i % 2 === 0
          ? new THREE.IcosahedronGeometry(size, 0)
          : new THREE.OctahedronGeometry(size, 0);
      const mat = new THREE.MeshBasicMaterial({
        color: shapeColors[i % shapeColors.length],
        wireframe: true,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      aboutGroup.add(mesh);
      aboutShapes.push({
        mesh,
        rv: new THREE.Vector3(
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.009,
          0,
        ),
        floatOff: Math.random() * Math.PI * 2,
      });
    });
    // About particles
    const aboutPtPos = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      aboutPtPos[i * 3] = (Math.random() - 0.5) * 90;
      aboutPtPos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      aboutPtPos[i * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
    }
    const aboutPtGeo = new THREE.BufferGeometry();
    aboutPtGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(aboutPtPos, 3),
    );
    const aboutPtMat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.25,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
    });
    aboutGroup.add(new THREE.Points(aboutPtGeo, aboutPtMat));

    // ── Section 2: TechStack — 3 slim rings, off-centre, subtle ─────────
    const techGroup = new THREE.Group();
    scene.add(techGroup);
    type RingData = {
      mesh: THREE.Mesh;
      axis: THREE.Vector3;
      baseSpeed: number;
    };
    const techRings: RingData[] = [];
    const ringDefs = [
      {
        r: 10,
        tube: 0.06,
        color: 0x6366f1,
        tiltX: 0.4,
        tiltZ: 0.2,
        speed: 0.005,
      },
      {
        r: 15,
        tube: 0.05,
        color: 0x8b5cf6,
        tiltX: -0.7,
        tiltZ: 0.5,
        speed: -0.0035,
      },
      {
        r: 20,
        tube: 0.04,
        color: 0x06b6d4,
        tiltX: 1.0,
        tiltZ: -0.4,
        speed: 0.0025,
      },
    ];
    ringDefs.forEach(({ r, tube, color, tiltX, tiltZ, speed }) => {
      const geo = new THREE.TorusGeometry(r, tube, 6, 90);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = tiltX;
      mesh.rotation.z = tiltZ;
      // Push rings to the right so they don't cover card grid
      mesh.position.set(28, 0, -15);
      techGroup.add(mesh);
      techRings.push({
        mesh,
        axis: new THREE.Vector3(0.1, 1, 0.15).normalize(),
        baseSpeed: speed,
      });
    });
    // Sparse orbit dots — fewer, no pulse
    const techNodeGeo = new THREE.SphereGeometry(0.14, 5, 5);
    const techNodes: THREE.Mesh[] = [];
    for (let i = 0; i < 18; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const rad = 8 + Math.random() * 14;
      const mat = new THREE.MeshBasicMaterial({
        color: [0x6366f1, 0x8b5cf6, 0x06b6d4][i % 3],
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(techNodeGeo, mat);
      mesh.position.setFromSphericalCoords(rad, phi, theta);
      mesh.position.x += 28;
      mesh.position.z -= 15;
      techGroup.add(mesh);
      techNodes.push(mesh);
    }

    // ── Section 3: Projects — cursor orb + corona + tetrahedra ───────────
    const projectsGroup = new THREE.Group();
    scene.add(projectsGroup);
    const orbGeo = new THREE.SphereGeometry(3, 24, 24);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    projectsGroup.add(orb);
    const coronaGeo = new THREE.TorusGeometry(4.5, 0.2, 8, 40);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0,
      wireframe: true,
    });
    const corona = new THREE.Mesh(coronaGeo, coronaMat);
    orb.add(corona);
    const projShapes: FloatShape[] = [];
    const projColors = [
      0x6366f1, 0x8b5cf6, 0x06b6d4, 0x4f46e5, 0xa78bfa, 0x7c3aed,
    ];
    for (let i = 0; i < 12; i++) {
      const geo =
        i % 3 === 0
          ? new THREE.TetrahedronGeometry(1.5 + Math.random() * 2)
          : i % 3 === 1
            ? new THREE.DodecahedronGeometry(1.2 + Math.random() * 1.5, 0)
            : new THREE.IcosahedronGeometry(1 + Math.random() * 1.8, 0);
      const mat = new THREE.MeshBasicMaterial({
        color: projColors[i % projColors.length],
        wireframe: true,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 20 - 10,
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      projectsGroup.add(mesh);
      projShapes.push({
        mesh,
        rv: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.012,
          0,
        ),
        floatOff: Math.random() * Math.PI * 2,
      });
    }
    // Orb trail
    const TRAIL = 60;
    const trailPts = new Float32Array(TRAIL * 3);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPts, 3));
    const trailMat = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 0.3,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
    });
    projectsGroup.add(new THREE.Points(trailGeo, trailMat));
    const orbTarget = { x: 0, y: 0 };

    // ── Section 4: Experience — subtle dot grid, top-right corner ────────
    const expGroup = new THREE.Group();
    scene.add(expGroup);

    // Dot grid: evenly spaced points in a rectangular grid
    const EXP_COLS = 10,
      EXP_ROWS = 8,
      EXP_GAP = 3.5;
    const expDotPos = new Float32Array(EXP_COLS * EXP_ROWS * 3);
    for (let r = 0; r < EXP_ROWS; r++) {
      for (let c = 0; c < EXP_COLS; c++) {
        const idx = (r * EXP_COLS + c) * 3;
        expDotPos[idx] = 10 + c * EXP_GAP;
        expDotPos[idx + 1] = 14 - r * EXP_GAP;
        expDotPos[idx + 2] = -20;
      }
    }
    const expDotGeo = new THREE.BufferGeometry();
    expDotGeo.setAttribute("position", new THREE.BufferAttribute(expDotPos, 3));
    const expDotMat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.28,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
    });
    expGroup.add(new THREE.Points(expDotGeo, expDotMat));

    // ── Section 5: Contact — magnetic particles + rings + diamonds ────────
    const contactGroup = new THREE.Group();
    scene.add(contactGroup);
    const N_CONTACT = 200;
    const contactPos = new Float32Array(N_CONTACT * 3);
    const contactVel: { x: number; y: number }[] = [];
    const contactOrigins: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i < N_CONTACT; i++) {
      const x = (Math.random() - 0.5) * 70,
        y = (Math.random() - 0.5) * 45,
        z = (Math.random() - 0.5) * 20 - 5;
      contactPos[i * 3] = x;
      contactPos[i * 3 + 1] = y;
      contactPos[i * 3 + 2] = z;
      contactVel.push({ x: 0, y: 0 });
      contactOrigins.push({ x, y, z });
    }
    const contactPtGeo = new THREE.BufferGeometry();
    contactPtGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(contactPos, 3),
    );
    const contactPtMat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.4,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
    });
    contactGroup.add(new THREE.Points(contactPtGeo, contactPtMat));
    const cRingGeo = new THREE.TorusGeometry(12, 0.12, 6, 60);
    const cRingMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0,
    });
    const cRing = new THREE.Mesh(cRingGeo, cRingMat);
    contactGroup.add(cRing);
    const cRing2Geo = new THREE.TorusGeometry(18, 0.08, 6, 80);
    const cRing2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0,
    });
    const cRing2 = new THREE.Mesh(cRing2Geo, cRing2Mat);
    cRing2.rotation.x = 0.6;
    contactGroup.add(cRing2);
    type DiamondData = { mesh: THREE.Mesh; rv: THREE.Vector3 };
    const contactDiamonds: DiamondData[] = [];
    for (let i = 0; i < 6; i++) {
      const g = new THREE.OctahedronGeometry(0.6 + Math.random() * 0.8, 0);
      const m = new THREE.MeshBasicMaterial({
        color: [0x6366f1, 0x8b5cf6, 0x06b6d4][i % 3],
        wireframe: true,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 28,
        (Math.random() - 0.5) * 10,
      );
      contactGroup.add(mesh);
      contactDiamonds.push({
        mesh,
        rv: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          0,
        ),
      });
    }

    // ── Section visibility helpers ────────────────────────────────────────
    // Returns [0..1] visibility for a section given current scrollY and section bounds
    function sectionAlpha(
      scrollY: number,
      top: number,
      bottom: number,
    ): number {
      const fadeZone = 100;
      if (scrollY < top - fadeZone || scrollY > bottom + fadeZone) return 0;
      if (scrollY < top) return (scrollY - (top - fadeZone)) / fadeZone;
      if (scrollY > bottom) return 1 - (scrollY - bottom) / fadeZone;
      return 1;
    }

    // ── Current alpha targets (smoothed) ─────────────────────────────────
    const alphaTarget = { about: 0, tech: 0, projects: 0, exp: 0, contact: 0 };
    const alphaCurrent = { about: 0, tech: 0, projects: 0, exp: 0, contact: 0 };

    // ── Mouse ─────────────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    // ── Resize ────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Animation loop ────────────────────────────────────────────────────
    let frameId: number;
    let t = 0;
    const FADE = 0.1;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.016;

      // Compute section alphas from scroll position
      const scrollY = window.scrollY;

      const ids = ["about", "stack", "projects", "experience", "contact"];
      const sections = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { top: rect.top + scrollY, bottom: rect.bottom + scrollY };
      });

      const [aboutS, techS, projS, expS, contactS] = sections;

      alphaTarget.about = aboutS
        ? sectionAlpha(scrollY, aboutS.top, aboutS.bottom)
        : 0;
      alphaTarget.tech = techS
        ? sectionAlpha(scrollY, techS.top, techS.bottom)
        : 0;
      alphaTarget.projects = projS
        ? sectionAlpha(scrollY, projS.top, projS.bottom)
        : 0;
      alphaTarget.exp = expS ? sectionAlpha(scrollY, expS.top, expS.bottom) : 0;
      alphaTarget.contact = contactS
        ? sectionAlpha(scrollY, contactS.top, contactS.bottom)
        : 0;

      alphaCurrent.about = lerp(alphaCurrent.about, alphaTarget.about, FADE);
      alphaCurrent.tech = lerp(alphaCurrent.tech, alphaTarget.tech, FADE);
      alphaCurrent.projects = lerp(
        alphaCurrent.projects,
        alphaTarget.projects,
        FADE,
      );
      alphaCurrent.exp = lerp(alphaCurrent.exp, alphaTarget.exp, FADE);
      alphaCurrent.contact = lerp(
        alphaCurrent.contact,
        alphaTarget.contact,
        FADE,
      );

      // Smooth camera parallax
      camPos.x = lerp(camPos.x, mouse.x * 5, 0.028);
      camPos.y = lerp(camPos.y, mouse.y * 3, 0.028);
      camera.position.x = camPos.x;
      camera.position.y = camPos.y;
      camera.lookAt(scene.position);

      // ── About ────────────────────────────────────────────────────────────
      const aAlpha = alphaCurrent.about;
      aboutShapes.forEach(({ mesh, rv, floatOff }, i) => {
        mesh.rotation.x += rv.x;
        mesh.rotation.y += rv.y;
        mesh.position.y += Math.sin(t * 0.5 + floatOff) * 0.008;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        const baseOpacities = [0.07, 0.06, 0.08, 0.06, 0.07];
        mat.opacity = lerp(
          mat.opacity,
          aAlpha * (baseOpacities[i] ?? 0.06),
          FADE,
        );
      });
      aboutPtMat.opacity = lerp(aboutPtMat.opacity, aAlpha * 0.18, FADE);

      // ── TechStack ────────────────────────────────────────────────────────
      const tAlpha = alphaCurrent.tech;
      const speedMult = 1 + Math.abs(mouse.x) * 2.5 + Math.abs(mouse.y) * 1.5;
      techRings.forEach(({ mesh, axis, baseSpeed }) => {
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = lerp(mat.opacity, tAlpha * 0.18, FADE);
        mesh.rotateOnAxis(axis, baseSpeed * speedMult);
      });
      techNodes.forEach((n) => {
        const mat = n.material as THREE.MeshBasicMaterial;
        mat.opacity = lerp(mat.opacity, tAlpha * 0.45, FADE);
      });

      // ── Projects ─────────────────────────────────────────────────────────
      const pAlpha = alphaCurrent.projects;
      orbTarget.x = lerp(orbTarget.x, mouse.x * 28, 0.07);
      orbTarget.y = lerp(orbTarget.y, mouse.y * 16, 0.07);
      orb.position.set(orbTarget.x, orbTarget.y, 0);
      corona.rotation.z += 0.015;
      corona.rotation.y += 0.01;
      orbMat.opacity = lerp(orbMat.opacity, pAlpha * 0.12, FADE);
      coronaMat.opacity = lerp(coronaMat.opacity, pAlpha * 0.2, FADE);
      // trail
      for (let i = TRAIL - 1; i > 0; i--) {
        trailPts[i * 3] = trailPts[(i - 1) * 3];
        trailPts[i * 3 + 1] = trailPts[(i - 1) * 3 + 1];
        trailPts[i * 3 + 2] = trailPts[(i - 1) * 3 + 2];
      }
      trailPts[0] = orbTarget.x + (Math.random() - 0.5) * 1.5;
      trailPts[1] = orbTarget.y + (Math.random() - 0.5) * 1.5;
      trailPts[2] = 0;
      trailGeo.attributes.position.needsUpdate = true;
      trailMat.opacity = lerp(trailMat.opacity, pAlpha * 0.4, FADE);
      projShapes.forEach(({ mesh, rv, floatOff }, i) => {
        mesh.rotation.x += rv.x;
        mesh.rotation.y += rv.y;
        mesh.position.y += Math.sin(t * 0.4 + floatOff) * 0.01;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = lerp(mat.opacity, pAlpha * (0.08 + 0.05 * (i % 3)), FADE);
      });

      // ── Experience ───────────────────────────────────────────────────────
      const eAlpha = alphaCurrent.exp;
      expDotMat.opacity = lerp(expDotMat.opacity, eAlpha * 0.3, FADE);

      // ── Contact ──────────────────────────────────────────────────────────
      const cAlpha = alphaCurrent.contact;
      const cursorWorldX = mouse.x * 30,
        cursorWorldY = mouse.y * 18;
      for (let i = 0; i < N_CONTACT; i++) {
        const px = contactPos[i * 3],
          py = contactPos[i * 3 + 1];
        const dx = cursorWorldX - px,
          dy = cursorWorldY - py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 25) {
          const force = (1 - dist / 25) * 0.018;
          contactVel[i].x += dx * force;
          contactVel[i].y += dy * force;
        }
        contactVel[i].x += (contactOrigins[i].x - px) * 0.003;
        contactVel[i].y += (contactOrigins[i].y - py) * 0.003;
        contactVel[i].x *= 0.88;
        contactVel[i].y *= 0.88;
        contactPos[i * 3] += contactVel[i].x;
        contactPos[i * 3 + 1] += contactVel[i].y;
      }
      contactPtGeo.attributes.position.needsUpdate = true;
      contactPtMat.opacity = lerp(
        contactPtMat.opacity,
        cAlpha * (0.4 + Math.sqrt(mouse.x * mouse.x + mouse.y * mouse.y) * 0.4),
        FADE,
      );
      cRing.rotation.z += 0.004;
      cRing2.rotation.z -= 0.003;
      cRing2.rotation.y += 0.002;
      cRingMat.opacity = lerp(cRingMat.opacity, cAlpha * 0.15, FADE);
      cRing2Mat.opacity = lerp(cRing2Mat.opacity, cAlpha * 0.1, FADE);
      contactDiamonds.forEach(({ mesh, rv }) => {
        mesh.rotation.x += rv.x;
        mesh.rotation.y += rv.y;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = lerp(mat.opacity, cAlpha * 0.25, FADE);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement))
        mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
