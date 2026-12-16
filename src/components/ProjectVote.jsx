import React, { useState, useEffect } from "react";
import { initialProjectsForVote } from "../data/recapData";

const STORAGE_KEY = "oneih_2026_votes";
const USER_VOTED_KEY = "oneih_2026_user_voted";

export default function ProjectVote() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialProjectsForVote;
    } catch {
      return initialProjectsForVote;
    }
  });

  const [votedId, setVotedId] = useState(() => {
    try {
      return localStorage.getItem(USER_VOTED_KEY) || null;
    } catch {
      return null;
    }
  });

  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {}
  }, [projects]);

  const totalVotes = projects.reduce((sum, p) => sum + p.votes, 0);

  const handleVote = (id) => {
    if (votedId === id) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === id) return { ...p, votes: p.votes + 1 };
        if (p.id === votedId) return { ...p, votes: Math.max(0, p.votes - 1) };
        return p;
      })
    );
    setVotedId(id);
    try {
      localStorage.setItem(USER_VOTED_KEY, id);
    } catch {}
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    setProjects(initialProjectsForVote);
    setVotedId(null);
    setConfirmReset(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(USER_VOTED_KEY);
    } catch {}
  };

  return (
    <section id="vote" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-10 sm:mb-14">
        <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/40">
          Exhibition Live Poll
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
          Vote Your Favorite 2026 Track
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-xl mx-auto">
          Cast your live vote on Exhibition Day. Total votes cast:{" "}
          <strong className="text-[#00F59B]">{totalVotes}</strong>
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => {
          const pct = totalVotes > 0 ? Math.round((proj.votes / totalVotes) * 100) : 0;
          const isSelected = votedId === proj.id;

          return (
            <div
              key={proj.id}
              className={`rounded-2xl sm:rounded-3xl bg-zinc-950/95 border p-4 sm:p-6 transition ${
                isSelected
                  ? "border-[#00F59B] shadow-[0_0_25px_rgba(0,245,155,0.16)]"
                  : "border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-xl font-black text-white">
                      {proj.name}
                    </h3>
                    {isSelected && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#00F59B] text-[#050508]">
                        Your Vote ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    {proj.team} • <strong className="text-zinc-200">{proj.votes} votes</strong> ({pct}%)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleVote(proj.id)}
                  className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[#00F59B] text-[#050508]"
                      : "bg-zinc-900 text-white border border-white/15 hover:border-[#00F59B]"
                  }`}
                >
                  {isSelected ? "Voted" : "Vote Track"}
                </button>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 sm:h-3 rounded-full bg-zinc-900 overflow-hidden mt-3.5 sm:mt-4 border border-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00F59B] to-cyan-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Two-Click Admin Reset */}
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={handleReset}
          className={`px-4 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
            confirmReset
              ? "bg-rose-500 text-white border-rose-500"
              : "bg-transparent text-zinc-500 border-white/10 hover:text-zinc-300"
          }`}
        >
          {confirmReset ? "Click Again to Confirm Poll Reset" : "Reset Exhibition Poll"}
        </button>
      </div>
    </section>
  );
}