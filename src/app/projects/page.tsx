import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="relative min-h-screen py-24 px-6">

      {/* Background same as Hero */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0B0F19]"></div>

      {/* Subtle Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] -z-10"></div>

      <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16 drop-shadow-[0_0_25px_rgba(59,130,246,0.25)]">
        My Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        <ProjectCard
          title="SmartLocal"
          description="Production-level local services marketplace platform connecting users with trusted professionals. Includes booking flow, checkout simulation, ratings & reviews system."
          tech={[
            "Next.js 14",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "App Router",
          ]}
        />

        <ProjectCard
          title="AI-Powered Multilingual Content Localization Engine"
          description="End-to-end AI localization system for skill training courses supporting multiple Indian languages. Integrates Translation Memory, glossary enforcement, RAG, OCR and Speech-to-Text."
          tech={[
            "Next.js",
            "Node.js",
            "Gemini API",
            "NLP",
            "OCR",
            "RAG",
          ]}
        />

        <ProjectCard
          title="Developer Portfolio"
          description="Full-stack responsive portfolio website featuring animations, SEO optimization, email integration and modern UI architecture."
          tech={[
            "Next.js",
            "TypeScript",
            "Tailwind",
            "Framer Motion",
          ]}
        />

      </div>
    </section>
  );
}