"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { sounds } from "@/components/sound-effects";
import { Eye, EyeOff } from "lucide-react";

const TechSphere3D = dynamic(
  () => import("@/components/tech-sphere-3d").then((m) => m.TechSphere3D),
  { ssr: false }
);

export function TechArsenal() {
  const [showSphere, setShowSphere] = useState(true);

  return (
    <section id="tech-arsenal" className="px-4 sm:px-6 py-20 sm:py-24 z-10 relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Architectural Arsenal"
          title="Technical Stack & AI Ecosystem"
          body="Technologies, frameworks, mathematical foundations, and AI toolchains utilized to engineer scalable intelligent applications."
        />

        {/* 3D Tech Sphere & Core Arsenal Grid */}
        <div className="mt-10 sm:mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left Column: Interactive 3D Tech Sphere */}
          <div className="space-y-3 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Interactive Web/3D Stack View</span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-[#080E21] px-3 py-1.5 text-xs font-semibold text-cyanCore hover:bg-cyan-500/15 transition"
                onClick={() => {
                  sounds.playClick();
                  setShowSphere((v) => !v);
                }}
                aria-expanded={showSphere}
              >
                {showSphere ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showSphere ? "Hide 3D sphere" : "Show 3D sphere"}</span>
              </button>
            </div>
            {showSphere && (
              <div className="overflow-hidden">
                <TechSphere3D />
              </div>
            )}
          </div>

          {/* Right Column: Categorized Skill Matrix */}
          <div className="grid gap-3.5 sm:grid-cols-2 min-w-0">
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                onMouseEnter={() => sounds.playHover()}
                className="group rounded-3xl border border-cyan-500/20 bg-[#080E21] p-5 shadow-[0_15px_40px_rgba(5,8,20,0.8)] transition-all duration-300 hover:border-cyan-500/50 hover:bg-[#0C132C] hover:shadow-[0_20px_50px_rgba(0,242,254,0.15)] hover:-translate-y-1"
              >
                <div className="flex items-center gap-2.5">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyanCore shadow-sm">
                    <group.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyanCore transition">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-cyan-500/15 bg-[#0C132C] px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-500/50 hover:bg-cyan-500/15 hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
