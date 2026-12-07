"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";

interface CTAProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTA({
  title = "Ready to see this process running for your business?",
  subtitle = "Start with a quick Quantum Growth Scan or book a 30-minute walkthrough with our Bengaluru team.",
  buttonText = "Book Discovery Call",
  buttonHref = "/contact",
}: CTAProps) {
  return (
    <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06] relative overflow-hidden w-full">
      <div className="max-w-5xl mx-auto">
        <div className="k-panel k-panel-hot rounded-3xl p-8 sm:p-14 text-center flex flex-col items-center gap-6 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[420px] h-[200px] rounded-full blur-[100px] opacity-25"
            style={{ background: "linear-gradient(90deg, #2AF5B8, #818CF8)" }}
          />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display k-heading tracking-tight max-w-2xl relative z-10">
            {title}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed relative z-10">
            {subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2 relative z-10">
            <Link
              to={buttonHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8] transition-all"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919972965677"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#2AF5B8]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
