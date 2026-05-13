import React, { useState } from "react";
import { Send, Heart, Sparkles, Navigation } from "lucide-react";
import confetti from "canvas-confetti";

interface Lantern {
  id: number;
  wish: string;
  x: number; // percentage width
  size: number;
  duration: number; // float duration
  delay: number;
}

export default function LanternWall() {
  const [wishInput, setWishInput] = useState("");
  const [lanterns, setLanterns] = useState<Lantern[]>([
    { id: 1, wish: "Always stay together ❤️", x: 20, size: 45, duration: 25, delay: 0 },
    { id: 2, wish: "Infinite laughs & adventures 🍦", x: 75, size: 38, duration: 22, delay: 1.5 },
    { id: 3, wish: "May Ganesha bless our love story 🙏", x: 45, size: 50, duration: 28, delay: 4 },
  ]);

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishInput.trim()) return;

    const newLantern: Lantern = {
      id: Date.now(),
      wish: wishInput.trim(),
      x: Math.random() * 70 + 15, // keep within 15% to 85% range
      size: Math.random() * 15 + 35, // 35px to 50px
      duration: Math.random() * 10 + 20, // 20s to 30s
      delay: 0,
    };

    setLanterns((prev) => [newLantern, ...prev]);
    setWishInput("");

    // Gentle star sparkler confetti
    confetti({
      particleCount: 15,
      angle: 90,
      spread: 45,
      origin: { y: 0.8 },
      colors: ["#ffd700", "#f59e0b", "#fff"],
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <Sparkles className="w-3.5 h-3.5" />
        Wish Release
      </span>
      <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
        The Sky of <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Your Wishes</span>
      </h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto mb-10">
        Type down your wishes, dreams, or prayers for your 19th year. Release them into the evening sky as glowing lanterns, carrying our dreams to the stars!
      </p>

      {/* Release Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-4xl mx-auto">
        
        {/* Left Form: Write wish */}
        <div className="lg:col-span-5 bg-white/90 backdrop-blur-md border border-rose-100 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-500 mb-4">
              <Heart className="w-5 h-5 fill-current animate-pulse" />
              <span className="font-extrabold text-sm uppercase tracking-wide">Lantern Forge</span>
            </div>

            <h3 className="text-left font-black text-slate-800 text-lg mb-2">
              Write Your Birthday Hopes
            </h3>
            <p className="text-left text-slate-500 text-xs leading-relaxed font-semibold mb-6">
              Write whatever you wish for—be it our future, your studies, your goals, or a secret dream. When you hit release, it becomes a physical beacon of light!
            </p>

            <form onSubmit={handleSubmitWish} className="flex flex-col gap-4">
              <textarea
                required
                maxLength={100}
                placeholder="I wish that we..."
                value={wishInput}
                onChange={(e) => setWishInput(e.target.value)}
                className="w-full bg-slate-50 border border-rose-100 rounded-2xl p-4 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all font-semibold placeholder-slate-400 h-32 resize-none"
              />
              <span className="text-[10px] text-right text-slate-400 font-bold -mt-2">
                {100 - wishInput.length} characters remaining
              </span>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-black text-sm rounded-xl shadow-md hover:scale-103 active:scale-97 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>RELEASE GLOWING LANTERN 🏮</span>
              </button>
            </form>
          </div>

          <div className="text-center pt-6 border-t border-rose-50 mt-6">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              *Your wishes are safe in our sky forever
            </p>
          </div>
        </div>

        {/* Right Preview Panel: The Sky */}
        <div className="lg:col-span-7 bg-slate-950 border-4 border-slate-900 rounded-3xl relative h-[420px] lg:h-auto overflow-hidden shadow-2xl flex flex-col justify-end p-4">
          
          {/* Night gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-indigo-950/60 to-slate-950" />
          
          {/* Twinkling background stars */}
          <div className="absolute inset-0 opacity-40 pointer-events-none">
            <span className="absolute top-10 left-12 w-1 h-1 bg-white rounded-full animate-ping [animation-duration:4s]" />
            <span className="absolute top-24 right-20 w-1 h-1 bg-white rounded-full animate-pulse" />
            <span className="absolute bottom-40 left-1/3 w-0.5 h-0.5 bg-white rounded-full" />
            <span className="absolute top-1/2 right-10 w-1.5 h-1.5 bg-white rounded-full animate-pulse [animation-duration:3s]" />
          </div>

          {/* Glowing Horizon */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-amber-500/20 to-transparent pointer-events-none z-10" />

          {/* Interactive Floating Lanterns */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {lanterns.map((l) => (
              <div
                key={l.id}
                className="absolute animate-lantern-float group"
                style={{
                  left: `${l.x}%`,
                  bottom: `-100px`,
                  animationDuration: `${l.duration}s`,
                  animationDelay: `${l.delay}s`,
                }}
              >
                {/* Glowing Lantern Graphic */}
                <div
                  className="bg-gradient-to-b from-amber-400 to-amber-600 rounded-t-full rounded-b-[20%] shadow-lg shadow-amber-400/40 relative flex flex-col items-center justify-between border-2 border-amber-300 p-1 cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95"
                  style={{
                    width: `${l.size}px`,
                    height: `${l.size * 1.3}px`,
                  }}
                >
                  {/* Flickering Flame Spot inside */}
                  <div className="w-2.5 h-3.5 bg-amber-200 rounded-full animate-pulse absolute bottom-1 shadow-[0_0_10px_#f59e0b]" />
                  
                  {/* Tassel under lantern */}
                  <div className="absolute -bottom-4 w-0.5 h-4 bg-red-500" />
                  <div className="absolute -bottom-5 w-2 h-2 bg-red-600 rounded-full" />

                  {/* Wish Text Tooltip visible on hover */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-amber-50 text-slate-800 font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg border-2 border-amber-400 shadow-xl whitespace-nowrap opacity-100 transition-opacity pointer-events-none flex items-center gap-1">
                    <Navigation className="w-3 h-3 text-amber-500 rotate-45" />
                    <span>{l.wish}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Prompt Overlay */}
          <div className="relative z-10 bg-slate-900/85 border border-slate-800/80 p-3 rounded-2xl backdrop-blur-md flex items-center justify-center gap-2 max-w-sm mx-auto text-xs font-semibold text-slate-300">
            <span className="text-amber-400">🏮</span>
            <span>Hover over rising lanterns to read the wishes!</span>
          </div>

        </div>

      </div>

      <style>{`
        @keyframes lanternFloat {
          0% {
            transform: translateY(110%) translateX(0) scale(0.85);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          50% {
            transform: translateY(-50vh) translateX(15px) scale(0.95);
            opacity: 0.85;
          }
          75% {
            transform: translateY(-75vh) translateX(-15px) scale(0.9);
            opacity: 0.75;
          }
          100% {
            transform: translateY(-120vh) translateX(5px) scale(0.7);
            opacity: 0;
          }
        }
        .animate-lantern-float {
          animation-name: lanternFloat;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>

    </div>
  );
}
