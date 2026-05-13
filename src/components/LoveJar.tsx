import { useState } from "react";
import { Heart, Sparkles, BookOpen } from "lucide-react";
import confetti from "canvas-confetti";

export default function LoveJar() {
  const loveNotes = [
    "You are my absolute safe haven. No matter how chaotic the world gets, one hug from you makes everything vanish into pure peace.",
    "I promise to love you, cherish you, and hold your hand through every single storm, sunset, and celebration. Forever is just a start.",
    "Remember our 1st Ganpati Darshan together? In that divine moment, my only prayer to Bappa was to keep you smiling beside me for a lifetime.",
    "Your smile is my favorite visual in the entire world. Seeing you laugh is the only therapy I'll ever need to heal my worst days.",
    "I love the way you celebrate life—like our 1st Holi after Rangpanchami. You fill my ordinary days with vibrant colors of pure joy.",
    "Our 1st beach photoshoot showed me how naturally beautiful you are, inside and out. The ocean waves were beautiful, but my eyes were only on you.",
    "When we stood on the cold marble of the ISKCON temple, I realized how blessed I was. You are Radha to my Krishna, my spiritual peace.",
    "I love the tiny details about you: the sound of your laugh, how you double-tap on cute puppies, and how my hand fits perfectly into yours.",
    "Happy 19th Birthday, my queen! Today, as you step into another gorgeous year of your life, I pledge to make you feel like the luckiest girl alive.",
    "Even after 3 years together (1,000+ days!), my heart still skips a beat every time I see your name pop up on my phone screen.",
    "You aren't just my girlfriend; you are my best friend, my secret-keeper, my biggest cheerleader, and my absolute soulmate.",
    "If I had a single flower for every time you crossed my mind, I would be walking in an endless golden garden of roses forever.",
    "My favorite place in the whole universe is right next to you, listening to your voice talk about everything and nothing at all.",
    "I promise to always listen, even to your silent worries, and to make sure you never have to face a single doubt alone. I am always in your corner.",
    "You make me want to be the absolute best version of myself. Thank you for loving me with all your pure, beautiful heart.",
    "Three years ago, on April 23, 2023, my life officially found its rhythm. You are the sweet melody I never want to stop singing.",
    "I love how comfortable we are together. We can sit in complete, cozy silence and still feel like we are having the deepest conversation.",
    "On your 19th birthday, I promise to spend the rest of my days making sure you are protected, pampered, adored, and deeply respected.",
    "No matter where life takes us, or how many years go by, you will always be my precious 19-year-old princess who holds my entire heart."
  ];

  const [openedNotes, setOpenedNotes] = useState<number[]>([]);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const drawNote = () => {
    if (isShaking) return;
    
    setIsShaking(true);
    
    // Shake animation timer
    setTimeout(() => {
      setIsShaking(false);
      
      // Select a note that hasn't been read, or a random one if all are read
      let availableIndices = loveNotes
        .map((_, i) => i)
        .filter((i) => !openedNotes.includes(i));
      
      if (availableIndices.length === 0) {
        // Reset if all are read
        availableIndices = loveNotes.map((_, i) => i);
      }

      const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      
      setCurrentNoteIndex(randomIndex);
      if (!openedNotes.includes(randomIndex)) {
        setOpenedNotes((prev) => [...prev, randomIndex]);
      }

      // Sparkles confetti
      confetti({
        particleCount: 20,
        spread: 40,
        origin: { y: 0.7 },
        colors: ["#f43f5e", "#ec4899", "#f59e0b"],
      });
    }, 800);
  };

  const closeNote = () => {
    setCurrentNoteIndex(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <BookOpen className="w-3.5 h-3.5" />
        19 Birthday Secrets
      </span>
      <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
        The Jar of <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Infinite Love</span>
      </h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto mb-10">
        Inside this glass jar reside 19 handwritten secret letters—one for each year of your wonderful life. Tap the jar to pull one out!
      </p>

      {/* Love Jar Layout */}
      <div className="flex flex-col items-center justify-center">
        
        {/* The Jar Wrapper */}
        <div className="relative cursor-pointer select-none group" onClick={drawNote}>
          
          {/* Pulsing Backlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 bg-pink-300/10 rounded-full blur-2xl group-hover:bg-pink-300/25 transition-all duration-500" />
          
          {/* The Jar Body */}
          <div
            className={`w-48 h-64 border-4 border-slate-700/80 bg-white/20 backdrop-blur-md rounded-t-[5rem] rounded-b-[2rem] shadow-2xl relative flex flex-col items-center justify-center transition-all duration-300 ${
              isShaking ? "animate-shake scale-95" : "hover:scale-105 active:scale-95"
            }`}
          >
            {/* The Jar Lid */}
            <div className="absolute -top-6 w-32 h-6 bg-amber-700 border-4 border-slate-700 rounded-lg shadow-md flex items-center justify-center">
              <div className="w-24 h-1.5 bg-amber-600/40 rounded-full" />
            </div>

            {/* The Label */}
            <div className="bg-amber-50/95 border-2 border-amber-800/60 rounded-xl px-4 py-2 text-center shadow-md max-w-[80%] flex flex-col items-center select-none rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300">
              <span className="text-[10px] font-black text-amber-900 tracking-widest uppercase">My Precious</span>
              <span className="text-xs font-serif font-black text-rose-600 flex items-center gap-1 mt-0.5">
                <Heart className="w-3 h-3 fill-rose-500 text-rose-500 inline animate-pulse" />
                LOVE JAR
              </span>
            </div>

            {/* Floating Paper Hearts Inside the Jar */}
            <div className="absolute bottom-6 inset-x-6 h-28 flex flex-wrap gap-2 justify-center items-end opacity-75 overflow-hidden">
              {Array.from({ length: 14 }).map((_, idx) => {
                const colors = ["bg-rose-400", "bg-pink-400", "bg-rose-500", "bg-pink-300", "bg-amber-300"];
                const color = colors[idx % colors.length];
                // Give some random coordinates/rotations for aesthetic chaos
                const rotations = ["rotate-12", "-rotate-12", "rotate-45", "-rotate-[30deg]", "rotate-[15deg]"];
                const rot = rotations[idx % rotations.length];
                const readState = idx < openedNotes.length;

                return (
                  <span
                    key={idx}
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-sm transform ${rot} transition-all duration-500 ${color} text-white font-bold border border-white/20 ${
                      readState ? "opacity-30 translate-y-12" : "animate-bounce"
                    }`}
                    style={{
                      animationDelay: `${idx * 0.15}s`,
                      animationDuration: `${1.2 + (idx % 3) * 0.4}s`,
                    }}
                  >
                    ❤️
                  </span>
                );
              })}
            </div>

            {/* Glowing sparkle in the center */}
            <Sparkles className="w-6 h-6 text-yellow-300 absolute top-12 right-12 animate-ping" />
          </div>

          {/* Prompt Bubble */}
          <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 bg-white px-5 py-2.5 rounded-full border border-rose-100 shadow-md text-xs font-bold text-slate-700 flex items-center gap-1.5 whitespace-nowrap group-hover:bg-rose-50 transition-colors">
            <Sparkles className="w-4 h-4 text-rose-500 animate-spin [animation-duration:8s]" />
            <span>Tap Jar to Open a Letter!</span>
          </div>

        </div>

        {/* Note Counter HUD */}
        <div className="mt-20 flex items-center gap-2 bg-rose-50/50 border border-rose-100/50 px-4 py-2 rounded-2xl text-xs font-bold text-rose-600 shadow-sm select-none">
          <BookOpen className="w-4 h-4" />
          <span>You have read {openedNotes.length} of 19 Birthday Scrolls</span>
        </div>

      </div>

      {/* The Romantic Scroll Modal Overlay */}
      {currentNoteIndex !== null && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-[6px] border-amber-900/40 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative animate-scaleUp overflow-hidden">
            
            {/* Scroll background patterns */}
            <div className="absolute top-0 inset-x-0 h-4 bg-amber-800/15" />
            <div className="absolute bottom-0 inset-x-0 h-4 bg-amber-800/15" />
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-800/20 rounded-tl-xl" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-800/20 rounded-br-xl" />

            <div className="text-center pt-4 relative z-10">
              
              {/* Elegant header */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-rose-300">
                  <Heart className="w-6 h-6 fill-current animate-pulse" />
                </div>
              </div>

              <span className="text-[10px] font-black tracking-widest text-amber-800/80 uppercase">
                Birthday Note {currentNoteIndex + 1} of 19
              </span>
              
              <h3 className="text-lg md:text-xl font-black font-serif text-amber-950 mt-1 mb-4">
                My Promise to You
              </h3>

              {/* Scroll Content */}
              <div className="bg-white/70 border border-amber-800/10 rounded-2xl p-5 md:p-6 shadow-inner text-amber-950/90 font-serif font-medium text-sm md:text-base leading-relaxed italic max-h-[220px] overflow-y-auto">
                "{loveNotes[currentNoteIndex]}"
              </div>

              {/* Action Buttons */}
              <button
                onClick={closeNote}
                className="mt-6 px-6 py-2.5 bg-gradient-to-r from-amber-800 to-amber-900 text-amber-50 hover:from-amber-900 hover:to-amber-950 font-extrabold text-xs rounded-xl shadow-md border border-amber-950/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Seal Scroll Back inside Jar ✨
              </button>

            </div>
          </div>

        </div>
      )}

      {/* Scroll styles */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(-8deg) scale(0.98); }
          30% { transform: rotate(6deg); }
          45% { transform: rotate(-6deg); }
          60% { transform: rotate(4deg); }
          75% { transform: rotate(-2deg); }
        }
        .animate-shake {
          animation: shake 0.6s ease-in-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }

        @keyframes scaleUp {
          from { transform: scale(0.9) translateY(20px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-scaleUp {
          animation: scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

    </div>
  );
}
