import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';

interface IntroSequenceProps {
  onComplete: () => void;
}

const lines = [
  "Before the world knew us…",
  "Before time changed us…",
  "There was just one girl…",
  "who unknowingly became my entire world.",
];

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState<'typing' | 'birthday' | 'button' | 'exit'>('typing');
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);

  useEffect(() => {
    if (phase !== 'typing') return;
    if (currentLine >= lines.length) {
      setTimeout(() => setPhase('birthday'), 800);
      return;
    }

    const line = lines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLine] = line.substring(0, currentChar + 1);
          return newLines;
        });
        setCurrentChar(c => c + 1);
      }, 40 + Math.random() * 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
        setDisplayedLines(prev => [...prev, '']);
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [phase, currentLine, currentChar]);

  const handleOpen = useCallback(() => {
    setPhase('exit');
    setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 500);
    }, 1000);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center px-6"
          style={{ background: '#0a0a0f' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Soft ambient glow */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(232, 160, 191, 0.1) 0%, transparent 60%)',
            }}
          />

          {/* Typing phase */}
          {phase === 'typing' && (
            <motion.div
              className="text-center max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {displayedLines.map((line, i) => (
                <motion.p
                  key={i}
                  className="font-dancing text-xl md:text-2xl lg:text-3xl text-romantic-blush/90 mb-4 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {line}
                  {i === currentLine && (
                    <span className="inline-block w-[2px] h-6 bg-romantic-rose/80 ml-1 align-middle" style={{ animation: 'typing-cursor 0.8s infinite' }} />
                  )}
                </motion.p>
              ))}
            </motion.div>
          )}

          {/* Birthday reveal */}
          {phase === 'birthday' && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <motion.p
                className="font-playfair text-3xl md:text-5xl lg:text-6xl gradient-text mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                Happy 19th Birthday
              </motion.p>
              <motion.p
                className="font-dancing text-4xl md:text-5xl lg:text-6xl text-romantic-rose"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                My Love ❤️
              </motion.p>

              {/* Sparkles around text */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-romantic-gold rounded-full"
                  style={{
                    top: `${30 + Math.random() * 40}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}

              <motion.button
                className="mt-12 px-10 py-4 rounded-full font-dancing text-xl text-white relative overflow-hidden group"
                style={{
                  background: 'linear-gradient(135deg, rgba(232, 160, 191, 0.3), rgba(201, 184, 232, 0.3))',
                  border: '1px solid rgba(232, 160, 191, 0.4)',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(232, 160, 191, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
              >
                <span className="relative z-10">Open Your Surprise ✨</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-romantic-rose/20 to-romantic-lavender/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>
          )}

          {/* Exit animation */}
          {phase === 'exit' && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(232, 160, 191, 0.3) 0%, #0a0a0f 70%)',
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
