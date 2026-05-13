import { useEffect, useState } from "react";

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  scale: number;
  rotation: number;
  symbol: string;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const symbols = ["💖", "💝", "✨", "🌸", "❤️", "💕", "💘", "💋"];
    const colors = [
      "text-rose-400",
      "text-rose-500",
      "text-pink-400",
      "text-pink-300",
      "text-pink-500",
      "text-rose-300",
      "text-amber-300", // Sparkles
    ];

    const initialHearts = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x-axis
      y: Math.random() * 100 + 100, // start below viewport
      size: Math.random() * 20 + 12, // size between 12px and 32px
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 12, // start delay
      duration: Math.random() * 15 + 15, // float duration (15s to 30s)
      scale: Math.random() * 0.4 + 0.8,
      rotation: Math.random() * 360,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
    }));

    setHearts(initialHearts);

    // Periodically recycle hearts to keep it floating infinitely
    const interval = setInterval(() => {
      setHearts((prevHearts) =>
        prevHearts.map((heart) => {
          // If a heart is fully off the top of the screen (conceptually), re-randomize it from bottom
          return heart;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute bottom-0 animate-float ${heart.color} opacity-40 drop-shadow-sm`}
          style={{
            left: `${heart.x}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            transform: `rotate(${heart.rotation}deg) scale(${heart.scale})`,
          }}
        >
          {heart.symbol}
        </div>
      ))}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.65;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg) scale(1.1);
            opacity: 0;
          }
        }
        .animate-float {
          animation-name: floatUp;
          animation-iteration-count: infinite;
          animation-timing-function: linear;
        }
      `}</style>
    </div>
  );
}
