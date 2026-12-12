import React, { useState } from "react";
import { recapVideos } from "../data/recapData";

export default function VideoShowcase() {
  const [missingVideos, setMissingVideos] = useState({});

  const handleVideoError = (id) => {
    setMissingVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="videos" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          2026 Video Reels
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
          Watch The 2026 Highlights
        </h2>
        <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
          Two recap reels capturing our cohorts, milestones, and national recognition.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {recapVideos.map((vid) => {
          const isMissing = missingVideos[vid.id];

          return (
            <div
              key={vid.id}
              className="rounded-3xl bg-slate-900/85 border border-slate-800 p-6 flex flex-col justify-between shadow-xl hover:border-emerald-500/40 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {vid.badge}
                  </span>
                </div>

                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative flex items-center justify-center">
                  {!isMissing ? (
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      controls
                      playsInline
                      preload="metadata"
                      onError={() => handleVideoError(vid.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-6">
                      <p className="font-mono text-xs text-emerald-400">
                        Drop video file at {vid.src}
                      </p>
                      <p className="text-sm font-semibold text-slate-300 mt-2">
                        {vid.title}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-extrabold text-white mt-5">
                  {vid.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mt-2">
                  {vid.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}