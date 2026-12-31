"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Search, ArrowRight, Bot } from "lucide-react";
import { portfolioCounts, projects, socials } from "@/lib/data";
import { useDialog } from "./use-dialog";

export function AiAssistantModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const dialogRef = useDialog(isOpen, onClose);

  const entries = [
    {
      question: "What is Paperplane PDF?",
      answer:
        "Paperplane PDF (paperplanepdf.me) is a 44-tool privacy-first online PDF workspace, interactive Studio canvas editor, and AI Document Intelligence platform founded and built by Muhammed Hammad.",
      href: "/projects/paperplane-pdf/",
      label: "Paperplane PDF case study"
    },
    {
      question: "Where is Hammad currently interning?",
      answer:
        "He is currently completing a 3-month ongoing Full Stack & AI Software Development Internship at Sorsiri (sorsiri.in), building full-stack web and AI software systems (Dec 2026 – Present).",
      href: "/experience/",
      label: "View experience timeline"
    },
    {
      question: "What does Hammad work on?",
      answer:
        "AI/ML and generative AI applications, Python, retrieval workflows, privacy-first SaaS tools, and full-stack Next.js/TypeScript web development.",
      href: "/about/",
      label: "About and skills"
    },
    {
      question: "Where can I explore his projects?",
      answer: `${portfolioCounts.projects} featured projects, including Paperplane PDF and ${portfolioCounts.windowsApps} Windows applications. Availability and source links are listed on each project page.`,
      href: "/projects/",
      label: "All projects"
    },
    ...projects.map((p) => ({
      question: p.title,
      answer: p.description,
      href: `/projects/${p.id}/`,
      label: "Project details"
    })),
    {
      question: "Where are his credentials?",
      answer: `${portfolioCounts.credentials} credential documents are listed. Issuer verification links are shown where available; a hosted document is not independent verification.`,
      href: "/certifications/",
      label: "Credentials"
    },
    {
      question: "How can I contact Hammad?",
      answer: `Email ${socials.rawEmail} about roles, internships, or Aetherion Labs collaboration.`,
      href: "/contact/",
      label: "Contact"
    },
    {
      question: "Where can I download his resume?",
      answer: "The existing resume PDF is available below.",
      href: "/assets/Muhammed_Hammad_S_Resume.pdf",
      label: "Resume PDF"
    }
  ];

  if (!isOpen) return null;

  const results = entries.filter((e) =>
    (e.question + e.answer).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="faq-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-6 backdrop-blur-xl"
    >
      <div onClick={onClose} className="absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl max-h-[88dvh] flex flex-col overflow-hidden rounded-3xl border border-cyan-500/30 bg-[#080E21] shadow-[0_25px_80px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-cyan-500/20 bg-[#0C132C] px-5 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Bot className="h-5 w-5 text-cyanCore shrink-0" />
            <h2 id="faq-title" className="text-base sm:text-xl font-bold text-white truncate">
              Portfolio FAQ
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close FAQ"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-500 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          <p className="text-xs sm:text-sm text-slate-300">
            A searchable, local guide to this portfolio. No AI model, training or live retrieval is involved. Searches stay in your browser.
          </p>

          <label className="flex items-center gap-2.5 rounded-2xl border border-cyan-500/30 bg-[#0C132C] px-4 py-3 focus-within:border-cyanCore">
            <Search aria-hidden="true" className="h-4 w-4 text-cyanCore shrink-0" />
            <span className="sr-only">Search questions</span>
            <input
              className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 outline-none"
              placeholder="Search Paperplane, Sorsiri, skills, credentials, contact..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="space-y-3" aria-live="polite">
            {results.map((e) => (
              <section
                key={e.question}
                className="rounded-2xl border border-white/10 bg-[#0C132C]/80 p-4 hover:border-cyan-500/30 transition"
              >
                <h3 className="text-sm font-bold text-white">{e.question}</h3>
                <p className="my-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {e.answer}
                </p>
                {e.href.endsWith(".pdf") ? (
                  <a
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyanCore hover:text-cyan-300 transition"
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                  >
                    <span>{e.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyanCore hover:text-cyan-300 transition"
                    href={e.href}
                    onClick={onClose}
                  >
                    <span>{e.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </section>
            ))}
            {!results.length && (
              <p className="text-sm text-slate-400 text-center py-6">
                No matching questions. Try another term or visit Contact.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
