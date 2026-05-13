import { useState, useRef } from "react";
import { Heart, AlertCircle, Quote } from "lucide-react";
import confetti from "canvas-confetti";

export default function Proposal() {
  const [hasAgreed, setHasAgreed] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const noPhrases = [
    "No",
    "Are you sure? 🥺",
    "Really sure? 💔",
    "Think again, my princess! 🤔",
    "But I love you so much! ❤️",
    "Don't do this to me! 😭",
    "Click YES, pretty please! 😘",
    "Aha! Access Denied! 😂",
    "You are stuck with me forever! 😉",
    "There is no escape! 💕"
  ];

  const handleNoHover = () => {
    if (!containerRef.current) return;
    
    // Increment dodge count
    setNoCount((prev) => prev + 1);

    // Calculate a random position within the container limits
    const container = containerRef.current.getBoundingClientRect();
    const padding = 60;
    
    // Generate random coordinate shifts
    const newX = Math.random() * (container.width - padding * 2) - container.width / 2 + padding;
    const newY = Math.random() * (container.height - padding * 2) - container.height / 2 + padding;

    setNoButtonPosition({ x: newX, y: newY });

    // Little sprinkle of sparks on hover
    confetti({
      particleCount: 3,
      angle: Math.random() * 360,
      spread: 30,
      origin: { y: 0.7 },
      colors: ["#f43f5e", "#ec4899"],
    });
  };

  const handleYesClick = () => {
    setHasAgreed(true);

    // Massive final celebration fireworks confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = window.setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti shooting from left and right edges
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  // Size of the YES button grows based on how many times NO was dodged
  const yesButtonScale = 1 + noCount * 0.15;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
        Eternal Commitment
      </span>

      {!hasAgreed ? (
        /* Proposal Interactive Stage */
        <div
          ref={containerRef}
          className="max-w-2xl mx-auto bg-white/90 backdrop-blur-md border border-rose-100 rounded-3xl p-8 md:p-12 shadow-2xl shadow-rose-100/30 min-h-[480px] flex flex-col justify-center items-center relative overflow-hidden select-none"
        >
          {/* Decorative floating clouds/hearts */}
          <div className="absolute top-8 left-8 text-rose-200 text-3xl animate-bounce">🎈</div>
          <div className="absolute bottom-8 right-8 text-rose-200 text-3xl animate-bounce [animation-delay:1s]">🎈</div>

          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-6 border-2 border-rose-100 shadow-inner animate-pulse">
            <Heart className="w-10 h-10 fill-current" />
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-slate-800 leading-tight">
            Will You Be My Date <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">And Love Forever?</span>
          </h2>
          
          <p className="text-sm text-slate-500 mt-4 max-w-md leading-relaxed font-semibold">
            We have walked 3 magnificent years (1,000+ days) hand-in-hand. Today, on your 19th Birthday, I want to ask you formally: Will you continue to be my queen, my date, and my absolute forever?
          </p>

          {/* Interactive Button Group */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 w-full min-h-[100px] relative">
            
            {/* YES Button (Grows with each NO dodge) */}
            <button
              onClick={handleYesClick}
              className="px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-black rounded-2xl shadow-xl shadow-rose-300/50 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 cursor-pointer z-10"
              style={{
                transform: `scale(${yesButtonScale})`,
                transition: "transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
              }}
            >
              <Heart className="w-5 h-5 fill-current animate-pulse text-white" />
              <span>YES, I WILL! 💖</span>
            </button>

            {/* NO Button (Dodges cursor and shrinks) */}
            {noCount < 10 ? (
              <button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                className="px-8 py-3.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-bold rounded-xl shadow-sm transition-all absolute"
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px) scale(${Math.max(0.4, 1 - noCount * 0.1)})`,
                  transition: "transform 0.2s cubic-bezier(0.075, 0.82, 0.165, 1)",
                }}
              >
                <span>{noPhrases[Math.min(noCount, noPhrases.length - 1)]}</span>
              </button>
            ) : (
              /* If she is too stubborn to click yes, tell her cute warning */
              <div className="absolute text-[11px] font-bold text-rose-500 flex items-center gap-1.5 animate-pulse z-0 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>The 'No' button has retired due to excess love! 😉</span>
              </div>
            )}

          </div>

          {noCount > 0 && (
            <p className="text-[10px] text-slate-400 font-bold italic mt-8 animate-pulse">
              *Dodged {noCount} times. Look how the Yes button is expanding! 🤭
            </p>
          )}

        </div>
      ) : (
        /* The Grand Unlocking Love Scroll Letter */
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-rose-50/90 to-pink-50/90 backdrop-blur-md border-[6px] border-double border-rose-300 rounded-3xl p-6 md:p-12 shadow-2xl relative text-left animate-scaleUp">
          
          {/* Double background stars decoration */}
          <div className="absolute -top-6 -right-6 text-4xl animate-bounce">👑</div>
          <div className="absolute -bottom-6 -left-6 text-4xl animate-bounce [animation-delay:1.5s]">🌹</div>

          <div className="flex flex-col items-center mb-8">
            <span className="text-rose-500 text-5xl filter drop-shadow">❤️</span>
            <h2 className="text-2xl md:text-3xl font-serif font-black text-slate-800 mt-2 text-center">
              Our Eternal Promise Signed!
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full mt-2" />
          </div>

          {/* Letter Body Container */}
          <div className="bg-white/80 border border-rose-100 rounded-2xl p-5 md:p-8 shadow-inner text-slate-700 font-serif text-sm md:text-base leading-relaxed space-y-4 max-h-[440px] overflow-y-auto select-text scrollbar-thin">
            
            <div className="flex justify-start text-rose-400">
              <Quote className="w-8 h-8 rotate-180 opacity-20" />
            </div>

            <p className="font-bold text-rose-600 text-lg">My Dearest Princess,</p>
            
            <p>
              I am writing this to you on the eve of your 19th birthday, with my heart beating full of absolute love, gratitude, and dreams. Looking back at April 23, 2023, I realize how incredibly beautiful our timeline has been. We were younger, simpler, but our spirits knew immediately that we had found our homes.
            </p>

            <p>
              Thank you for standing by me through these 3 gorgeous years (which translate to exactly 1,095 days of pure blessing). Thank you for hold-hands during our <strong>1st Ganpati Darshan together</strong>, whispering silent prayers to Bappa that have carried us safely to this very day.
            </p>

            <p>
              Thank you for the sheer laughter of our <strong>1st Holi celebration after Rangpanchami</strong>, coloring our worlds with tints of pink and gold that will never wash off. Thank you for running along the shore during our <strong>1st Beach Photoshoot</strong>, letting the sunset capture the most genuine, radiant smiles I have ever witnessed in this universe.
            </p>

            <p>
              And thank you for sitting next to me in the sacred silence of the <strong>ISKCON temple</strong>, sharing a peace that only spiritual souls can experience together.
            </p>

            <p>
              You are turning 19 today, and you have grown into the most elegant, caring, intellectual, and breathtaking woman in the entire world. On this double celebration of your birthday and our relationship anniversary, I pledge to always protect your dreams, amplify your laughter, hold you tight through every storm, and admire you with every heartbeat.
            </p>

            <p className="font-bold text-rose-500">
              My love for you is not a phase; it is an infinite galaxy that continues to expand. You are, and will always be, my date, my anchor, and my forever.
            </p>

            <div className="pt-6 border-t border-rose-50 flex flex-col items-end">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">With My Whole Heart & Soul,</p>
              <p className="text-xl font-bold text-rose-600 font-serif mt-1 italic">Your Forever Person ❤️</p>
            </div>

          </div>

          {/* Sweet Closing Seal */}
          <div className="mt-8 bg-white/60 border border-rose-100 rounded-2xl p-4 flex items-center justify-center gap-3 max-w-sm mx-auto shadow-sm">
            <span className="text-2xl">💍</span>
            <div className="text-left text-xs font-semibold text-slate-600 leading-tight">
              <span>Constellation Registry Star: Named & Seal Active.</span>
              <span className="block text-[10px] text-rose-500 font-bold uppercase tracking-widest mt-0.5">Eternal Love Bond Complete 💖</span>
            </div>
          </div>

        </div>
      )}

      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(244, 63, 94, 0.05);
          border-radius: 9px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(244, 63, 94, 0.2);
          border-radius: 9px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(244, 63, 94, 0.4);
        }
      `}</style>

    </div>
  );
}
