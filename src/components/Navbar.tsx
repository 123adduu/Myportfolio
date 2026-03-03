"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-black/70 border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-6 flex justify-between items-center">        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight hover:text-blue-500 transition-colors duration-300"
        >
          Advaith
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`relative text-sm md:text-base font-medium transition-colors duration-300 ${
                pathname === item.path
                  ? "text-blue-500"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-500"
              }`}
            >
              {item.name}

              {/* Premium Animated Underline */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 ${
                  pathname === item.path
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}