"use client";

import { useEffect, useRef } from "react";

export function AnimatedSphere({
  variant = "sphere",
}: {
  variant?: "sphere" | "octahedron";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars = "░▒▓█▀▄▌▐│─┤├┴┬╭╮╰╯";
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const radius =
        Math.min(rect.width, rect.height) * (variant === "octahedron" ? 0.34 : 0.525);

      ctx.font = "12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const points: { x: number; y: number; z: number; char: string }[] = [];

      const pushRotatedPoint = (
        x: number,
        y: number,
        z: number,
        rotY: number,
        rotX: number
      ) => {
        const newX = x * Math.cos(rotY) - z * Math.sin(rotY);
        const newZ = x * Math.sin(rotY) + z * Math.cos(rotY);
        const newY = y * Math.cos(rotX) - newZ * Math.sin(rotX);
        const finalZ = y * Math.sin(rotX) + newZ * Math.cos(rotX);

        const depth = Math.max(0, Math.min(1, (finalZ + 1.2) / 2.4));
        const charIndex = Math.floor(depth * (chars.length - 1));

        points.push({
          x: centerX + newX * radius,
          y: centerY + newY * radius,
          z: finalZ,
          char: chars[charIndex],
        });
      };

      if (variant === "octahedron") {
        const verts: [number, number, number][] = [
          [0, -1.15, 0],
          [0, 1.15, 0],
          [1, 0, 0],
          [-1, 0, 0],
          [0, 0, 1],
          [0, 0, -1],
        ];
        const edges: [number, number][] = [
          [0, 2], [0, 3], [0, 4], [0, 5],
          [1, 2], [1, 3], [1, 4], [1, 5],
          [2, 4], [4, 3], [3, 5], [5, 2],
        ];

        const drawOctahedron = (
          ox: number,
          oy: number,
          scale: number,
          rotY: number,
          rotX: number,
          steps: number
        ) => {
          edges.forEach(([i, j]) => {
            const a = verts[i];
            const b = verts[j];
            for (let s = 0; s <= steps; s++) {
              const t = s / steps;
              const px = (a[0] + (b[0] - a[0]) * t) * scale;
              const py = (a[1] + (b[1] - a[1]) * t) * scale;
              const pz = (a[2] + (b[2] - a[2]) * t) * scale;

              const newX = px * Math.cos(rotY) - pz * Math.sin(rotY);
              const newZ = px * Math.sin(rotY) + pz * Math.cos(rotY);
              const newY = py * Math.cos(rotX) - newZ * Math.sin(rotX);
              const finalZ = py * Math.sin(rotX) + newZ * Math.cos(rotX);

              const depth = Math.max(0, Math.min(1, (finalZ + 1.2) / 2.4));
              const charIndex = Math.floor(depth * (chars.length - 1));

              points.push({
                x: centerX + (ox + newX) * radius,
                y: centerY + (oy + newY) * radius,
                z: finalZ,
                char: chars[charIndex],
              });
            }
          });
        };

        // Main center octahedron
        drawOctahedron(0, 0, 0.85, time * 0.35 + 0.3, time * 0.22 + 0.45, 16);

        // Mini orbiting octahedrons
        const minis = [
          { angle: time * 0.45, dist: 1.12, yTilt: 0.4, scale: 0.2, speed: 0.7 },
          { angle: time * 0.35 + 2.1, dist: 1.18, yTilt: -0.5, scale: 0.16, speed: -0.8 },
          { angle: time * 0.5 + 4.2, dist: 1.05, yTilt: 0.65, scale: 0.18, speed: 0.9 },
          { angle: time * 0.3 + 5.3, dist: 1.22, yTilt: -0.35, scale: 0.14, speed: -0.6 },
        ];
        minis.forEach((m) => {
          const ox = Math.cos(m.angle) * m.dist;
          const oy = Math.sin(m.angle) * m.dist * m.yTilt;
          drawOctahedron(
            ox,
            oy,
            m.scale,
            time * m.speed + m.angle,
            time * m.speed * 0.7,
            5
          );
        });
      } else {
        for (let phi = 0; phi < Math.PI * 2; phi += 0.15) {
          for (let theta = 0; theta < Math.PI; theta += 0.15) {
            const x = Math.sin(theta) * Math.cos(phi + time * 0.5);
            const y = Math.sin(theta) * Math.sin(phi + time * 0.5);
            const z = Math.cos(theta);
            pushRotatedPoint(x, y, z, time * 0.3, time * 0.2);
          }
        }
      }

      // Sort by z for depth
      points.sort((a, b) => a.z - b.z);

      // Draw points
      points.forEach((point) => {
        const alpha = 0.2 + (point.z + 1) * 0.4;
        ctx.fillStyle = `rgba(0, 8, 95, ${alpha})`;
        ctx.fillText(point.char, point.x, point.y);
      });

      time += 0.02;
      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}
