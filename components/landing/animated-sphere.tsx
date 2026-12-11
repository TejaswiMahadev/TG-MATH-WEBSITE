"use client";

import { useEffect, useRef } from "react";

export function AnimatedSphere({
  variant = "sphere",
}: {
  variant?: "sphere" | "orbs";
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
        Math.min(rect.width, rect.height) * (variant === "orbs" ? 0.28 : 0.525);

      ctx.font = "12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const points: { x: number; y: number; z: number; char: string }[] = [];

      const pushRotatedPoint = (
        x: number,
        y: number,
        z: number,
        rotY: number,
        rotX: number,
        ox = 0,
        oy = 0,
        scale = 1
      ) => {
        const px = x * scale;
        const py = y * scale;
        const pz = z * scale;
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
      };

      const drawSphere = (
        ox: number,
        oy: number,
        scale: number,
        rotY: number,
        rotX: number,
        step: number
      ) => {
        for (let phi = 0; phi < Math.PI * 2; phi += step) {
          for (let theta = 0; theta < Math.PI; theta += step) {
            const x = Math.sin(theta) * Math.cos(phi + time * 0.5);
            const y = Math.sin(theta) * Math.sin(phi + time * 0.5);
            const z = Math.cos(theta);
            pushRotatedPoint(x, y, z, rotY, rotX, ox, oy, scale);
          }
        }
      };

      if (variant === "orbs") {
        // Main center sphere
        drawSphere(0, 0, 0.8, time * 0.3, time * 0.2, 0.2);

        // Mini spheres scattered around the left area with gentle float
        const minis = [
          { x: -1.15, y: -0.95, scale: 0.22, speed: 0.7, phase: 0.0 },
          { x: 1.05, y: -1.1, scale: 0.16, speed: -0.8, phase: 1.4 },
          { x: -1.25, y: 0.85, scale: 0.18, speed: 0.9, phase: 2.7 },
          { x: 0.95, y: 1.05, scale: 0.15, speed: -0.6, phase: 4.1 },
          { x: -0.35, y: -1.35, scale: 0.13, speed: 0.75, phase: 5.2 },
          { x: -0.25, y: 1.3, scale: 0.14, speed: -0.65, phase: 3.3 },
        ];
        minis.forEach((m) => {
          const ox = m.x + Math.sin(time * 0.4 + m.phase) * 0.05;
          const oy = m.y + Math.cos(time * 0.35 + m.phase) * 0.06;
          drawSphere(ox, oy, m.scale, time * m.speed + m.phase, time * m.speed * 0.7, 0.55);
        });
      } else {
        drawSphere(0, 0, 1, time * 0.3, time * 0.2, 0.15);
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
