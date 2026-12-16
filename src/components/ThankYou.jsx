import React from "react";
import { thankYouWall } from "../data/recapData";

export default function ThankYou() {
  return (
    <section
      id="thank-you"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950/70 border-y border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-rose-500/20 text-rose-300 border border-rose-400/40">
            Wall of Gratitude
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
            Thank You For Making 2026 Possible
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-2xl mx-auto">
            To our sponsors, government partners, institutions, trainers, and parents—every milestone this year stands on your support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="rounded-2xl sm:rounded-3xl bg-black border border-amber-400/40 p-5 sm:p-8 shadow-[0_0_25px_rgba(251,191,36,0.08)]">
            <h3 className="text-lg sm:text-xl font-black text-amber-300 mb-3.5 sm:mb-4">
              Sponsors &amp; Government Initiatives
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
              {thankYouWall.sponsors.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-zinc-100 font-medium">
                  <span className="text-amber-300 mt-0.5 shrink-0">★</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-black border border-[#00F59B]/40 p-5 sm:p-8 shadow-[0_0_25px_rgba(0,245,155,0.08)]">
            <h3 className="text-lg sm:text-xl font-black text-[#00F59B] mb-3.5 sm:mb-4">
              Hosts, Academic &amp; Hub Partners
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
              {thankYouWall.partners.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-zinc-100 font-medium">
                  <span className="text-[#00F59B] mt-0.5 shrink-0">◆</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-black border border-cyan-400/40 p-5 sm:p-8 shadow-[0_0_25px_rgba(34,211,238,0.08)]">
            <h3 className="text-lg sm:text-xl font-black text-cyan-300 mb-3.5 sm:mb-4">
              Trainers, Mentors &amp; Assessors
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
              {thankYouWall.trainers.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-zinc-100 font-medium">
                  <span className="text-cyan-300 mt-0.5 shrink-0">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-black border border-rose-400/40 p-5 sm:p-8 flex flex-col justify-between shadow-[0_0_25px_rgba(244,63,94,0.08)]">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-rose-400 mb-3.5 sm:mb-4">
                Parents, Guardians &amp; Community
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
                {thankYouWall.parents.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-zinc-100 font-medium">
                    <span className="text-rose-400 mt-0.5 shrink-0">♥</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10 text-xs text-zinc-400">
              “When a community invests in skills, an entire generation rises.” — ONE Innovation Hub
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}