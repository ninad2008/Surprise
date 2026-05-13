import { useState } from "react";
import { Sparkles, Gift, Heart, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

interface Coupon {
  id: number;
  title: string;
  code: string;
  description: string;
  perks: string[];
  emoji: string;
  isScratched: boolean;
  scratchPercentage: number;
  isRedeemed: boolean;
}

export default function ScratchCard() {
  const [coupons, setCoupons] = useState<Coupon[]>([
    {
      id: 1,
      title: "Infinite Warm Hugs Coupon",
      code: "HUG-E-19",
      description: "Entitles the bearer to 1 infinite warm, snuggly squeeze anytime, anywhere, lasting for as long as she desires. Works automatically during cold, rainy, or sad days.",
      perks: ["100% stress relief", "Warm cozy smell included", "Holds you tight forever"],
      emoji: "🤗",
      isScratched: false,
      scratchPercentage: 0,
      isRedeemed: false,
    },
    {
      id: 2,
      title: "Late-Night Ice Cream Date",
      code: "SWEET-CHILL-19",
      description: "Good for an immediate midnight drive/stroll to find your favorite ice cream scoop. All expenses, extra waffle cones, and double sprinkles are fully covered by your boy.",
      perks: ["Midnight cravings satisfied", "Unlimited waffle cones", "Boy pays & feeds you"],
      emoji: "🍦",
      isScratched: false,
      scratchPercentage: 0,
      isRedeemed: false,
    },
    {
      id: 3,
      title: "1-Hour Royal Back Massage",
      code: "SPA-PAMPER-19",
      description: "Valid for a full 1-hour professional-style, relaxing massage by your personal masseur (your boyfriend!). Accompanied by soothing music, soft candles, and organic lavender lotion.",
      perks: ["Melts all neck stiffness", "Soft ambient candles", "Can be claimed multiple times"],
      emoji: "💆‍♀️",
      isScratched: false,
      scratchPercentage: 0,
      isRedeemed: false,
    },
  ]);

  const [activeCouponClaimed, setActiveCouponClaimed] = useState<string | null>(null);

  // Instead of complex canvas which can be laggy or bug on safari/ios, we use an elegant "tap/rub-off grid simulation"
  // Each card has 9 cells. Scratching is simulated by clicking/dragging over cells. When all 9 are scratched, card is unlocked!
  const [scratchedCells, setScratchedCells] = useState<{ [key: string]: boolean }>({});

  const handleCellScratch = (couponId: number, cellIdx: number) => {
    const key = `${couponId}-${cellIdx}`;
    if (scratchedCells[key]) return;

    // Set cell as scratched
    const updatedCells = { ...scratchedCells, [key]: true };
    setScratchedCells(updatedCells);

    // Count scratched cells for this coupon
    const totalCellsForCoupon = Array.from({ length: 9 }).filter(
      (_, i) => updatedCells[`${couponId}-${i}`]
    ).length;

    const percentage = Math.round((totalCellsForCoupon / 9) * 100);

    // Update coupon state
    setCoupons((prev) =>
      prev.map((c) => {
        if (c.id === couponId) {
          const isFullyScratched = percentage >= 100;
          if (isFullyScratched && !c.isScratched) {
            // Trigger confetti burst when completed
            confetti({
              particleCount: 20,
              angle: 60,
              spread: 55,
              origin: { x: 0.3, y: 0.8 },
              colors: ["#ec4899", "#f43f5e", "#fb7185"],
            });
          }
          return {
            ...c,
            scratchPercentage: percentage,
            isScratched: isFullyScratched ? true : c.isScratched,
          };
        }
        return c;
      })
    );
  };

  const handleRedeem = (coupon: Coupon) => {
    if (!coupon.isScratched) return;

    setCoupons((prev) =>
      prev.map((c) => (c.id === coupon.id ? { ...c, isRedeemed: true } : c))
    );

    setActiveCouponClaimed(coupon.title);

    // Trigger lovely confetti
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#fb7185", "#f43f5e", "#ffd700"],
    });
  };

  const handleCloseClaimModal = () => {
    setActiveCouponClaimed(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <Gift className="w-3.5 h-3.5" />
        Pamper Station
      </span>
      <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
        Your 19th Birthday <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Scratch Coupons</span>
      </h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto mb-10">
        You deserve all the spoiling in the world! Scratch off the sparkly rose foil below by dragging your cursor or tapping over the cards to reveal special love coupons!
      </p>

      {/* Coupons grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {coupons.map((coupon) => {
          return (
            <div
              key={coupon.id}
              className="relative aspect-[3/4.2] w-full max-w-[280px] mx-auto bg-gradient-to-b from-amber-50 to-orange-50 border-4 border-amber-900/30 rounded-3xl p-4 shadow-xl flex flex-col justify-between overflow-hidden group hover:shadow-2xl hover:shadow-rose-100 transition-all duration-300"
            >
              {/* Card Dotted border */}
              <div className="absolute inset-2 border-2 border-dashed border-amber-900/20 rounded-2xl pointer-events-none" />

              {!coupon.isScratched ? (
                /* Top Foil Overlay Layer (Needs scratching) */
                <div className="absolute inset-0 bg-gradient-to-tr from-rose-400 via-pink-400 to-rose-500 z-20 flex flex-col items-center justify-center p-6 text-white select-none">
                  
                  {/* Holographic Glitter Background Pattern */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_20%,transparent_20%)] bg-[length:10px_10px]" />
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,rgba(255,255,255,0.4)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.4)_50%,rgba(255,255,255,0.4)_75%,transparent_75%,transparent)] bg-[length:40px_40px] animate-pulse" />

                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-3 border border-white/30 animate-bounce">
                    <Sparkles className="w-6 h-6 text-yellow-200 fill-yellow-200" />
                  </div>

                  <h4 className="font-extrabold text-sm uppercase tracking-widest text-pink-50 mb-1">
                    Romantic Surprise
                  </h4>
                  <span className="font-black text-2xl tracking-wider text-white drop-shadow">
                    SCRATCH ME!
                  </span>

                  {/* Progress indicator */}
                  <div className="w-full bg-black/20 h-1.5 rounded-full mt-6 overflow-hidden max-w-[140px]">
                    <div
                      className="bg-yellow-300 h-full transition-all duration-300"
                      style={{ width: `${coupon.scratchPercentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-pink-100 font-bold mt-1.5 uppercase tracking-wider">
                    {coupon.scratchPercentage}% Uncovered
                  </span>

                  {/* Interactivity Rub Grid overlay */}
                  <div className="absolute inset-3 grid grid-cols-3 grid-rows-3 gap-0.5 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    {Array.from({ length: 9 }).map((_, cellIdx) => {
                      const isCellScratched = scratchedCells[`${coupon.id}-${cellIdx}`];
                      return (
                        <div
                          key={cellIdx}
                          onMouseEnter={() => handleCellScratch(coupon.id, cellIdx)}
                          onTouchStart={() => handleCellScratch(coupon.id, cellIdx)}
                          onTouchMove={() => handleCellScratch(coupon.id, cellIdx)}
                          className={`w-full h-full cursor-cell transition-all duration-300 ${
                            isCellScratched ? "bg-transparent opacity-0 scale-50" : "bg-black/5"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-pink-100 font-medium italic mt-4 z-40 bg-black/10 px-3 py-1 rounded-full pointer-events-none">
                    Hover/Swipe over card!
                  </p>
                </div>
              ) : null}

              {/* Revealed Card Content */}
              <div className="flex flex-col h-full justify-between pt-2 select-none">
                
                {/* Coupon Header */}
                <div className="text-center">
                  <div className="text-4xl mb-2 filter drop-shadow">{coupon.emoji}</div>
                  <h3 className="font-black text-slate-800 text-sm md:text-base leading-tight px-1">
                    {coupon.title}
                  </h3>
                  <div className="inline-block mt-1 px-3 py-0.5 bg-rose-50 border border-rose-100 rounded text-[10px] font-mono font-black text-rose-500">
                    CODE: {coupon.code}
                  </div>
                </div>

                {/* Coupon Details */}
                <div className="my-3 bg-white/70 rounded-xl p-3 border border-amber-900/10 shadow-inner">
                  <p className="text-[11px] text-slate-600 leading-relaxed font-semibold italic text-left">
                    "{coupon.description}"
                  </p>
                  
                  {/* Bullet Perks */}
                  <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex flex-col gap-1 text-left">
                    {coupon.perks.map((perk, i) => (
                      <span key={i} className="text-[10px] text-slate-500 flex items-center gap-1 font-bold">
                        <Heart className="w-2.5 h-2.5 fill-rose-500 text-rose-500 shrink-0" />
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div>
                  {coupon.isRedeemed ? (
                    <div className="w-full py-2 bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1">
                      <CheckCircle className="w-4 h-4 fill-emerald-100" />
                      <span>CLAIMED & REDEEMED!</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRedeem(coupon)}
                      className="w-full py-2.5 bg-gradient-to-r from-amber-800 to-amber-950 hover:from-amber-900 hover:to-amber-900 text-amber-50 font-black text-xs rounded-xl shadow-md transform transition-all hover:scale-103 active:scale-97 cursor-pointer"
                    >
                      CLAIM & REDEEM VOUCHER 🎟️
                    </button>
                  )}
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Claimed Modal Alert */}
      {activeCouponClaimed && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border-4 border-rose-200 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative text-center animate-scaleUp">
            
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500">
              <Gift className="w-8 h-8 stroke-[1.5] animate-bounce" />
            </div>

            <h3 className="text-xl font-black text-slate-800 mb-2">
              Coupon Successfully Redeemed! 💖
            </h3>

            <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 my-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Redeemed Voucher</span>
              <span className="text-base font-extrabold text-rose-600">
                {activeCouponClaimed}
              </span>
            </div>

            <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-6">
              Screenshot this card right now and WhatsApp it to your boy! He will fulfill his promise immediately with 100% devotion. 😉
            </p>

            <button
              onClick={handleCloseClaimModal}
              className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs rounded-xl shadow-md transition-all duration-200 cursor-pointer"
            >
              Sweet! I took a screenshot 📸
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
