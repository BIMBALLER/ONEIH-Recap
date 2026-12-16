import React, { useState } from "react";
import { recapVideos } from "../data/recapData";

export default function VideoShowcase() {
  const [missingVideos, setMissingVideos] = useState({});

  const handleVideoError = (id) => {
    setMissingVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="videos" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12 sm:mb-16">
        <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/40">
          2026 Video Reels
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
          Watch The 2026 Highlights
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-2xl mx-auto">
          Two recap reels capturing our cohorts, milestones, and national recognition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {recapVideos.map((vid) => {
          const isMissing = missingVideos[vid.id];

          return (
            <div
              key={vid.id}
              className="rounded-2xl sm:rounded-3xl bg-zinc-950/95 border border-white/10 p-4 sm:p-6 flex flex-col justify-between shadow-xl hover:border-[#00F59B]/50 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/35">
                    {vid.badge}
                  </span>
                </div>

                <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/10 relative flex items-center justify-center">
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
                    <div className="text-center p-4 sm:p-6">
                      <p className="font-mono text-xs text-[#00F59B]">
                        Drop video file at {vid.src}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
                        {vid.title}
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="text-lg sm:text-2xl font-extrabold text-white mt-4 sm:mt-5 leading-snug">
                  {vid.title}
                </h3>
                {vid.caption && (
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mt-2">
                    {vid.caption}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}