import React from "react";
import { spotlights } from "../data/recapData";

export default function Spotlight() {
  return (
    <section id="spotlight" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-cyan-400/15 text-cyan-300 border border-cyan-400/40">
          Student Voices
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
          3 Stories of Grit &amp; Transformation
        </h2>
        <p className="text-zinc-300 mt-3 max-w-2xl mx-auto">
          In their own words—how 2026 at ONE Innovation Hub changed what they thought was possible.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {spotlights.map((person, idx) => (
          <div
            key={idx}
            className="rounded-3xl bg-zinc-950/95 border border-white/10 p-7 flex flex-col justify-between hover:border-cyan-400/50 transition shadow-xl"
          >
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="h-14 w-14 rounded-2xl overflow-hidden bg-gradient-to-br from-[#00F59B]/25 to-cyan-500/25 border border-[#00F59B]/40 flex items-center justify-center shrink-0 relative">
                  <img
                    src={person.photo}
                    alt={person.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover relative z-10"
                  />
                  <span className="font-black text-[#00F59B] text-xl">
                    {person.name.charAt(0)}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-white text-lg">{person.name}</h3>
                  <p className="text-xs text-[#00F59B] font-bold">{person.cohort}</p>
                </div>
              </div>

              <p className="text-zinc-100 italic leading-relaxed">
                “{person.quote}”
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-zinc-400">
                Built: <strong className="text-white">{person.project}</strong>
              </span>
              <a
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-extrabold text-cyan-300 hover:text-cyan-200"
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