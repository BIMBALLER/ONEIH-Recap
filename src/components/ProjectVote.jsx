import React, { useState, useEffect } from "react";
import { initialProjectsForVote } from "../data/recapData";

const VOTES_KEY = "oneih_2026_votes";
const USER_VOTED_KEY = "oneih_2026_user_voted";

export default function ProjectVote() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(VOTES_KEY);
    return saved ? JSON.parse(saved) : initialProjectsForVote;
  });

  const [votedId, setVotedId] = useState(() => {
    return localStorage.getItem(USER_VOTED_KEY) || null;
  });

  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    localStorage.setItem(VOTES_KEY, JSON.stringify(projects));
  }, [projects]);

  const totalVotes = projects.reduce((sum, p) => sum + p.votes, 0);

  const handleVote = (id) => {
    if (votedId) return;
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, votes: p.votes + 1 } : p))
    );
    setVotedId(id);
    localStorage.setItem(USER_VOTED_KEY, id);
  };

  const handleResetPoll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    localStorage.removeItem(VOTES_KEY);
    localStorage.removeItem(USER_VOTED_KEY);
    setProjects(initialProjectsForVote);
    setVotedId(null);
    setConfirmReset(false);
  };

  return (
    <section id="vote" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-400/20 text-amber-300 border border-amber-400/40">
          Live Exhibition Poll
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
          Vote Best Course You Would Love To Explore
        </h2>
        <p className="text-zinc-300 mt-2">
          Tap your favorite course below. Results update live on the entrance screen!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => {
          const percentage =
            totalVotes > 0 ? Math.round((project.votes / totalVotes) * 100) : 0;
          const isSelected = votedId === project.id;

          return (
            <div
              key={project.id}
              onClick={() => handleVote(project.id)}
              className={`relative overflow-hidden rounded-2xl p-6 border transition-all cursor-pointer ${
                isSelected
                  ? "border-[#00F59B] bg-zinc-900 shadow-[0_0_25px_rgba(0,245,155,0.2)]"
                  : "border-white/15 bg-zinc-950/95 hover:border-white/40"
              }`}
            >
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#00F59B]/25 to-cyan-400/15 transition-all duration-700 ease-out"
                style={{ width: `${percentage}%` }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-extrabold text-[#00F59B] uppercase tracking-wider">
                    {project.team}
                  </span>
                  <h3 className="text-2xl font-black text-white mt-1">
                    {project.name}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-3xl font-black text-white">
                    {percentage}%
                  </span>
                  <p className="text-xs text-zinc-300 font-semibold">{project.votes} votes</p>
                </div>
              </div>

              <div className="relative z-10 mt-4 text-sm font-bold text-zinc-200">
                {isSelected
                  ? "✓ Your vote is counted!"
                  : votedId
                  ? "Voting recorded"
                  : "Click to vote →"}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-end gap-3">
        {confirmReset && (
          <button
            type="button"
            onClick={() => setConfirmReset(false)}
            className="text-xs text-zinc-400 hover:text-white cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          onClick={handleResetPoll}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
            confirmReset
              ? "bg-rose-500/20 text-rose-300 border-rose-500/50"
              : "bg-zinc-950 text-zinc-500 border-white/10 hover:text-zinc-300"
          }`}
        >
          {confirmReset ? "Click Again to Confirm Reset" : "Reset Poll"}
        </button>
      </div>
    </section>
  );
}