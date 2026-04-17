"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-[#222]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-white text-lg font-bold tracking-[-0.5px]">
            Vocara
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {["Features", "How it Works", "Levels"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/ /g, "-")}`}
                className="px-4 py-2 text-sm text-[#999] hover:text-white transition-colors font-medium"
              >
                {label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/dashboard"
              className="px-5 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-[#999] hover:text-white"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-px bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block h-px bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111] border-t border-[#222] px-6 py-4 space-y-1">
          {["Features", "How it Works", "Levels"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm text-[#999] hover:text-white font-medium"
            >
              {label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#222]">
            <Link href="/dashboard" className="block text-center py-3 text-sm font-medium text-black bg-white rounded-full">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
