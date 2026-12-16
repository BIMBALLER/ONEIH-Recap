import React from "react";
import { timelineMilestones } from "../data/recapData";

export default function Timeline() {
  return (
    <section id="timeline" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/40">
          Our 2026 Journey
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
          Four Milestones That Defined 2026
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-2xl mx-auto">
          Every quarter brought bigger classrooms, national accreditation, and real-world impact.
        </p>
      </div>

      <div className="relative border-l-2 border-[#00F59B]/50 ml-2.5 sm:ml-4 md:ml-8 space-y-8 sm:space-y-12">
        {timelineMilestones.map((item, idx) => (
          <div key={idx} className="relative pl-5 sm:pl-8 md:pl-12">
            {/* Glowing Timeline Node Dot */}
            <span className="absolute -left-[9px] sm:-left-[11px] top-3 sm:top-2 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-[#00F59B] shadow-[0_0_16px_#00F59B] ring-4 ring-[#050508]" />

            <div className="grid md:grid-cols-12 gap-5 sm:gap-6 items-center bg-zinc-950/95 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 hover:border-[#00F59B]/50 transition shadow-xl">
              <div className="md:col-span-7 space-y-2.5 sm:space-y-3">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs sm:text-sm font-extrabold text-[#00F59B] uppercase tracking-wider">
                    {item.quarter}
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-zinc-200 leading-relaxed text-sm sm:text-base">
                  {item.desc}
                </p>
              </div>

              <div className="md:col-span-5">
                <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/10 relative flex items-center justify-center">
                  <img
                    src={item.media}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover relative z-10"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-zinc-900 to-black">
                    <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#00F59B]">
                      ONEIH 2026 Archive
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1">
                      {item.tag}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}