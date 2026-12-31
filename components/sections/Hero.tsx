"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Rocket,
  ShieldCheck
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { certificatesList, socials } from "@/lib/data";
import { sounds } from "@/components/sound-effects";

const CommandScene = dynamic(
  () => import("@/components/command-scene").then((m) => m.CommandScene),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden pt-24 sm:pt-32 pb-12"
    >
      {/* Animated 3D WebGL Neural Core (confined gracefully on right + subtle mobile glow) */}
      <div className="pointer-events-none absolute inset-0 opacity-65 sm:opacity-90">
        <CommandScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/40 via-transparent to-[#050814]/90" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 sm:gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        {/* Left Column: Profile Card */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 lg:order-1 mx-auto w-full max-w-[260px] sm:max-w-sm"
        >
          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-[#080E21]/90 p-3.5 shadow-[0_20px_60px_rgba(5,8,20,0.85),0_0_35px_rgba(0,242,254,0.12)] backdrop-blur-xl">
            {/* Availability Beacon */}
            <div className="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-emerald-500/35 bg-[#050814]/90 px-3 py-1 text-xs font-medium text-emerald-400 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px]">Building &amp; Shipping</span>
            </div>

            {/* Profile Image Viewport */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0C132C]">
              <Image
                src="/assets/my_pic.webp"
                alt="Muhammed Hammad"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 384px"
              />
            </div>

            {/* Telemetry Footer */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0C132C] px-3 py-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="h-4 w-4 shrink-0 text-cyanCore" />
                <span className="truncate font-mono text-xs text-slate-200">
                  AI/ML &amp; Full-Stack
                </span>
              </div>
              <span className="shrink-0 rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-cyanCore">
                {certificatesList.length} certs
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 min-w-0 space-y-5"
        >
          {/* Role & Current Milestones Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={socials.paperplane}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playHover()}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/15 px-3 py-1 text-[11px] sm:text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 hover:text-white transition"
            >
              <Rocket className="h-3.5 w-3.5 shrink-0 text-cyanCore" />
              <span className="truncate">Founder @ Paperplane PDF</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </a>

            <a
              href={socials.sorsiri}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playHover()}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-[11px] sm:text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 hover:text-white transition"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="truncate">Intern @ Sorsiri (Ongoing)</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </a>
          </div>

          {/* Name and Role */}
          <div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Muhammed{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emeraldCore bg-clip-text text-transparent">
                Hammad
              </span>
            </h1>
            <p className="mt-2.5 text-base font-semibold text-slate-200 sm:text-2xl lg:text-3xl">
              AI/ML Engineer &amp; Full-Stack Developer
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyanCore" />
                @hammad986
              </span>
              <a
                href={socials.aetherion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-xs text-slate-300 hover:border-cyan-500/40 hover:text-white transition"
              >
                <BriefcaseBusiness className="h-3 w-3 text-emeraldCore" />
                <span>Aetherion Labs</span>
              </a>
              <span className="text-xs text-slate-400 font-mono">B.Tech CSBS (2027)</span>
            </div>
          </div>

          {/* Value Proposition */}
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300 font-normal">
            Founder of{" "}
            <a
              href={socials.paperplane}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyanCore underline decoration-cyan-500/40 underline-offset-4 hover:text-white"
            >
              Paperplane PDF
            </a>{" "}
            (44-tool privacy-first PDF &amp; AI platform) and currently completing a 3-month{" "}
            <strong className="text-white font-semibold">
              Full Stack &amp; AI Software Development Internship
            </strong>{" "}
            at{" "}
            <a
              href={socials.sorsiri}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emeraldCore underline decoration-emerald-500/40 underline-offset-4 hover:text-white"
            >
              Sorsiri
            </a>
            . Building generative AI pipelines, document intelligence systems, and full-stack web apps.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-1">
            <Link
              href="/projects"
              onClick={() => sounds.playClick()}
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className:
                  "w-full sm:w-auto min-h-[46px] justify-center rounded-xl font-semibold shadow-[0_0_24px_rgba(0,242,254,0.22)]"
              })}
            >
              View projects
            </Link>

            <a
              href="/assets/Muhammed_Hammad_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className:
                  "w-full sm:w-auto min-h-[46px] justify-center rounded-xl font-semibold border-white/15 bg-white/[0.04] hover:border-cyan-500/40"
              })}
            >
              <Download className="mr-2 h-4 w-4 text-cyanCore" />
              Download resume
            </a>

            <Link
              href="/contact/"
              onClick={() => sounds.playClick()}
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className:
                  "w-full sm:w-auto min-h-[46px] justify-center rounded-xl font-semibold border-white/15 bg-white/[0.04] hover:border-emerald-500/40"
              })}
            >
              <Award className="mr-2 h-4 w-4 text-emeraldCore" />
              Contact me
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Selected work:{" "}
            <Link
              className="text-cyanCore underline hover:text-cyan-300 transition"
              href="/projects/paperplane-pdf/"
            >
              Paperplane PDF
            </Link>{" "}
            ·{" "}
            <Link
              className="text-cyanCore underline hover:text-cyan-300 transition"
              href="/projects/advanced-video-qa/"
            >
              Video QA
            </Link>{" "}
            ·{" "}
            <Link
              className="text-cyanCore underline hover:text-cyan-300 transition"
              href="/projects/smart-doc-ai/"
            >
              Smart Doc AI
            </Link>{" "}
            ·{" "}
            <Link
              className="text-cyanCore underline hover:text-cyan-300 transition"
              href="/projects/dealflow-crm/"
            >
              DealFlow CRM
            </Link>
          </p>

          {/* Social Handles */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {[
              { href: socials.github, label: "GitHub", icon: Github },
              { href: socials.linkedin, label: "LinkedIn", icon: Linkedin },
              { href: socials.instagram, label: "Instagram", icon: Instagram },
              { href: socials.email, label: "Email", icon: Mail }
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                onClick={() => sounds.playHover()}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-[#0C132C] text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
                aria-label={item.label}
              >
                <item.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
