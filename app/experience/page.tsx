import { Header } from "@/components/header";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience & Internships",
  description:
    "Engineering trajectory including Full Stack & AI Software Development Internship at Sorsiri (ongoing) and completed internships at ThirdVizion, Saiket Systems, InAmbigous, LabMentix, Navodita, and CodeBind.",
  alternates: { canonical: "https://hammad986.me/experience/" }
};

export default function ExperiencePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-16">
        <Experience />
      </main>
      <Footer />
    </>
  );
}
