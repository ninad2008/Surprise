import { useState } from "react";
import { Heart, Sparkles, Gift, Music, Lock } from "lucide-react";
import confetti from "canvas-confetti";

// Subcomponents
import IntroSequence from "./components/IntroSequence";
import SparkleBackground from "./components/SparkleBackground";
import MusicPlayer from "./components/MusicPlayer";
import LoveCounter from "./components/LoveCounter";
import Timeline from "./components/Timeline";
import LoveJar from "./components/LoveJar";
import RomanticQuiz from "./components/RomanticQuiz";
import ScratchCard from "./components/ScratchCard";
import StarSky from "./components/StarSky";
import LanternWall from "./components/LanternWall";
import LetterSection from "./components/LetterSection";
import Proposal from "./components/Proposal";

export default function App() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("clock");

  // Show the cinematic intro first
  if (!introCompleted) {
    return (
      <IntroSequence onComplete={() => setIntroCompleted(true)} />
    );
  }

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpening(true);
    
    // Play warm burst of hearts
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ffd700"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ffd700"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Transition to unlocked after the gorgeous paper tearing animation completes
    setTimeout(() => {
      setIsUnlocked(true);
    }, 1500);
  };

  const tabs = [
    { id: "clock", label: "Our Love Clock", icon: "⏰", color: "from-rose-400 to-pink-500" },
    { id: "timeline", label: "Our Storybook", icon: "📖", color: "from-pink-500 to-rose-600" },
    { id: "jar", label: "The Love Jar", icon: "🏺", color: "from-amber-400 to-orange-500" },
    { id: "quiz", label: "Couple Match Quiz", icon: "🏆", color: "from-violet-500 to-purple-600" },
    { id: "vouchers", label: "Scratch Vouchers", icon: "🎟️", color: "from-emerald-400 to-teal-500" },
    { id: "star", label: "Star Registry", icon: "🌌", color: "from-blue-500 to-indigo-600" },
    { id: "lantern", label: "Lantern Wishes", icon: "🏮", color: "from-amber-500 to-red-500" },
    { id: "letter", label: "A Letter For You", icon: "💌", color: "from-pink-400 to-rose-500" },
    { id: "proposal", label: "Eternal Promise", icon: "💍", color: "from-rose-500 to-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50/60 via-pink-50/40 to-amber-50/50 text-slate-800 font-sans selection:bg-rose-200 selection:text-rose-900 relative overflow-x-hidden pb-24">
      {/* Interactive floating hearts in background */}
      <SparkleBackground density={50} speedMultiplier={1} enableHearts={true} enableLanterns={true} />

      {!isUnlocked ? (
        /* ==================== SCREEN 1: THE WAX-SEALED ENVELOPE LANDING PAGE ==================== */
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950 overflow-hidden select-none">
          {/* Blurred Background Hero Backdrop */}
          <div className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 pointer-events-none filter blur-sm" style={{ backgroundImage: "url('public/images/hero.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

          {/* Interactive Canvas Sparkle Layer */}
          <SparkleBackground density={60} speedMultiplier={0.8} enableHearts={true} enableLanterns={true} />

          {/* Envelope Wrapper */}
          <div className={`max-w-md w-full relative transition-all duration-1000 ${
            isEnvelopeOpening ? "scale-90 rotate-[-8deg] opacity-0 translate-y-[-100vh]" : "scale-100"
          }`}>
            
            {/* Soft Glow Underneath */}
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-[2.5rem] opacity-35 blur-2xl animate-pulse" />

            {/* The Envelope Box */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-100/95 border-[8px] border-amber-900/35 rounded-3xl p-6 md:p-8 shadow-2xl relative flex flex-col justify-between aspect-[4/3] border-double text-center group">
              
              {/* Envelope Flap Vector Simulation */}
              <div className="absolute inset-x-0 top-0 h-1/2 border-b border-amber-800/10 rounded-b-3xl pointer-events-none bg-gradient-to-b from-amber-800/5 to-transparent" />
              
              <div className="relative z-10 pt-4">
                <span className="text-[10px] font-black tracking-widest text-amber-900/60 uppercase block mb-1">
                  Private & Confidential Letter
                </span>
                <h1 className="text-xl md:text-2xl font-serif font-black text-amber-950">
                  FOR MY PRINCESS'S EYES ONLY
                </h1>
                <p className="text-xs text-amber-800 font-semibold mt-2 px-4 italic leading-relaxed">
                  "Inside lies a digital universe of love, surprises, and happy tears built for your 19th birthday."
                </p>
              </div>

              {/* The Wax Seal Click Trigger */}
              <div className="relative z-20 flex flex-col items-center justify-center my-6">
                
                <button
                  onClick={handleOpenEnvelope}
                  className="relative w-20 h-20 bg-gradient-to-br from-rose-500 to-red-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg shadow-rose-950/50 hover:scale-110 active:scale-95 transition-transform duration-300 group/seal focus:outline-none"
                >
                  {/* Glowing seal backlights */}
                  <span className="absolute -inset-2 rounded-full bg-rose-500/30 blur-md animate-ping" />
                  <span className="absolute -inset-1 rounded-full bg-rose-400/20 blur-sm" />

                  {/* Cute seal emblem */}
                  <Heart className="w-9 h-9 fill-rose-100 text-rose-100 animate-pulse drop-shadow" />
                  
                  {/* Star sparkles */}
                  <Sparkles className="w-5 h-5 text-yellow-300 absolute -top-1 -right-1 animate-spin [animation-duration:8s]" />
                </button>

                <span className="text-[10px] font-black tracking-widest text-rose-600 mt-4 animate-bounce uppercase">
                  Break Wax Seal to Enter!
                </span>
              </div>

              {/* Sender signature info */}
              <div className="border-t border-amber-950/10 pt-4 text-[9px] font-black text-amber-800/60 uppercase tracking-widest flex justify-between items-center px-2 relative z-10">
                <span>SINCE: 23RD APRIL 2023</span>
                <span>FROM: YOUR FAVORITE PERSON ❤️</span>
              </div>

            </div>

          </div>

          {/* Floating instructions hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-slate-400 text-xs font-semibold flex items-center gap-1.5 opacity-80">
            <Lock className="w-3.5 h-3.5 text-rose-500" />
            <span>Encrypted with 100% pure romance</span>
          </div>
        </div>
      ) : (
        /* ==================== SCREEN 2: THE MAIN ANNIVERSARY DASHBOARD ==================== */
        <div className="animate-fadeIn">
          
          {/* Audio BGM Player */}
          <MusicPlayer />

          {/* Main Visual Header Banner */}
          <header className="relative w-full h-[320px] md:h-[400px] flex items-center justify-center text-center px-4 overflow-hidden shadow-md select-none border-b border-rose-100">
            {/* Breathtaking starry-lantern background image */}
            <div className="absolute inset-0 bg-cover bg-center pointer-events-none scale-100" style={{ backgroundImage: "url('public/images/hero.jpg')" }} />
            {/* Romantic overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-50 via-pink-900/10 to-slate-950/60 pointer-events-none" />

            <div className="relative z-10 max-w-3xl flex flex-col items-center">
              
              {/* Queen's Crown */}
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl flex items-center justify-center text-rose-200 mb-4 shadow-xl animate-bounce">
                <span className="text-3xl">👑</span>
              </div>

              <span className="px-4 py-1 bg-white/95 border border-rose-100 text-rose-600 text-[11px] font-black rounded-full tracking-widest uppercase flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 animate-spin [animation-duration:10s] text-yellow-500 fill-yellow-500" />
                CELEBRATING YOUR 19TH BIRTHDAY
              </span>

              <h1 className="text-3xl md:text-5xl font-black text-white mt-4 font-serif leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                Happy Birthday, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-yellow-200 font-serif">My Forever Love!</span>
              </h1>

              <p className="text-rose-100 text-xs md:text-sm font-extrabold mt-3 max-w-lg leading-relaxed drop-shadow-md">
                Three magical years ago (April 23, 2023), our paths crossed. Today, as you turn 19, my heart beats entirely for you. I built this private wonderland full of sweet memories and surprises to cherish our story. Enjoy every second of it! 🥰
              </p>

              {/* Music Play Prompt indicator */}
              <div className="mt-6 flex items-center gap-2 bg-slate-950/60 border border-slate-800 px-4 py-2 rounded-full text-[10px] text-pink-200 font-bold shadow-md">
                <Music className="w-3.5 h-3.5 text-rose-400 animate-spin [animation-duration:6s]" />
                <span>Make sure your sound is turned ON! 🔊</span>
              </div>

            </div>
          </header>

          {/* Interactive Surprise Calendar (Doors Panel) */}
          <main className="max-w-6xl mx-auto px-4 mt-12">
            
            {/* Grid Door Header */}
            <div className="text-center mb-10 select-none">
              <span className="px-3.5 py-1 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
                <Gift className="w-3.5 h-3.5 text-rose-500" />
                SURPRISE SELECTION BOX
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 mt-2">
                Unbox Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Surprise Presents</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Each sweet door below contains a uniquely crafted, highly interactive romantic surprise. Tap on a door to unlock it!
              </p>
            </div>

            {/* Door Tabs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto mb-16 select-none">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      // Little pop when changing presents
                      confetti({
                        particleCount: 8,
                        spread: 15,
                        origin: { y: 0.8 },
                        colors: ["#fda4af", "#f43f5e"],
                      });
                    }}
                    className={`relative p-3.5 rounded-2xl border-2 text-left transition-all duration-300 hover:-translate-y-1 focus:outline-none cursor-pointer flex flex-col justify-between aspect-[4/3] shadow-md group ${
                      isActive
                        ? "bg-gradient-to-br from-rose-500 to-pink-600 border-rose-300 text-white shadow-xl shadow-rose-300/30 scale-102 ring-2 ring-rose-300/50"
                        : "bg-white/95 border-rose-100 hover:border-rose-300 text-slate-700 hover:bg-rose-50/10"
                    }`}
                  >
                    {/* Glowing highlight for active */}
                    {isActive && (
                      <span className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-500 opacity-20 blur-md pointer-events-none" />
                    )}

                    {/* Present Emoji Indicator */}
                    <div className="flex items-center justify-between w-full">
                      <span className="text-2xl filter drop-shadow group-hover:scale-110 transition-transform">
                        {tab.icon}
                      </span>
                      {isActive && <Sparkles className="w-4 h-4 text-yellow-200 fill-current animate-bounce" />}
                    </div>

                    {/* Present Title */}
                    <div>
                      <span className={`text-[10px] uppercase font-bold tracking-widest block mb-0.5 ${
                        isActive ? "text-pink-100" : "text-slate-400"
                      }`}>
                        Chapter Surprise
                      </span>
                      <h4 className="font-extrabold text-xs md:text-sm leading-tight leading-none">
                        {tab.label}
                      </h4>
                    </div>

                  </button>
                );
              })}
            </div>

            {/* Active surprise display frame with border & glassmorphic base */}
            <div className="bg-white/40 border border-rose-100/30 rounded-[2.5rem] p-1 shadow-2xl relative">
              <div className="absolute inset-4 border-2 border-dashed border-rose-100/50 rounded-[2rem] pointer-events-none" />
              
              <div className="relative z-10 p-2 md:p-6">
                {activeTab === "clock" && (
                  <LoveCounter onUnlockSurprise={() => setActiveTab("timeline")} />
                )}
                {activeTab === "timeline" && <Timeline />}
                {activeTab === "jar" && <LoveJar />}
                {activeTab === "quiz" && <RomanticQuiz />}
                {activeTab === "vouchers" && <ScratchCard />}
                {activeTab === "star" && <StarSky />}
                {activeTab === "lantern" && <LanternWall />}
                {activeTab === "letter" && <LetterSection />}
                {activeTab === "proposal" && <Proposal />}
              </div>
            </div>

          </main>

          {/* Quick-Skip Helper Footer Navigation */}
          <footer className="mt-20 py-8 border-t border-rose-100 bg-white/60 text-center text-xs font-semibold text-slate-500 select-none">
            <p className="flex items-center justify-center gap-1.5 text-rose-600 font-bold mb-2">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
              Our Love Story Continues Forever
            </p>
            <p className="max-w-md mx-auto text-slate-400 px-4 leading-normal font-medium">
              Made with pure devotion, starry promises, and custom-written code for my favorite girl's 19th Birthday. April 23, 2026.
            </p>
          </footer>

        </div>
      )}
    </div>
  );
}
