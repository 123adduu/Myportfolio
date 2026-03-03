export default function AboutPage() {
  return (
    <section className="relative min-h-screen py-24 px-6">

      {/* Background (Same Premium Blue Theme) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0B0F19]"></div>

      <div className="max-w-6xl mx-auto">

        {/* ===== About Section ===== */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-10">
          About <span className="text-blue-400">Me</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left Content */}
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              I'm Advaith, a passionate Full Stack Developer focused on building
              scalable, intelligent, and user-centered web applications.
            </p>

            <p>
              I specialize in crafting modern digital solutions that combine
              clean frontend architecture with powerful backend systems.
              My work emphasizes performance, accessibility, and seamless
              user experience.
            </p>

            <p>
              With hands-on experience in React, Next.js, Node.js, and AI
              integrations, I aim to develop systems that are not just
              functional — but optimized, inclusive, and production-ready.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-lg hover:border-blue-500/40 transition duration-300">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Core Focus Areas
            </h2>

            <ul className="space-y-4 text-gray-400">
              <li>• AI-Powered Web Applications</li>
              <li>• Accessibility & Inclusive Systems</li>
              <li>• Full Stack Architecture Design</li>
              <li>• API Integration & Backend Logic</li>
              <li>• Performance & Scalable Systems</li>
            </ul>
          </div>

        </div>

        {/* ===== Skills Section ===== */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold text-white mb-10">
            Technical <span className="text-blue-400">Skills</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "MongoDB",
              "Tailwind CSS",
              "AI Integrations",
              "REST APIs",
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-xl py-6 text-center text-gray-300 hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)] transition duration-300"
              >
                {skill}
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}