import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const letterLines = [
  'My Dearest,',
  '',
  'As I write this, my hands tremble — not from fear,',
  'but from the overwhelming love I carry for you.',
  '',
  'You walked into my life like a gentle breeze',
  'on the warmest day of spring.',
  'You didn\'t announce yourself.',
  'You didn\'t knock.',
  'You simply appeared — and everything changed.',
  '',
  'Before you, I didn\'t know what it meant',
  'to look at someone and feel at home.',
  'I didn\'t know that a single smile',
  'could make the entire world disappear.',
  'I didn\'t know that love could be',
  'this quiet, this deep, this infinite.',
  '',
  'You taught me that love isn\'t about grand gestures.',
  'It\'s about the 3 AM calls where we say nothing,',
  'yet everything is understood.',
  'It\'s about the way you squeeze my hand',
  'when you\'re nervous.',
  'It\'s about the way you remember',
  'things I said months ago.',
  '',
  'Every ordinary moment with you',
  'becomes a memory I want to keep forever.',
  'A simple chai becomes sacred.',
  'A random walk becomes an adventure.',
  'A silent room becomes a symphony',
  'when you\'re breathing beside me.',
  '',
  'I am grateful — profoundly, endlessly grateful',
  'for these years with you.',
  'For every laugh we\'ve shared.',
  'For every tear you\'ve wiped away.',
  'For every fight that made us stronger.',
  'For every kiss that made us forget the world.',
  '',
  'I want you to know:',
  'I will stay beside you through every phase of life.',
  'When the world is kind, I\'ll celebrate with you.',
  'When the world is cruel, I\'ll be your shield.',
  'When you\'re lost, I\'ll be your compass.',
  'When you\'re tired, I\'ll be your rest.',
  '',
  'I am so incredibly proud of you.',
  'Of who you are.',
  'Of who you\'re becoming.',
  'Of the way you love, the way you fight,',
  'the way you never give up.',
  '',
  'I love you without needing perfect conditions.',
  'I love you in your messiest moments.',
  'I love you in your silence and your storms.',
  'I love you at 2 PM and 2 AM.',
  'I love you in ways that words will never capture.',
  '',
  'You are not just my girlfriend.',
  'You are my best friend.',
  'My safe place.',
  'My greatest adventure.',
  'My forever person.',
  '',
  'Happy 19th Birthday, my love.',
  'This year, and every year after —',
  'I choose you. Always and endlessly.',
  '',
  'With all my heart, all my soul,',
  'and everything I am —',
  '',
  'Yours, forever and beyond. ❤️',
];

export default function LetterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 px-6 overflow-hidden" id="letter">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(232, 160, 191, 0.06) 0%, transparent 60%)',
        }}
      />

      <motion.div
        ref={sectionRef}
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="font-inter text-xs tracking-[0.3em] text-romantic-gold/60 uppercase mb-3">
          Chapter Four
        </p>
        <h2 className="font-playfair text-3xl md:text-5xl gradient-text italic">
          A Letter For You
        </h2>
        <p className="font-dancing text-lg text-romantic-blush/50 mt-3">
          Words from the deepest part of my heart 💌
        </p>
      </motion.div>

      <motion.div
        className="max-w-2xl mx-auto letter-paper rounded-2xl p-8 md:p-12 relative z-10"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {/* Decorative seal */}
        <div className="absolute -top-4 -right-4 text-4xl opacity-60">💌</div>

        {/* Letter content */}
        <div className="space-y-0">
          {letterLines.map((line, index) => (
            <motion.p
              key={index}
              className={`font-caveat text-lg md:text-xl leading-relaxed ${
                line === '' ? 'h-4' : 'text-white/80'
              } ${
                index === 0 ? 'text-romantic-rose text-2xl mb-2' :
                index === letterLines.length - 1 ? 'text-romantic-rose text-xl mt-4' : ''
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.5 + index * 0.06,
                duration: 0.5,
                ease: 'easeOut',
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-4 left-4 text-romantic-rose/20 text-xl">✦</div>
        <div className="absolute bottom-4 right-4 text-romantic-rose/20 text-xl">✦</div>
      </motion.div>
    </section>
  );
}
