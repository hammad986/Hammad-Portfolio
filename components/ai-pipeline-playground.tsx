"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, ShieldAlert, Workflow } from "lucide-react";

const pipelines = [
  {
    id: "paperplane",
    name: "Paperplane Hybrid Engine",
    subtitle: "Browser WASM + Encrypted AI Workers",
    steps: [
      { title: "Workspace Input", detail: "Select from 44 PDF, security, or photo suites" },
      { title: "Mode Router", detail: "Browser-local toggle keeps supported files on-device" },
      { title: "Canvas / AI Core", detail: "Execute PDF-Lib edits or temporary AI extraction" },
      { title: "Clean Export", detail: "Download PDF / CSV / JSON with auto-cleanup" }
    ],
    tradeoff:
      "Browser-local jobs run without file upload; AI workflows and heavy conversions use temporary server processing with scheduled deletion."
  },
  {
    id: "doc-ai",
    name: "Document extraction",
    subtitle: "Vision OCR + Schema Validation",
    steps: [
      { title: "Ingest Document", detail: "Load multi-page PDF, invoice, or contract" },
      { title: "Multimodal Parse", detail: "Extract text and table layout via Vision LLM" },
      { title: "Zod Mapping", detail: "Enforce strict JSON types & fallback routing" },
      { title: "Review & Export", detail: "Verify source fields and export CSV/PDF" }
    ],
    tradeoff:
      "Complex handwritten layouts and ambiguous fields still require human-in-the-loop source review."
  },
  {
    id: "video-qa",
    name: "Video question answering",
    subtitle: "Whisper + Temporal FAISS Retrieval",
    steps: [
      { title: "Media Sampling", detail: "Transcribe audio via Whisper and sample frames" },
      { title: "Temporal Chunking", detail: "Preserve start/end second metadata in vectors" },
      { title: "FAISS Retrieval", detail: "Match natural-language query to time windows" },
      { title: "Timestamp Proof", detail: "Synthesize answer & seek player to frame" }
    ],
    tradeoff:
      "Speech transcription noise and chunk boundaries can affect answer recall; visual claims should be checked at the cited frame."
  },
  {
    id: "crm",
    name: "Client-side CRM",
    subtitle: "Zero-Backend Kanban Persistence",
    steps: [
      { title: "Pipeline Intake", detail: "Capture clients, deal values & follow-ups" },
      { title: "Kanban Drag Sync", detail: "Move deals across stages at 60fps" },
      { title: "Browser Storage", detail: "Persist workspace locally in browser state" },
      { title: "Revenue Telemetry", detail: "Compute live stage totals & charts" }
    ],
    tradeoff:
      "Local browser storage is device-specific and can be cleared; it is not an encrypted multi-device server database."
  }
];

export function AiPipelinePlayground() {
  const [active, setActive] = useState(0);
  const current = pipelines[active];

  return (
    <div className="rounded-3xl border border-cyan-500/25 bg-[#080E21] p-5 sm:p-7 shadow-[0_20px_60px_rgba(5,8,20,0.8)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyanCore mb-1">
            <Workflow className="h-3.5 w-3.5" />
            <span>Interactive System Walkthrough</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Architecture Walkthrough
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Illustrative guide to portfolio workflows — showing real data boundaries and engineering trade-offs (not a live AI benchmark).
          </p>
        </div>
        <span className="self-start sm:self-auto shrink-0 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyanCore">
          {current.subtitle}
        </span>
      </div>

      {/* Pipeline Selector Tabs */}
      <div className="flex flex-wrap gap-2 pb-5 border-b border-white/10">
        {pipelines.map((item, idx) => {
          const isSelected = idx === active;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(idx)}
              className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                isSelected
                  ? "text-[#050814]"
                  : "border border-cyan-500/25 bg-[#0C132C] text-slate-200 hover:border-cyan-500/50 hover:text-white"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="portfolio-pipeline-pill"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400"
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Step Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24 }}
          className="mt-5 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {current.steps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-cyan-500/20 bg-[#0C132C] p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/35 font-mono text-[11px] font-bold text-cyanCore">
                    0{i + 1}
                  </span>
                  <Cpu className="h-3.5 w-3.5 text-emerald-400 opacity-75" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-white">{step.title}</p>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5 sm:p-4 flex items-start gap-2.5 text-xs sm:text-sm text-amber-100/90">
            <ShieldAlert className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
            <p>
              <strong className="text-amber-200 font-semibold">Trade-off:</strong> {current.tradeoff}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
