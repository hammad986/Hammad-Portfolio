"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Terminal } from "lucide-react";
import { sounds } from "@/components/sound-effects";

interface TechItem {
  name: string;
  category: string;
  color: string;
  x: number;
  y: number;
  z: number;
}

const techSkills = [
  { name: "Paperplane WASM", category: "SaaS", color: "#00F5A0" },
  { name: "Generative AI", category: "AI/ML", color: "#00F2FE" },
  { name: "Python 3", category: "Language", color: "#1E60FF" },
  { name: "LLM Agents", category: "AI/ML", color: "#00F5A0" },
  { name: "RAG Systems", category: "AI/ML", color: "#00F2FE" },
  { name: "Next.js 15/16", category: "Frontend", color: "#FFFFFF" },
  { name: "TypeScript", category: "Language", color: "#38BDF8" },
  { name: "OpenCV", category: "Vision", color: "#00F5A0" },
  { name: "Three.js / WebGL", category: "3D", color: "#00F2FE" },
  { name: "Whisper AI", category: "Audio/ML", color: "#F59E0B" },
  { name: "LangChain", category: "AI/ML", color: "#F59E0B" },
  { name: "AWS SageMaker", category: "Cloud", color: "#FB923C" },
  { name: "Oracle OCI", category: "Cloud", color: "#F87171" },
  { name: "Tailwind CSS", category: "Frontend", color: "#38BDF8" },
  { name: "Scikit-Learn", category: "Data", color: "#F59E0B" },
  { name: "NumPy & Pandas", category: "Data", color: "#60A5FA" },
  { name: "Ollama / Local LLM", category: "AI/ML", color: "#00F2FE" },
  { name: "PyQt Desktop", category: "Desktop", color: "#00F5A0" },
  { name: "FAISS Vector DB", category: "AI/ML", color: "#38BDF8" },
  { name: "Docker / CI/CD", category: "DevOps", color: "#00F2FE" },
  { name: "SQL & PostgreSQL", category: "Backend", color: "#60A5FA" },
  { name: "FastAPI / REST", category: "Backend", color: "#00F5A0" },
  { name: "Gemini / Claude", category: "AI/ML", color: "#38BDF8" },
  { name: "PyTorch", category: "AI/ML", color: "#FB923C" }
];

export function TechSphere3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState(320);
  const [items, setItems] = useState<TechItem[]>([]);
  const [activeItem, setActiveItem] = useState<TechItem | null>(null);
  const rotationRef = useRef({ rx: 0.002, ry: 0.003 });
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const width = Math.floor(el.getBoundingClientRect().width);
      if (width > 0) {
        setStageSize(Math.min(Math.max(width, 220), 380));
      }
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const radius = Math.round(stageSize * 0.34);
  const center = stageSize / 2;

  useEffect(() => {
    const count = techSkills.length;
    const phi = Math.PI * (3 - Math.sqrt(5));

    const initialItems: TechItem[] = techSkills.map((tech, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      return {
        ...tech,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY
      };
    });

    setItems(initialItems);
  }, []);

  useEffect(() => {
    let animFrame: number;

    const animate = () => {
      setItems((prevItems) => {
        const { rx, ry } = rotationRef.current;
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);
        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);

        return prevItems.map((item) => {
          const x1 = item.x * cosY - item.z * sinY;
          const z1 = item.z * cosY + item.x * sinY;
          const y2 = item.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + item.y * sinX;

          return { ...item, x: x1, y: y2, z: z2 };
        });
      });

      if (!isDraggingRef.current) {
        rotationRef.current.rx += (0.0015 - rotationRef.current.rx) * 0.05;
        rotationRef.current.ry += (0.0025 - rotationRef.current.ry) * 0.05;
      }

      animFrame = requestAnimationFrame(animate);
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    rotationRef.current.ry = dx * 0.004;
    rotationRef.current.rx = -dy * 0.004;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      isDraggingRef.current = true;
      lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - lastMousePosRef.current.x;
    const dy = e.touches[0].clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    rotationRef.current.ry = dx * 0.005;
    rotationRef.current.rx = -dy * 0.005;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#080E21] p-4 sm:p-6 shadow-[0_20px_60px_rgba(5,8,20,0.8)]">
      <div className="flex w-full flex-wrap items-center justify-between gap-2 border-b border-cyan-500/15 pb-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyanCore animate-pulse" />
          <span className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase">
            3D Holographic Tech Sphere
          </span>
        </div>
        <span className="text-[11px] font-mono text-cyanCore">Drag to Rotate</span>
      </div>

      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ height: `${stageSize}px` }}
        className="relative my-4 w-full max-w-[380px] cursor-grab active:cursor-grabbing select-none overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-28 w-28 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 blur-2xl pointer-events-none" />

        {items.map((item) => {
          const px = item.x * radius;
          const py = item.y * radius;
          const pz = item.z * radius;
          const depth = (pz + radius) / (radius * 2 || 1);
          const scale = 0.72 + depth * 0.42;
          const opacity = 0.35 + depth * 0.65;
          const zIndex = Math.round(depth * 100);

          return (
            <div
              key={item.name}
              style={{
                transform: `translate3d(${px + center}px, ${py + center}px, 0px) translate(-50%, -50%) scale(${scale})`,
                opacity,
                zIndex
              }}
              onMouseEnter={() => {
                setActiveItem(item);
                sounds.playHover();
              }}
              className="absolute left-0 top-0"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="group flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080E21]/95 px-2.5 py-1 text-[10px] sm:text-xs font-medium backdrop-blur-xl transition-colors duration-200 hover:border-cyan-400/50"
                style={{
                  boxShadow: depth > 0.7 ? `0 0 14px ${item.color}35` : undefined
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-white group-hover:text-cyan-100 whitespace-nowrap">
                  {item.name}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="w-full rounded-2xl border border-cyan-500/15 bg-[#0C132C] p-3 text-center">
        {activeItem ? (
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-bold text-white truncate">{activeItem.name}</span>
            <span className="shrink-0 rounded-md bg-cyan-500/20 px-2 py-0.5 font-mono text-[11px] text-cyanCore border border-cyan-500/40 font-semibold">
              {activeItem.category}
            </span>
          </div>
        ) : (
          <p className="text-[11px] sm:text-xs text-slate-400 flex items-center justify-center gap-2">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-cyanCore" />
            <span>Tap or hover any node to inspect stack category</span>
          </p>
        )}
      </div>
    </div>
  );
}
