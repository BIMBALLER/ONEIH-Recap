import React, { useState, useEffect } from "react";

const GUESTBOOK_KEY = "oneih_2026_guestbook";

const initialMessages = [
  {
    name: "ONEIH Management",
    role: "Host Team",
    message:
      "Proud of every single trainee, mentor, and partner who made 2026 historic in Offa!",
    time: "Exhibition Day",
  },
];

export default function Guestbook() {
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(GUESTBOOK_KEY);
      return saved ? JSON.parse(saved) : initialMessages;
    } catch {
      return initialMessages;
    }
  });

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry = {
      name: name.trim(),
      role: role.trim() || "Exhibition Guest",
      message: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setName("");
    setRole("");
    setMessage("");
  };

  return (
    <section
      id="guestbook"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950/70 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/40">
            Exhibition Guestbook
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 sm:mt-4 leading-tight">
            Sign The 2026 Wall
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-xl mx-auto">
            Leave a shout-out for our 2026 cohorts, instructors, and exhibition builders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-black border border-white/10 p-5 sm:p-7 space-y-4 h-fit shadow-xl"
          >
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amina Bello"
                className="w-full rounded-xl bg-zinc-950 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-1.5">
                Track / Organization
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. NSQ Cohort / Guest"
                className="w-full rounded-xl bg-zinc-950 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-1.5">
                Message *
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your 2026 recap note..."
                className="w-full rounded-xl bg-zinc-950 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-extrabold bg-[#00F59B] text-[#050508] hover:brightness-110 transition shadow-[0_0_20px_rgba(0,245,155,0.25)] cursor-pointer"
            >
              Post to 2026 Wall ✦
            </button>
          </form>

          {/* Messages Feed */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {entries.map((entry, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-black border border-white/10 p-4 sm:p-5 shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-extrabold text-white text-sm sm:text-base">
                      {entry.name}
                    </h4>
                    <span className="text-xs font-bold text-[#00F59B]">
                      {entry.role}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {entry.time}
                  </span>
                </div>
                <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
                  {entry.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}