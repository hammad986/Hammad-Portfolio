import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  TrendingUp
} from "lucide-react";
import { projects } from "@/lib/data";
import { projectNotes } from "@/lib/project-notes";
import { Header } from "@/components/header";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((item) => item.id === slug);
  return {
    title: p?.title ?? "Project",
    description: p?.description,
    alternates: { canonical: `https://hammad986.me/projects/${slug}/` },
    openGraph: {
      title: p?.title,
      description: p?.description,
      url: `https://hammad986.me/projects/${slug}/`,
      images: [{ url: p?.image || "/assets/social-preview.jpg", width: 1200, height: 630 }]
    }
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((item) => item.id === slug);
  if (!p) notFound();
  const notes = projectNotes[p.id];

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-5xl px-4 sm:px-6 pt-24 sm:pt-28 pb-16">
        <Link
          href="/projects/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyanCore hover:text-cyan-300 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All projects</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyanCore">
            {p.type}
          </span>
          {p.badge && (
            <span className="rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
              {p.badge}
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {p.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          {p.longDescription || p.description}
        </p>

        {/* Actions */}
        {p.actions.length > 0 && (
          <div className="my-6 flex flex-col sm:flex-row flex-wrap gap-3">
            {p.actions
              .filter((a) => a.label !== "GitHub Profile")
              .map((a) => (
                <a
                  key={a.href}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold transition min-h-[44px] ${
                    a.type === "live"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(0,242,254,0.28)] hover:from-cyan-400 hover:to-blue-500"
                      : "border border-cyan-500/30 bg-[#0C132C] text-cyanCore hover:border-cyan-400 hover:text-white"
                  }`}
                >
                  {a.type === "live" && <ExternalLink className="h-4 w-4" />}
                  {a.type === "github" && <Github className="h-4 w-4" />}
                  {a.type === "download" && <Download className="h-4 w-4" />}
                  <span>{a.label}</span>
                </a>
              ))}
          </div>
        )}

        {p.demoStatus && (
          <p className="my-5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100">
            {p.demoStatus}
          </p>
        )}

        {/* Impact / Implementation Notes */}
        {p.impactMetrics && p.impactMetrics.length > 0 && (
          <div className="my-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-4 sm:p-5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4" />
              <span>Implementation Highlights</span>
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {p.impactMetrics.map((metric) => (
                <div
                  key={metric}
                  className="rounded-xl border border-emerald-500/20 bg-[#050814]/80 p-3 text-xs text-slate-200 flex items-start gap-2"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{metric}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Breakdown Grid */}
        <div className="grid gap-5 sm:grid-cols-2 my-8">
          {[
            { title: "Problem", text: p.problem ?? p.description },
            { title: "Implementation and contribution", text: notes.contribution },
            { title: "Architecture", text: p.architecture ?? "Architecture details have not been documented." },
            { title: "Trade-offs and limitations", text: notes.tradeoffs },
            { title: "Evidence and availability", text: notes.evidence }
          ].map((item) => (
            <section
              key={item.title}
              className="rounded-2xl border border-cyan-500/20 bg-[#080E21] p-5 sm:p-6"
            >
              <h2 className="mb-2.5 text-base sm:text-lg font-bold text-white flex items-center gap-2">
                {item.title.includes("Trade-offs") ? (
                  <ShieldAlert className="h-4 w-4 text-amber-300 shrink-0" />
                ) : (
                  <Layers className="h-4 w-4 text-cyanCore shrink-0" />
                )}
                <span>{item.title}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.text}</p>
            </section>
          ))}

          <section className="rounded-2xl border border-cyan-500/20 bg-[#080E21] p-5 sm:p-6">
            <h2 className="mb-3 text-base sm:text-lg font-bold text-white">Technologies</h2>
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-lg border border-cyan-500/20 bg-[#0C132C] px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Architecture Diagram if present */}
        {p.architectureSvg && (
          <section className="my-10 rounded-2xl border border-cyan-500/20 bg-[#080E21] p-4 sm:p-6">
            <h2 className="mb-4 text-lg sm:text-xl font-bold text-white">System Architecture Diagram</h2>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050814]">
              <Image
                src={p.architectureSvg}
                alt={`${p.title} architecture diagram`}
                width={1000}
                height={560}
                className="h-auto w-full"
              />
            </div>
          </section>
        )}

        {/* Screenshots */}
        <section className="mt-10">
          <h2 className="mb-5 text-xl sm:text-2xl font-bold text-white">Workflow screenshots</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {p.gallery.map((src, i) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#080E21]"
              >
                <Image
                  src={src}
                  alt={`${p.title} workflow screenshot ${i + 1}`}
                  width={1000}
                  height={650}
                  className="h-auto w-full object-cover object-top"
                />
                <figcaption className="p-3 text-xs sm:text-sm text-slate-300 border-t border-white/10">
                  {p.title} · Screenshot {i + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#080E21] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400">
            Descriptions are grounded in the existing portfolio and available project material. Unsupported benchmarks are not presented as verified results.
          </p>
          <Link
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#050814] hover:bg-cyan-400 transition shrink-0"
            href="/contact/"
          >
            <span>Discuss this project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
