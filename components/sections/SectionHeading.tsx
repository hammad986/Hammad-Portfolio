"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  const pathname = usePathname();
  const primaryEyebrows: Record<string, string> = {
    "/projects": "Projects and Case Studies",
    "/certifications": "Credentials and Learning",
    "/about": "Systems Architecture & Philosophy",
    "/experience": "Industry Trajectory",
    "/contact": "Direct Engineering Contact"
  };
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const Heading =
    primaryEyebrows[normalizedPath]?.toLowerCase() === eyebrow.toLowerCase()
      ? "h1"
      : "h2";

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-cyanCore">
        {eyebrow}
      </p>
      <Heading className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
        {title}
      </Heading>
      <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-300">
        {body}
      </p>
    </motion.div>
  );
}
