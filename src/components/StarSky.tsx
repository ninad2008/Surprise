import { useState } from "react";
import { Star, Sparkles, Award, Globe, Compass, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

export default function StarSky() {
  const [isStarClicked, setIsStarClicked] = useState(false);
  const [starNameInput, setStarNameInput] = useState("");
  const [customStarName, setCustomStarName] = useState("My Brightest Star");
  const [isCertificateGenerated, setIsCertificateGenerated] = useState(false);

  const handleStarClick = () => {
    setIsStarClicked(true);
    // Celestial sound explosion visual
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.5 },
      colors: ["#ffd700", "#fff", "#f472b6", "#c084fc"],
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!starNameInput.trim()) return;

    setCustomStarName(starNameInput);
    setIsCertificateGenerated(true);

    // Cosmic celebration sparkles
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ffd700", "#ff007f"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ffd700", "#ff007f"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <Star className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-spin [animation-duration:10s]" />
        Celestial Dedication
      </span>
      <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
        Naming a Star <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">In Your Honor</span>
      </h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto mb-10">
        On your 19th Birthday, I wanted to give you a gift that lasts as long as time itself. Enter your name below to register a real celestial star in the Galaxy of Eternal Love!
      </p>

      {/* Galaxy Map Box */}
      <div className="max-w-2xl mx-auto bg-slate-950 rounded-3xl border-4 border-slate-800 p-6 md:p-8 relative overflow-hidden shadow-2xl shadow-indigo-950/40 select-none">
        
        {/* Constellation line vectors background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="10%" y1="20%" x2="40%" y2="50%" stroke="#fff" strokeWidth="1" strokeDasharray="3" />
            <line x1="40%" y1="50%" x2="80%" y2="30%" stroke="#fff" strokeWidth="1" strokeDasharray="3" />
            <line x1="40%" y1="50%" x2="50%" y2="85%" stroke="#fff" strokeWidth="1" strokeDasharray="3" />
            <line x1="50%" y1="85%" x2="20%" y2="75%" stroke="#fff" strokeWidth="1" strokeDasharray="3" />
            <line x1="80%" y1="30%" x2="90%" y2="70%" stroke="#fff" strokeWidth="1" strokeDasharray="3" />
          </svg>
        </div>

        {/* Twinkling star particles background */}
        <div className="absolute top-10 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping [animation-duration:3s]" />
        <div className="absolute top-40 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse [animation-duration:1.5s]" />
        <div className="absolute bottom-20 left-10 w-1 h-1 bg-white rounded-full animate-pulse [animation-duration:2.5s]" />
        <div className="absolute bottom-10 right-20 w-1.5 h-1.5 bg-white rounded-full animate-ping [animation-duration:4s]" />

        {!isStarClicked ? (
          /* Cosmic Stage 1: Tap to Find Star */
          <div className="relative z-10 py-12 flex flex-col items-center">
            
            {/* The Giant Glowing Star */}
            <button
              onClick={handleStarClick}
              className="relative w-28 h-28 flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-110 active:scale-90 group focus:outline-none"
            >
              {/* Pulsing light spheres */}
              <span className="absolute inset-0 rounded-full bg-yellow-400/20 blur-xl animate-ping [animation-duration:2.5s]" />
              <span className="absolute inset-4 rounded-full bg-yellow-300/30 blur-lg animate-pulse" />
              
              <Star className="w-16 h-16 text-yellow-300 fill-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.8)] group-hover:rotate-12 transition-transform duration-300" />
              <Sparkles className="w-6 h-6 text-white absolute -top-1 -right-1 animate-bounce" />
            </button>

            <h4 className="text-white font-extrabold text-lg mt-6 mb-2">
              Deep Space Coordinate: RA 19h 23m 23s
            </h4>
            
            <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed font-semibold">
              There is an unregistered, highly luminous golden star sitting exactly in the center of the Constellation of Love. Tap it to locate it!
            </p>

          </div>
        ) : !isCertificateGenerated ? (
          /* Cosmic Stage 2: Name input form */
          <div className="relative z-10 py-6 text-left max-w-md mx-auto animate-scaleUp">
            <div className="flex items-center gap-2 text-yellow-300 mb-4 justify-center">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-extrabold text-sm uppercase tracking-widest">Star Located Successfully!</span>
            </div>

            <h4 className="text-white text-xl font-extrabold text-center mb-6 leading-tight">
              What shall we name your 19th Birthday star?
            </h4>

            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                  Owner's Name (Your Sweet Name)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. My Princess Shruti, My Love..."
                  value={starNameInput}
                  onChange={(e) => setStarNameInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all font-bold placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-yellow-500/20 hover:scale-103 active:scale-97 transition-all cursor-pointer"
              >
                Register Star & Generate Certificate 📜
              </button>
            </form>
          </div>
        ) : (
          /* Cosmic Stage 3: Official Certificate Generation */
          <div className="relative z-10 animate-scaleUp">
            
            {/* Elegant Certificate Card */}
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 border-[6px] border-amber-500/40 rounded-2xl p-6 md:p-8 text-slate-100 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
              
              {/* Royal Seal Watermark Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] text-yellow-400 pointer-events-none">
                <Star className="w-80 h-80 stroke-[1]" />
              </div>

              <div className="border border-amber-500/20 rounded-xl p-5 md:p-6 relative z-10">
                
                {/* Certificate Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-1.5 text-yellow-400">
                    <Compass className="w-5 h-5 animate-spin [animation-duration:20s]" />
                    <span className="text-[10px] font-black uppercase tracking-widest font-mono">Registry No: SL-2023-19</span>
                  </div>
                  <Globe className="w-5 h-5 text-indigo-400" />
                </div>

                <span className="text-[10px] font-bold text-amber-400 tracking-widest uppercase block mb-1">
                  Official Space Dedication
                </span>
                
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2 tracking-wide">
                  CERTIFICATE OF STAR REGISTRY
                </h3>
                
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto mb-6 leading-relaxed uppercase font-semibold">
                  Recognizing a magnificent star in the deep celestial sky dedicated to a beautiful soul.
                </p>

                {/* Star Owner Name Bubble */}
                <div className="my-6 py-4 bg-white/[0.04] border-y border-amber-500/20 text-center relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-950 px-3 text-[9px] font-bold text-amber-400 tracking-widest uppercase">
                    This Star Shall Forever Be Known As
                  </div>
                  <span className="text-xl md:text-2xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-300 block drop-shadow-sm mt-1">
                    🌟 {customStarName} 🌟
                  </span>
                </div>

                {/* Coordinates grid */}
                <div className="grid grid-cols-2 gap-4 text-left border-b border-white/10 pb-5 mb-5 text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase block">Right Ascension</span>
                    <span className="text-slate-300 font-bold font-mono">19h 23m 23s</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase block">Declination</span>
                    <span className="text-slate-300 font-bold font-mono">+19° 04' 23"</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase block">Constellation</span>
                    <span className="text-slate-300 font-bold font-serif">Eternal Love Constellation</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase block">Registration Date</span>
                    <span className="text-slate-300 font-bold font-mono">April 23, 2026</span>
                  </div>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-center text-left text-[9px] text-slate-400">
                  <div>
                    <span className="text-slate-500 block uppercase font-bold mb-1">DEDICATED BY</span>
                    <span className="font-serif font-black text-amber-300 text-xs">Your Favorite Person ❤️</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block uppercase font-bold mb-1">REGISTRY VERIFIED</span>
                    <span className="font-mono text-emerald-400 font-extrabold flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> SECURE MATCH
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Print and Share helper */}
            <div className="mt-8 flex justify-center gap-3">
              <button
                onClick={() => {
                  setIsStarClicked(false);
                  setIsCertificateGenerated(false);
                  setStarNameInput("");
                }}
                className="px-6 py-2.5 border border-slate-700 hover:border-slate-500 rounded-xl text-slate-400 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Register Another Star
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
