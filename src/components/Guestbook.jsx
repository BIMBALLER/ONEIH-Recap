import React, { useState, useEffect } from "react";

const starterMessages = [
  {
    id: 1,
    name: "ONEIH Management",
    role: "Organizers",
    message:
      "Welcome to ONE Innovation Hub Exhibition 2026! Sign the wall to encourage our trainees.",
    time: "Today",
  },
];

export default function Guestbook() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("oneih_2026_guestbook");
    return saved ? JSON.parse(saved) : starterMessages;
  });

  const [name, setName] = useState("");
  const [role, setRole] = useState("Parent / Guardian");
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("oneih_2026_guestbook", JSON.stringify(entries));
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      role,
      message: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setEntries([newEntry, ...entries]);
    setName("");
    setMessage("");
  };

  return (
    <section id="guestbook" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-cyan-400/20 text-cyan-300 border border-cyan-400/40">
          Live Wall
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-4">
          Sign the 2026 Guestbook
        </h2>
        <p className="text-zinc-300 mt-2">
          Leave a note for our trainees, mentors, and partners—watch it appear live on screen!
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-950 border border-white/15 p-6 rounded-3xl space-y-4 lg:sticky lg:top-24 shadow-2xl"
        >
          <div>
            <label className="block text-sm font-bold text-zinc-200 mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alhaji Musa / Engr. Tunde"
              className="w-full px-4 py-3 rounded-xl bg-black border border-white/20 text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F59B]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-zinc-200 mb-1">
              I am a...
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-[#00F59B]"
            >
              <option value="Parent / Guardian">Parent / Guardian</option>
              <option value="Sponsor / Partner">Sponsor / Partner</option>
              <option value="Fed Poly Offa Guest">Fed Poly Offa Guest</option>
              <option value="Trainee / Alumni">Trainee / Alumni</option>
              <option value="Trainer / Mentor">Trainer / Mentor</option>
              <option value="Special Guest">Special Guest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-zinc-200 mb-1">
              Message
            </label>
            <textarea
              rows="3"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="So proud of what you all built this year..."
              className="w-full px-4 py-3 rounded-xl bg-black border border-white/20 text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F59B]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#00F59B] hover:bg-[#34ffa9] text-black font-black transition shadow-[0_0_25px_rgba(0,245,155,0.35)] cursor-pointer"
          >
            Post to Big Screen 🚀
          </button>
        </form>

        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 max-h-[540px] overflow-y-auto pr-1">
          {entries.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-950/95 border border-white/15 p-5 rounded-2xl flex flex-col justify-between hover:border-[#00F59B]/40 transition"
            >
              <p className="text-zinc-100 text-base leading-relaxed">
                “{item.message}”
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-white text-sm">{item.name}</p>
                  <span className="text-xs font-bold text-[#00F59B]">{item.role}</span>
                </div>
                <span className="text-xs text-zinc-400">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}