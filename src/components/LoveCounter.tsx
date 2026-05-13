import { useEffect, useState } from "react";
import { Heart, Gift, Flame, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface TimeUnits {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

export default function LoveCounter({ onUnlockSurprise }: { onUnlockSurprise: () => void }) {
  const startDate = new Date("2023-04-23T00:00:00");
  
  // Target birthday: April 23rd of the current year (2026, which is exactly 3 years from 2023)
  // Let's set it to April 23, 2026.
  const birthdayDate = new Date("2026-04-23T00:00:00");

  const [timeTogether, setTimeTogether] = useState<TimeUnits>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isBirthday: false,
  });



  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      
      // Calculate Time Together since April 23, 2023
      const diffMs = now.getTime() - startDate.getTime();
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      // Break down into Years, Months, Days
      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();

      if (days < 0) {
        months--;
        // Get days in previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      setTimeTogether({
        years: Math.max(0, years),
        months: Math.max(0, months),
        days: Math.max(0, days),
        hours,
        minutes,
        seconds,
        totalDays,
      });

      // Calculate Countdown to Birthday (April 23, 2026)
      const countdownDiffMs = birthdayDate.getTime() - now.getTime();

      if (countdownDiffMs <= 0) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isBirthday: true,
        });
      } else {
        const cDays = Math.floor(countdownDiffMs / (1000 * 60 * 60 * 24));
        const cHours = Math.floor((countdownDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const cMinutes = Math.floor((countdownDiffMs % (1000 * 60 * 60)) / (1000 * 60));
        const cSeconds = Math.floor((countdownDiffMs % (1000 * 60)) / 1000);

        setCountdown({
          days: cDays,
          hours: cHours,
          minutes: cMinutes,
          seconds: cSeconds,
          isBirthday: false,
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const triggerBirthdayExplosion = () => {
    // Canvas confetti burst
    const end = Date.now() + 3 * 1000;
    const colors = ["#ff69b4", "#ff1493", "#ffb6c1", "#ffc0cb", "#ffd700"];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const handleUnlockClick = () => {
    triggerBirthdayExplosion();
    onUnlockSurprise();
  };

  const handleBypass = () => {
    triggerBirthdayExplosion();
    onUnlockSurprise();
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Card 1: Our Love Journey Counter */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-rose-100 shadow-xl shadow-rose-100/30 flex flex-col justify-between hover:shadow-2xl hover:shadow-rose-200/40 transition-all duration-300 group">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-rose-50 rounded-2xl text-rose-500 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 fill-current animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-lg md:text-xl">Love Journey</h3>
                <p className="text-xs text-rose-500 font-medium tracking-wide uppercase">Since April 23, 2023</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Every single second spent with you is a gorgeous dream come true. Here is exactly how long we have been weaving our magical story together:
            </p>

            {/* Total Days Bubble */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl border border-rose-100/50 text-rose-600 font-bold text-sm mb-6 shadow-sm">
              <Flame className="w-4 h-4 fill-rose-500 text-rose-500 animate-bounce" />
              <span>{timeTogether.totalDays.toLocaleString()} Beautiful Days Together</span>
            </div>

            {/* Time Grid */}
            <div className="grid grid-cols-3 gap-3 md:gap-4 mb-4">
              {[
                { label: "Years", value: timeTogether.years },
                { label: "Months", value: timeTogether.months },
                { label: "Days", value: timeTogether.days },
                { label: "Hours", value: timeTogether.hours },
                { label: "Minutes", value: timeTogether.minutes },
                { label: "Seconds", value: timeTogether.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-white rounded-2xl p-3 border border-rose-50 shadow-inner flex flex-col items-center justify-center transition-all duration-300 hover:border-rose-200 hover:-translate-y-1"
                >
                  <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-rose-500 to-pink-600">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center pt-4 border-t border-rose-50">
            <span className="text-xs font-semibold text-rose-400 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Our love grows infinite, second by second
            </span>
          </div>
        </div>

        {/* Card 2: 19th Birthday Countdown */}
        <div className="bg-gradient-to-br from-rose-50/90 to-pink-50/90 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-pink-100 shadow-xl shadow-pink-100/30 flex flex-col justify-between hover:shadow-2xl hover:shadow-pink-200/40 transition-all duration-300 group relative overflow-hidden">
          {/* Decorative backlights */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-rose-300/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-pink-100 rounded-2xl text-pink-600 group-hover:scale-110 transition-transform">
                <Gift className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-lg md:text-xl">Your 19th Birthday</h3>
                <p className="text-xs text-pink-500 font-medium tracking-wide uppercase">April 23, 2026 (Double Celebration!)</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              In exactly 2 days, you are turning <strong className="text-pink-600 font-bold">19</strong>! It is also the exact day we complete <strong className="text-rose-600 font-bold">3 magical years</strong> of love. Here is the ticking countdown to your big day:
            </p>

            {countdown.isBirthday ? (
              <div className="bg-white/80 border border-pink-200 rounded-2xl p-6 text-center shadow-lg my-4 animate-pulse">
                <h4 className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 mb-2">
                  🎉 HAPPY 19TH BIRTHDAY, PRINCESS! 💖
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  The wait is finally over! Let the surprises and magical celebrations begin.
                </p>
              </div>
            ) : (
              /* Countdown Grid */
              <div className="grid grid-cols-4 gap-2 md:gap-3 mb-6">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hours", value: countdown.hours },
                  { label: "Min", value: countdown.minutes },
                  { label: "Sec", value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-white rounded-2xl p-3 border border-pink-100 shadow-md flex flex-col items-center justify-center transition-all duration-300 hover:border-pink-300 hover:scale-105"
                  >
                    <span className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-500 to-rose-600">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative z-10 pt-4 border-t border-pink-100/50 flex flex-col gap-3">
            {countdown.isBirthday ? (
              <button
                onClick={handleUnlockClick}
                className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-black text-sm rounded-2xl shadow-lg shadow-rose-400/30 transform transition-all hover:scale-105 active:scale-95 duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gift className="w-5 h-5 fill-current" />
                <span>OPEN YOUR SURPRISES NOW! 💝</span>
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleBypass}
                  className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-rose-300/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-yellow-200 fill-current animate-spin [animation-duration:4s]" />
                  <span>I Can't Wait! Unlock Surprises Early ✨</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center italic">
                  *A magical cheat code button because I know how curious and sweet you are! 😉
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
