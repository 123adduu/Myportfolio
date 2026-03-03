"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">

      {/* ===== Background Base Gradient ===== */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#0B0F19] via-[#0f172a] to-[#0B0F19]" />

      {/* ===== Soft Mesh Lights ===== */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[180px] -z-20" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[180px] -z-20" />
      <div className="absolute top-[40%] left-[50%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] -z-20" />

      {/* ===== Subtle Grid Overlay ===== */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:40px_40px]" />

      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-28">

        {/* LEFT CONTENT */}
        <div className="max-w-xl space-y-8">

          {/* Role */}
          <p className="text-lg md:text-xl text-blue-400 font-semibold tracking-wide drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]">
            Full Stack Developer
          </p>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Advaith
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-lg leading-relaxed">
            I design and develop scalable, high-performance web applications
            using modern technologies like Next.js and TypeScript.
            Turning ideas into powerful digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex gap-6 flex-wrap">

            <Link
              href="/projects"
              className="px-8 py-3 rounded-xl text-white font-medium
                         bg-gradient-to-r from-blue-500 to-indigo-600
                         hover:from-blue-600 hover:to-indigo-700
                         shadow-lg hover:shadow-blue-500/40
                         transition-all duration-300"
            >
              Browse Projects →
            </Link>

            <Link
              href="/contact"
              className="px-8 py-3 rounded-xl border border-white/20
                         hover:border-blue-500 hover:text-blue-400
                         transition-all duration-300"
            >
              Contact Me
            </Link>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mt-16 md:mt-0 relative">

          <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-pulse"></div>

          <div className="w-72 h-72 md:w-96 md:h-96 relative rounded-full overflow-hidden border border-white/10">
            <Image
              src="/profile.jpeg"
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </section>

    </main>
  );
}