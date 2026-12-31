"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ShieldCheck, ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { sounds } from "@/components/sound-effects";

export function Experience() {
  return (
    <section id="experience" className="px-4 sm:px-6 py-20 sm:py-24 z-10 relative">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Industry Trajectory"
          title="Engineering Internships & Real Experience"
          body="A proven track record of shipping production code, full-stack AI workflows, Python automation pipelines, and data intelligence systems."
        />

        {/* Chronological Cyber Node Timeline */}
        <div className="relative mt-10 sm:mt-12 space-y-6 before:absolute before:left-3.5 before:top-3 before:h-[calc(100%-1.5rem)] before:w-0.5 before:bg-gradient-to-b before:from-emerald-400 before:via-cyan-500 before:to-blue-600 sm:before:left-1/2">
          {experience.map((item, index) => {
            const hasCert = Boolean(item.certId);
            const isOddDesktop = index % 2 === 1;

            return (
              <motion.div
                key={`${item.role}-${item.company}`}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className={cn(
                  "relative grid gap-4 sm:grid-cols-2",
                  isOddDesktop ? "sm:text-right" : ""
                )}
              >
                <div
                  onMouseEnter={() => sounds.playHover()}
                  className={cn(
                    "group relative ml-8 sm:ml-0 rounded-2xl sm:rounded-3xl border bg-[#080E21] p-4 sm:p-6 shadow-[0_20px_60px_rgba(5,8,20,0.8)] transition-all duration-300 hover:bg-[#0C132C] hover:-translate-y-1",
                    item.isCurrent
                      ? "border-emerald-500/45 shadow-[0_20px_60px_rgba(0,245,160,0.12)] hover:border-emerald-400"
                      : "border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-[0_20px_60px_rgba(0,242,254,0.15)]",
                    isOddDesktop ? "sm:col-start-1" : "sm:col-start-2"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-semibold text-cyan-200",
                      isOddDesktop ? "sm:justify-end" : ""
                    )}
                  >
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-cyanCore hover:text-white transition"
                      >
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.company}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-bold text-cyanCore">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.company}</span>
                      </span>
                    )}

                    {item.isCurrent && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Ongoing
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3 shrink-0" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-cyanCore transition">
                    {item.role}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300 font-normal">
                    {item.detail}
                  </p>

                  <div
                    className={cn(
                      "mt-4 flex flex-wrap gap-1.5",
                      isOddDesktop ? "sm:justify-end" : ""
                    )}
                  >
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-cyan-500/15 bg-[#0C132C] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {hasCert && (
                    <div
                      className={cn(
                        "mt-4 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-3 border-t border-white/10",
                        isOddDesktop ? "sm:justify-end" : ""
                      )}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Completion document in credentials library</span>
                    </div>
                  )}
                </div>

                {/* Timeline Radiant Node */}
                <span
                  className={cn(
                    "absolute left-3.5 top-6 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 bg-[#050814] sm:left-1/2",
                    item.isCurrent
                      ? "border-emerald-400 shadow-[0_0_18px_rgba(0,245,160,1)]"
                      : "border-cyanCore shadow-[0_0_15px_rgba(0,242,254,1)]"
                  )}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
