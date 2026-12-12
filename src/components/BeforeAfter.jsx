import React, { useState } from "react";
import { beforeAfterProjects } from "../data/recapData";

export default function BeforeAfter() {
  const [interactiveIdx, setInteractiveIdx] = useState(null);

  return (
    <section
      id="before-after"
      className="py-24 px-6 bg-zinc-950/60 border-y border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-400/15 text-amber-300 border border-amber-400/40">
            Real Growth
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
            “From This... To This... In 3 Months.”
          </h2>
          <p className="text-zinc-300 mt-3 max-w-2xl mx-auto">
            Side-by-side transformation of our trainees from their very first plain HTML files to live, deployed web applications.
          </p>
        </div>

        <div className="space-y-12">
          {beforeAfterProjects.map((item, idx) => {
            const isInteractive = interactiveIdx === idx;

            return (
              <div
                key={idx}
                className="rounded-3xl bg-zinc-950 border border-white/15 p-6 md:p-8 shadow-2xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-2xl font-black text-white">
                      {item.student}
                    </h3>
                    <p className="text-sm text-[#00F59B] font-bold">
                      {item.track}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setInteractiveIdx(isInteractive ? null : idx)
                      }
                      className={`px-4 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                        isInteractive
                          ? "bg-[#00F59B] text-black border-[#00F59B] shadow-[0_0_20px_rgba(0,245,155,0.4)]"
                          : "bg-zinc-900 hover:bg-zinc-800 border-white/20 text-white"
                      }`}
                    >
                      {isInteractive ? "Lock Scroll Preview" : "Interact Live"}
                    </button>

                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/20 text-xs font-extrabold text-[#00F59B] transition"
                    >
                      Open Site ↗
                    </a>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* BEFORE CARD */}
                  <div className="rounded-2xl bg-zinc-900/80 border border-rose-500/40 p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        BEFORE
                      </span>
                      <span className="text-xs text-zinc-300 font-medium">
                        {item.beforeTitle}
                      </span>
                    </div>

                    <div className="aspect-video rounded-xl overflow-hidden bg-black border border-white/10 relative flex items-center justify-center">
                      <img
                        src={item.beforeImg}
                        alt={item.beforeTitle}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="w-full h-full object-cover relative z-10"
                      />
                      <div className="text-center p-4">
                        <p className="font-mono text-xs text-rose-400 font-bold">
                          &lt;h1&gt;Hello World&lt;/h1&gt;
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">
                          First Plain HTML Week
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* AFTER CARD */}
                  <div className="rounded-2xl bg-zinc-900/80 border border-[#00F59B]/50 p-4 flex flex-col shadow-[0_0_25px_rgba(0,245,155,0.08)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#00F59B]/20 text-[#00F59B] border border-[#00F59B]/40">
                        AFTER • LIVE
                      </span>
                      <span className="text-xs text-white font-semibold">
                        {item.afterTitle}
                      </span>
                    </div>

                    <div className="rounded-xl overflow-hidden bg-black border border-white/15 flex flex-col">
                      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border-b border-white/10">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#00F59B]" />
                        <span className="ml-2 flex-1 truncate rounded bg-black px-2.5 py-0.5 text-[11px] font-mono text-zinc-300">
                          {item.liveUrl.replace(/^https?:\/\//, "")}
                        </span>
                      </div>

                      <div className="aspect-video relative overflow-hidden bg-black">
                        <iframe
                          src={item.liveUrl}
                          title={`${item.student} - ${item.afterTitle}`}
                          loading="lazy"
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                          className={`w-[250%] h-[250%] origin-top-left scale-[0.4] border-0 bg-white ${
                            isInteractive
                              ? "pointer-events-auto"
                              : "pointer-events-none"
                          }`}
                        />

                        {!isInteractive && (
                          <div
                            onClick={() => setInteractiveIdx(idx)}
                            title="Click to interact with live landing page"
                            className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 hover:opacity-100 transition flex items-end justify-center pb-3 cursor-pointer"
                          >
                            <span className="px-3.5 py-1 rounded-full bg-black/90 border border-[#00F59B] text-xs font-extrabold text-[#00F59B]">
                              Click to interact with live site
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}