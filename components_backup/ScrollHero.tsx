"use client";
import { useEffect, useRef } from "react";

export default function ScrollHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width * DPR;
    canvas.height = height * DPR;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(DPR, DPR);

    // ✅ CONFIGURAÇÃO SIMPLES: 60 frames
    const frames = Array.from({ length: 60 }, (_, i) => `/frames/frame_${String(i + 1).padStart(3, "0")}.jpg`);
    
    let images: HTMLImageElement[] = [];
    let currentFrame = 0;

    // ✅ PRÉ-CARREGAR TODAS AS IMAGENS
    frames.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        // Se for a primeira, desenha imediatamente
        if (i === 0) {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
        }
      };
      images.push(img);
    });

    // ✅ DESENHAR O FRAME ATUAL
    const drawCurrentFrame = () => {
      if (images[currentFrame] && images[currentFrame].complete) {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(images[currentFrame], 0, 0, width, height);
      }
    };

    // ✅ LOOP DE RENDERIZAÇÃO (SUAVE)
    let smoothFrame = 0;
    const render = () => {
      // Movimento suave: o frame atual se aproxima do alvo
      smoothFrame += (currentFrame - smoothFrame) * 0.1;
      
      // Desenha o frame inteiro mais próximo
      if (Math.abs(smoothFrame - currentFrame) < 0.5) {
        drawCurrentFrame();
      } else {
        // Se o frame está trocando, desenha o frame intermediário
        const frameToDraw = Math.floor(smoothFrame);
        if (images[frameToDraw] && images[frameToDraw].complete) {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(images[frameToDraw], 0, 0, width, height);
        }
      }
      
      requestAnimationFrame(render);
    };
    render();

    // ✅ LOGICA DE SCROLL (MUITO SIMPLES)
    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = -rect.top / (rect.height - window.innerHeight);
      
      // Normaliza 0 a 1
      const normalized = Math.max(0, Math.min(progress, 1));
      
      // Mapeia para o índice dos 60 frames
      currentFrame = Math.floor(normalized * (frames.length - 1));
      
      // Prende nos limites
      currentFrame = Math.max(0, Math.min(currentFrame, frames.length - 1));
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      ctx.scale(DPR, DPR);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative h-[600vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </div>
  );
}