"use client";

import { useEffect, useRef } from "react";
import { ChristmasHouse } from "@/components/party/christmas-house";
import { PaperGrain } from "@/components/party/vintage-bits";

type Flake = {
  x: number;
  y: number;
  r: number;
  s: number;
  drift: number;
};

export function FestiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let flakes: Flake[] = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      flakes = Array.from({ length: reduceMotion ? 40 : 150 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.4 + 0.6,
        s: Math.random() * 0.8 + 0.3,
        drift: Math.random() * 0.6 - 0.3,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduceMotion) {
          flake.y += flake.s;
          flake.x += flake.drift + Math.sin(flake.y / 40) * 0.3;
          if (flake.y > canvas.height) {
            flake.y = -4;
            flake.x = Math.random() * canvas.width;
          }
        }
      }
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="festive-bg">
      <PaperGrain />
      <ChristmasHouse />
      <div className="light-string" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <i key={index} className={`bulb b${(index % 5) + 1}`} />
        ))}
      </div>
      <canvas ref={canvasRef} className="snow-canvas" />
      <div className="cozy-glow" />
      <div className="vintage-vignette" />
      <div className="vintage-grain" />
    </div>
  );
}
