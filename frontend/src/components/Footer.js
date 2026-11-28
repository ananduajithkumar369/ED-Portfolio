"use client";
import React from "react";
import Link from "next/link";
import { Linkedin, Instagram, Mail, Phone, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full border-t border-zinc-200 bg-white py-12 px-5 md:px-8 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Brand & Availability */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <img
                src="/20250906_115852(0).jpg"
                alt="Anandu Ajithkumar"
                className="w-10 h-10 rounded-full object-cover border border-zinc-200 flex-shrink-0"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-zinc-950 font-semibold text-sm tracking-tight">
                  Anandu Ajithkumar
                </span>
                <span className="text-[11px] text-zinc-500 font-medium">
                  Python Developer &amp; Digital Marketer
                </span>
              </div>
            </Link>
            <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin className="w-3.5 h-3.5 text-zinc-400" />
              <span>Ernakulam, Kerala &middot; Available for freelance &amp; collaborations</span>
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
            <a
              href="mailto:ananduajithkumar369@gmail.com"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-white hover:border-zinc-300 text-xs font-medium text-zinc-800 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
              <span>ananduajithkumar369@gmail.com</span>
            </a>

            <a
              href="https://wa.me/917510926196"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-white hover:border-zinc-300 text-xs font-mono text-zinc-800 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
              <span>+91 7510926196</span>
            </a>

            <div className="flex items-center gap-2">
              {[
                {
                  label: "Instagram",
                  icon: Instagram,
                  href: "https://www.instagram.com/an4nduu_?igsh=cTlnMDExenJ2ZXE4",
                },
                {
                  label: "LinkedIn",
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/anandu-ajithkumar/",
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 hover:bg-white transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-xs">
            &copy; {currentYear} Anandu Ajithkumar. All rights reserved.
          </p>
          <button
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
