type Vec3 = [number, number, number];

function createIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ];

  // Normalize to unit sphere
  const vertices: Vec3[] = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  // Connect pairs at minimum edge distance (~1.051 on unit sphere)
  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i][0] - vertices[j][0],
        vertices[i][1] - vertices[j][1],
        vertices[i][2] - vertices[j][2]
      );
      if (d < 1.15) {
        edges.push([i, j]);
      }
    }
  }

  return { vertices, edges };
}

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate around X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  // Rotate around Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  // Rotate around Z
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return [x3, y3, z2];
}

export function initHero3D() {
  const canvas = document.querySelector<HTMLCanvasElement>("#hero-3d-canvas");
  const hero = document.querySelector<HTMLElement>("#hero-section");
  if (!canvas || !hero || canvas.dataset.initialized === "true") return;
  canvas.dataset.initialized = "true";

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { vertices, edges } = createIcosahedron();

  // Ambient 3D starfield / data nodes
  const particles: { pos: Vec3; size: number; color: string }[] = Array.from(
    { length: 48 },
    (_, i) => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.45 + Math.random() * 1.3;
      return {
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        size: 1.2 + (i % 3) * 0.7,
        color: i % 3 === 0 ? "173, 255, 47" : i % 3 === 1 ? "99, 102, 241" : "255, 255, 255",
      };
    }
  );

  // Orbital ring points
  const ringCount = 56;
  const ringPoints: Vec3[] = Array.from({ length: ringCount }, (_, i) => {
    const a = (i / ringCount) * Math.PI * 2;
    return [Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0];
  });

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let isVisible = true;
  let rafId = 0;
  let angle = 0;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  const onPointerMove = (e: MouseEvent) => {
    const rect = hero.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  hero.addEventListener("mousemove", onPointerMove, { passive: true });
  hero.addEventListener(
    "mouseleave",
    () => {
      pointerX = 0;
      pointerY = 0;
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(hero);

  const project = ([x, y, z]: Vec3, cx: number, cy: number, scale: number) => {
    const fov = 4.2;
    const depth = fov / (fov + z);
    return {
      x: cx + x * scale * depth,
      y: cy + y * scale * depth,
      z,
      depth,
    };
  };

  const render = () => {
    rafId = 0;
    if (!isVisible) return;

    ctx.clearRect(0, 0, width, height);

    smoothX += (pointerX - smoothX) * 0.06;
    smoothY += (pointerY - smoothY) * 0.06;

    const isDesktop = width >= 1024;
    const cx = isDesktop ? width * 0.72 : width * 0.5;
    const cy = isDesktop ? height * 0.5 : height * 0.62;
    const scale = Math.min(width, height) * (isDesktop ? 0.29 : 0.28);

    const rx = angle * 0.55 + smoothY * 0.45;
    const ry = angle * 0.85 + smoothX * 0.55;
    const rz = angle * 0.25;

    // Project 3D particles behind & around polyhedron
    const projectedParticles = particles
      .map((p) => {
        const rot = rotatePoint(p.pos, rx * 0.5, ry * 0.5, 0);
        return { ...project(rot, cx, cy, scale), size: p.size, color: p.color };
      })
      .sort((a, b) => b.z - a.z);

    for (const pt of projectedParticles) {
      const alpha = Math.max(0.08, Math.min(0.65, (1.8 - pt.z) * 0.25));
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * pt.depth, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pt.color}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    // Draw two tilted 3D orbital rings
    const drawRing = (tiltX: number, tiltZ: number, strokeRgba: string) => {
      ctx.beginPath();
      for (let i = 0; i <= ringPoints.length; i++) {
        const pt = ringPoints[i % ringPoints.length];
        const rot = rotatePoint(pt, rx * 0.4 + tiltX, ry * 0.7, rz + tiltZ);
        const p = project(rot, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = strokeRgba;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    drawRing(0.95, 0.3, "rgba(173, 255, 47, 0.20)");
    drawRing(-0.7, -0.5, "rgba(99, 102, 241, 0.28)");

    // Project icosahedron vertices
    const projectedVerts = vertices.map((v) =>
      project(rotatePoint(v, rx, ry, rz), cx, cy, scale)
    );

    // Draw wireframe edges with depth-based alpha
    for (const [i, j] of edges) {
      const a = projectedVerts[i];
      const b = projectedVerts[j];
      const avgDepth = (a.depth + b.depth) * 0.5;
      const alpha = Math.max(0.12, Math.min(0.55, (avgDepth - 0.75) * 0.85));

      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, `rgba(173, 255, 47, ${alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(99, 102, 241, ${(alpha * 0.85).toFixed(3)})`);

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    // Draw glowing vertices
    for (const v of projectedVerts) {
      const alpha = Math.max(0.2, Math.min(0.9, (v.depth - 0.75) * 1.1));
      ctx.beginPath();
      ctx.arc(v.x, v.y, 2.4 * v.depth, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(173, 255, 47, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    if (!reducedMotion) {
      angle += 0.0045;
      rafId = requestAnimationFrame(render);
    }
  };

  render();
}
