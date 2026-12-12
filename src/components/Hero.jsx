import React from "react";
import { heroStats } from "../data/recapData";

export default function Hero({ isKiosk, onToggleKiosk }) {
  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-[#050508]">
      {/* Vibrant Multi-Tone Spotlight Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[520px] rounded-full bg-[#00F59B]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-[380px] w-[480px] rounded-full bg-cyan-500/20 blur-[120px]" />

      {/* Top Sticky Bar */}
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-[#050508]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#00F59B] shadow-[0_0_12px_#00F59B] animate-pulse" />
            <span className="font-black tracking-tight text-white text-lg">
              ONEIH <span className="text-[#00F59B]">2026 WRAPPED</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-300">
            <a href="#timeline" className="hover:text-[#00F59B] transition">Journey</a>
            <a href="#videos" className="hover:text-[#00F59B] transition">Videos</a>
            <a href="#before-after" className="hover:text-[#00F59B] transition">Before vs After</a>
            <a href="#spotlight" className="hover:text-[#00F59B] transition">Spotlights</a>
            <a href="#thank-you" className="hover:text-[#00F59B] transition">Thank You Wall</a>
            <a href="#vote" className="hover:text-[#00F59B] transition">Live Vote</a>
            <a href="#guestbook" className="hover:text-[#00F59B] transition">Guestbook</a>
          </div>

          <button
            onClick={onToggleKiosk}
            className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider border transition cursor-pointer ${
              isKiosk
                ? "bg-[#00F59B] text-black border-[#00F59B] shadow-[0_0_25px_rgba(0,245,155,0.5)]"
                : "bg-zinc-900 text-white border-white/20 hover:border-[#00F59B] hover:text-[#00F59B]"
            }`}
          >
            {isKiosk ? "● Big Screen Auto-Scroll ON" : "▶ Entrance Big Screen Mode"}
          </button>
        </div>
      </nav>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F59B]/15 border border-[#00F59B]/40 text-[#00F59B] text-xs font-extrabold uppercase tracking-widest mb-6 shadow-[0_0_20px_rgba(0,245,155,0.15)]">
          <span>ONE Innovation Hub • Offa, Kwara State</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.06]">
          2026: The Year We{" "}
          <span className="bg-gradient-to-r from-[#00F59B] via-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
            Leveled Up.
          </span>
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-zinc-200 leading-relaxed font-normal">
          From empowering 100 youths with laptops and earning NBTE certification, to Girls in ICT taking 2nd Runner-Up in North Central with an Abuja invitation hosted by First Lady Remi Tinubu, Fed Poly Offa HND MSQ, and 150 NELFUND NSQ trainees—this is our 2026 story.
        </p>

        {/* Big Bold Numbers Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className={`rounded-3xl bg-zinc-950/90 border p-8 text-left transition duration-300 ${stat.border} ${stat.glow}`}
            >
              <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-400">
                {stat.label}
              </p>
              <p className={`text-5xl md:text-6xl font-black mt-3 ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="text-sm text-zinc-200 mt-3 font-medium">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}