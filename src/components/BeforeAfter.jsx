import React, { useState } from "react";
import { beforeAfterProjects } from "../data/recapData";

export default function BeforeAfter() {
  const [activeViews, setActiveViews] = useState({});

  const toggleView = (idx, view) => {
    setActiveViews((prev) => ({ ...prev, [idx]: view }));
  };

  return (
    <section
      id="before-after"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950/70 border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-amber-400/15 text-amber-300 border border-amber-400/40">
            Day 1 vs Exhibition Day
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
            From First Line of Code to Live Products
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-2xl mx-auto">
            Toggle between their earliest starter exercises and the production projects they shipped in 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {beforeAfterProjects.map((item, idx) => {
            const currentView = activeViews[idx] || "after";
            const isAfter = currentView === "after";

            return (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-3xl bg-black border border-white/10 p-4 sm:p-6 flex flex-col justify-between hover:border-amber-400/50 transition shadow-xl"
              >
                <div>
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {item.student}
                    </h3>
                    <p className="text-xs font-bold text-[#00F59B] mt-0.5">
                      {item.track}
                    </p>
                  </div>

                  {/* Mobile & Desktop Switcher */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-900 border border-white/10 mb-4">
                    <button
                      type="button"
                      onClick={() => toggleView(idx, "before")}
                      className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                        !isAfter
                          ? "bg-zinc-700 text-white shadow"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Day 1 (Before)
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleView(idx, "after")}
                      className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                        isAfter
                          ? "bg-[#00F59B] text-[#050508] shadow"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      2026 Live (After)
                    </button>
                  </div>

                  {/* Preview Box */}
                  <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 relative flex items-center justify-center">
                    <img
                      src={isAfter ? item.afterImg : item.beforeImg}
                      alt={isAfter ? item.afterTitle : item.beforeTitle}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="w-full h-full object-cover relative z-10"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-zinc-900 to-black">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        {isAfter ? "Live Deployment" : "Starter Exercise"}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white mt-1">
                        {isAfter ? item.afterTitle : item.beforeTitle}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-zinc-200 mt-3.5 leading-snug">
                    {isAfter ? item.afterTitle : item.beforeTitle}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {isAfter ? "Production Build" : "Beginner Stage"}
                  </span>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-extrabold text-amber-300 hover:text-amber-200 shrink-0"
                  >
                    Visit Live ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}