export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Git & GitHub",
  ];

  return (
    <section className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-semibold tracking-tight mb-14">
        Technical Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="py-4 bg-white/10 dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-xl hover:shadow-xl transition-all duration-300"
          >
            <p className="font-medium">{skill}</p>
          </div>
        ))}
      </div>
    </section>
  );
}