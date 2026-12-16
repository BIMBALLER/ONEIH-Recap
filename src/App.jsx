import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import VideoShowcase from "./components/VideoShowcase";
import BeforeAfter from "./components/BeforeAfter";
import Spotlight from "./components/Spotlight";
import ThankYou from "./components/ThankYou";
import ProjectVote from "./components/ProjectVote";
import Guestbook from "./components/Guestbook";

export default function App() {
  const [isKiosk, setIsKiosk] = useState(false);

  useEffect(() => {
    if (!isKiosk) return;

    const interval = setInterval(() => {
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 10;

      if (reachedBottom) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollBy({ top: 2, behavior: "auto" });
      }
    }, 25);

    return () => clearInterval(interval);
  }, [isKiosk]);

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-[#00F59B] selection:text-[#050508] overflow-x-hidden">
      <Hero isKiosk={isKiosk} onToggleKiosk={() => setIsKiosk((prev) => !prev)} />
      <main>
        <Timeline />
        <VideoShowcase />
        <BeforeAfter />
        <Spotlight />
        <ThankYou />
        <ProjectVote />
        <Guestbook />
      </main>
      <footer className="border-t border-white/10 bg-zinc-950/90 py-10 px-4 sm:px-6 text-center text-xs sm:text-sm text-zinc-400">
        <p className="font-extrabold text-white tracking-wide">
          ONE Innovation Hub • Year In Review 2026
        </p>
        <p className="mt-1.5">
          Offa, Kwara State •{" "}
          <a
            href="https://oneinnovationhub.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#00F59B] font-semibold hover:underline"
          >
            oneinnovationhub.com
          </a>
        </p>
      </footer>
    </div>
  );
}