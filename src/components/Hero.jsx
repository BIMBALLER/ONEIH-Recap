import React from "react";
import { heroStats } from "../data/recapData";

export default function Hero({ isKiosk, onToggleKiosk }) {
  return (
    <header className="relative overflow-hidden border-b border-white/10 pt-6 sm:pt-10 pb-16 sm:pb-24 px-4 sm:px-6">
      {/* Subtle Ambient Neon Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] sm:w-[680px] h-[240px] sm:h-[360px] rounded-full bg-[#00F59B]/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Bar */}
        <nav className="flex flex-wrap items-center justify-between gap-3 mb-10 sm:mb-16">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <img
              src="/images/timeline/OneLogoWhite.png"
              alt="ONE Innovation Hub Logo"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/40">
              2026 Wrapped
            </span>
          </div>

          <button
            onClick={onToggleKiosk}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border transition flex items-center gap-2 cursor-pointer ${
              isKiosk
                ? "bg-[#00F59B] text-[#050508] border-[#00F59B] shadow-[0_0_20px_rgba(0,245,155,0.45)]"
                : "bg-zinc-950/90 text-white border-white/15 hover:border-[#00F59B]/60"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isKiosk ? "bg-[#050508] animate-ping" : "bg-[#00F59B]"
              }`}
            />
            {isKiosk ? "Stop Auto-Scroll" : "Exhibition Kiosk Mode"}
          </button>
        </nav>

        {/* Main Hero Title */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-cyan-300 mb-3 sm:mb-4">
            Offa &amp; Environment Innovation Hub • Year In Review
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]">
            2026: A Year Of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F59B] via-cyan-300 to-amber-300">
              Builders &amp; Breakthroughs
            </span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 max-w-2xl mx-auto leading-relaxed">
            From national NBTE accreditation and federal TVET cohorts to Girls in ICT recognition in Abuja—here is how ONE Innovation Hub turned potential into real-world tech talent in 2026.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-7 sm:mt-9">
            <a
              href="#timeline"
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold bg-[#00F59B] text-[#050508] hover:brightness-110 transition shadow-[0_0_25px_rgba(0,245,155,0.3)]"
            >
              Explore 2026 Milestones ↓
            </a>
            <a
              href="#vote"
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold bg-zinc-950/90 text-white border border-white/15 hover:border-cyan-400/60 transition"
            >
              Vote Live Projects
            </a>
          </div>
        </div>

        {/* 4 Sharp Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16">
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className={`rounded-2xl sm:rounded-3xl bg-zinc-950/95 border ${stat.border} ${stat.glow} p-5 sm:p-7 transition duration-300 flex flex-col justify-between`}
            >
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                {stat.label}
              </span>
              <div
                className={`text-3xl sm:text-4xl md:text-5xl font-black mt-2 sm:mt-3 tracking-tight ${stat.accent}`}
              >
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 mt-2 sm:mt-3 leading-snug">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}