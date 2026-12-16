import React from "react";
import { spotlights } from "../data/recapData";

export default function Spotlight() {
  return (
    <section id="spotlight" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-cyan-400/15 text-cyan-300 border border-cyan-400/40">
          Student Voices
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
          3 Stories of Grit &amp; Transformation
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-2xl mx-auto">
          In their own words—how 2026 at ONE Innovation Hub changed what they thought was possible.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {spotlights.map((person, idx) => (
          <div
            key={idx}
            className="rounded-2xl sm:rounded-3xl bg-zinc-950/95 border border-white/10 p-5 sm:p-7 flex flex-col justify-between hover:border-cyan-400/50 transition shadow-xl"
          >
            <div>
              <div className="flex items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-[#00F59B]/25 to-cyan-500/25 border border-[#00F59B]/40 flex items-center justify-center shrink-0 relative">
                  <img
                    src={person.photo}
                    alt={person.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover relative z-10"
                  />
                  <span className="font-black text-[#00F59B] text-lg sm:text-xl">
                    {person.name.charAt(0)}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="font-extrabold text-white text-base sm:text-lg truncate">
                    {person.name}
                  </h3>
                  <p className="text-xs text-[#00F59B] font-bold truncate">
                    {person.cohort}
                  </p>
                </div>
              </div>

              <p className="text-zinc-100 italic text-sm sm:text-base leading-relaxed">
                “{person.quote}”
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <span className="text-xs text-zinc-400 truncate">
                Built: <strong className="text-white">{person.project}</strong>
              </span>
              <a
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-extrabold text-cyan-300 hover:text-cyan-200 shrink-0"
              >
                Open ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}