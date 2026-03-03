"use client";

import { motion } from "framer-motion";

type Project = {
  title: string;
  description: string;
  tech: string[];
};

export default function ProjectCard({
  title,
  description,
  tech,
}: Project) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="
        bg-white/5
        border border-white/10
        rounded-2xl
        p-8
        backdrop-blur-lg
        transition-all duration-300
        hover:border-blue-500/40
        hover:shadow-[0_0_35px_rgba(59,130,246,0.25)]
      "
    >
      <h3 className="text-2xl font-semibold mb-4 text-white">
        {title}
      </h3>

      <p className="text-gray-400 leading-relaxed mb-6">
        {description}
      </p>

      <div className="flex flex-wrap gap-3">
        {tech.map((item, index) => (
          <span
            key={index}
            className="
              text-xs font-medium
              bg-blue-600/20
              text-blue-400
              px-3 py-1
              rounded-lg
              border border-blue-500/20
              hover:bg-blue-600/30
              transition
            "
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}