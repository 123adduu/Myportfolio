"use client";

import { Mail, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setLoading(true);
    setStatus("");

    const formData = new FormData(form);

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Message sent successfully 🚀");
        form.reset();
      } else {
        setStatus("Something went wrong ❌");
      }
    } catch (error) {
      setStatus("Something went wrong ❌");
    }

    setLoading(false);
  }

  return (
    <section className="relative min-h-screen text-white overflow-hidden px-10 md:px-20 py-24">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0B0F19] via-[#0f172a] to-[#0B0F19]" />

      {/* Soft Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] -z-10" />

      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <div className="space-y-10">

          <h1 className="text-4xl md:text-5xl font-bold">
            Contact{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              Me
            </span>
          </h1>

          {/* Email */}
          <a
            href="mailto:hegdeadvaiths@gmail.com"
            className="flex items-center gap-6 group cursor-pointer"
          >
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500 transition">
              <Mail className="text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-lg">Email Me</p>
              <p className="text-gray-400 group-hover:text-blue-400 transition">
                hegdeadvaiths@gmail.com
              </p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+918105629557"
            className="flex items-center gap-6 group cursor-pointer"
          >
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500 transition">
              <Phone className="text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-lg">Call Me</p>
              <p className="text-gray-400 group-hover:text-blue-400 transition">
                +91 8105629557
              </p>
            </div>
          </a>

          {/* Socials */}
          <div className="flex items-center gap-6">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <MessageCircle className="text-blue-400" />
            </div>

            <div>
              <p className="font-semibold text-lg mb-2">Socials</p>
              <div className="flex gap-6">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-10 shadow-xl">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block mb-2 text-gray-300">Name</label>
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">Email</label>
              <input
                name="email"
                type="email"
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">Message</label>
              <textarea
                name="message"
                rows={5}
                placeholder="How can I help you?"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white
                         bg-gradient-to-r from-blue-500 to-indigo-600
                         hover:from-blue-600 hover:to-indigo-700
                         shadow-lg hover:shadow-blue-500/40
                         transition-all duration-300"
            >
              {loading ? "Sending..." : "Send Message →"}
            </button>

            {status && (
              <p className="text-sm text-center text-green-400">
                {status}
              </p>
            )}

          </form>
        </div>

      </div>
    </section>
  );
}