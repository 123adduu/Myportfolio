import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center space-y-6">

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © 2026{" "}
          <span className="text-blue-400 font-medium">
            Advaith S Hegde
          </span>
          . All rights reserved.
        </p>

        {/* Links */}
        <div className="flex justify-center gap-8 text-gray-400 text-sm">

          <a
            href="https://github.com/123adduu"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/advaith-s-hegde-722231293/"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

          <Link
            href="/contact"
            className="hover:text-blue-400 transition"
          >
            Contact
          </Link>

        </div>

      </div>
    </footer>
  );
}