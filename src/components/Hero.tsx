import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative max-w-5xl mx-auto py-28 px-6">

      {/* Premium Background Glow (optional if already global) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0B0F19] rounded-3xl"></div>

      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] -z-10"></div>

      {/* Heading */}
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white drop-shadow-[0_0_25px_rgba(59,130,246,0.25)]">
        ADVAITH S
      </h1>

      {/* Description */}
      <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mb-12">
        I'm a passionate Full Stack Developer specializing in building
        modern, responsive, and scalable web applications using
        Next.js, React, and modern web technologies. I love turning
        ideas into real-world digital experiences.
      </p>

      {/* Buttons */}
      <div className="flex gap-6 flex-wrap">

        {/* Browse Projects Button */}
        <Link
          href="/projects"
          className="px-8 py-3 rounded-xl text-white font-medium 
                     bg-gradient-to-r from-blue-500 to-indigo-600
                     hover:from-blue-600 hover:to-indigo-700
                     shadow-lg hover:shadow-blue-500/30
                     transition-all duration-300"
        >
          Browse Projects →
        </Link>

      </div>

    </section>
  );
}