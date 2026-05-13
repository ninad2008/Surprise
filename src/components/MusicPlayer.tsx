import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX, Sparkles } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeOscillators = useRef<any[]>([]);
  const isPlayingRef = useRef(false);
  const schedulerTimerId = useRef<number | null>(null);

  const startProceduralMusic = () => {
    if (isPlayingRef.current) return;
    
    // Create audio context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;
    isPlayingRef.current = true;
    setIsPlaying(true);

    // Create a master gain node and a beautiful stereo delay/echo effect
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.2, ctx.currentTime);

    // Filter to make it sound warm and cozy (like a music box or soft piano)
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, ctx.currentTime);

    // Delay effect for romantic ambience
    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.4, ctx.currentTime);

    const delayGain = ctx.createGain();
    delayGain.gain.setValueAtTime(0.45, ctx.currentTime);

    // Connect audio graph
    // Source -> Filter -> MasterGain -> Destination
    // Filter -> Delay -> DelayGain -> Filter (feedback) & MasterGain
    filter.connect(masterGain);
    filter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(filter); // feedback loop
    delayGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Beautiful Canon in D chords in C Major scale for softer sweeter sound:
    // Chords: C (I) - G (V) - Am (vi) - Em (iii) - F (IV) - C (I) - F (IV) - G (V)
    const chords = [
      [130.81, 196.00, 261.63, 329.63], // C3, G3, C4, E4
      [98.00, 146.83, 196.00, 246.94],  // G2, D3, G3, B3
      [110.00, 164.81, 220.00, 261.63], // A2, E3, A3, C4
      [82.41, 130.81, 164.81, 196.00],  // E2, C3, E3, G3 (Em7 style)
      [87.31, 130.81, 174.61, 220.00],  // F2, C3, F3, A3
      [130.81, 196.00, 261.63, 329.63], // C3, G3, C4, E4
      [87.31, 130.81, 174.61, 220.00],  // F2, C3, F3, A3
      [98.00, 146.83, 196.00, 246.94],  // G2, D3, G3, B3
    ];

    let chordIndex = 0;
    let step = 0;
    const tempo = 135; // bpm
    const beatDuration = 60 / tempo; // 0.444s per beat

    const playNote = (freq: number, startTime: number, duration: number, isBass = false) => {
      if (!ctx || ctx.state === "closed") return;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      // Soft wave for romantic chime feel: combination of triangle and sine
      osc.type = isBass ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      // Envelope: gentle attack, long romantic release
      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.exponentialRampToValueAtTime(isBass ? 0.35 : 0.18, startTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gainNode);
      gainNode.connect(filter);
      
      osc.start(startTime);
      osc.stop(startTime + duration);

      activeOscillators.current.push({ osc, gainNode });
    };

    // Simple scheduling loop
    const scheduleNextBeats = (nextTime: number) => {
      const notesInChord = chords[chordIndex];
      
      // We play a beautiful 6-step arpeggio pattern for each chord
      // Step 0: Bass note (the fundamental)
      // Step 1: Note 2
      // Step 2: Note 3
      // Step 3: Note 4
      // Step 4: Note 3
      // Step 5: Note 2
      const stepToNoteIndex = [0, 1, 2, 3, 2, 1];
      const noteIdx = stepToNoteIndex[step % 6];
      let freq = notesInChord[noteIdx];

      // Occasional gentle high harmony melody above the chords
      if (step % 12 === 0 && !isPlayingRef.current) return;
      
      // Let's play the note
      const isBass = step % 6 === 0;
      // Play a little higher octave for melody sometimes
      if (!isBass && Math.random() > 0.6) {
        freq = freq * 2; // transpose up an octave for sparkles
      }

      playNote(freq, nextTime, isBass ? beatDuration * 2 : beatDuration * 1.5, isBass);

      // Advance schedule
      step++;
      if (step % 6 === 0) {
        chordIndex = (chordIndex + 1) % chords.length;
      }

      const delayBetweenNotes = beatDuration;
      const nextScheduledTime = nextTime + delayBetweenNotes;

      schedulerTimerId.current = window.setTimeout(() => {
        if (isPlayingRef.current) {
          scheduleNextBeats(nextScheduledTime);
        }
      }, delayBetweenNotes * 1000);
    };

    // Start scheduling
    scheduleNextBeats(ctx.currentTime + 0.1);
  };

  const stopProceduralMusic = () => {
    isPlayingRef.current = false;
    setIsPlaying(false);

    if (schedulerTimerId.current) {
      clearTimeout(schedulerTimerId.current);
      schedulerTimerId.current = null;
    }

    activeOscillators.current.forEach(({ osc, gainNode }) => {
      try {
        osc.stop();
        osc.disconnect();
        gainNode.disconnect();
      } catch (e) {
        // ignore errors
      }
    });
    activeOscillators.current = [];

    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopProceduralMusic();
    } else {
      startProceduralMusic();
    }
  };

  // Try to start playing automatically if she interacts with something later
  useEffect(() => {
    return () => {
      stopProceduralMusic();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Interactive Music Capsule */}
      <button
        onClick={toggleMusic}
        className={`relative flex items-center gap-3 px-5 py-3 rounded-full shadow-lg border backdrop-blur-md transition-all duration-500 hover:scale-105 active:scale-95 group ${
          isPlaying
            ? "bg-rose-500/25 border-rose-300 text-rose-100 shadow-rose-300/30 animate-pulse"
            : "bg-white/80 border-rose-200 text-rose-600 shadow-rose-100/40 hover:bg-rose-50"
        }`}
      >
        {/* Pulsing Backlighting */}
        {isPlaying && (
          <span className="absolute -inset-1 rounded-full bg-rose-400/20 blur-md animate-ping" />
        )}

        {/* Music Icon with spinning effect when playing */}
        <div className={`relative ${isPlaying ? "animate-spin [animation-duration:8s]" : ""}`}>
          <Music className="w-5 h-5 group-hover:scale-110 transition-transform" />
          {isPlaying && (
            <Sparkles className="w-2.5 h-2.5 text-yellow-300 absolute -top-1 -right-1 animate-bounce" />
          )}
        </div>

        <div className="flex flex-col items-start text-xs font-semibold select-none leading-none">
          <span className="text-[10px] tracking-wider uppercase opacity-80">
            {isPlaying ? "Playing Love Song" : "Tap for Magic"}
          </span>
          <span className="font-bold text-[13px] mt-0.5">
            {isPlaying ? "Procedural Music Box" : "Play Romantic BGM"}
          </span>
        </div>

        {/* Audio Visualizer Waves */}
        <div className="flex items-end gap-0.5 h-5 w-6 pl-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={`w-0.75 bg-current rounded-full transition-all duration-300 ${
                isPlaying
                  ? "animate-visualizer"
                  : "h-1.5"
              }`}
              style={{
                height: isPlaying ? "100%" : undefined,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${0.6 + i * 0.1}s`,
              }}
            />
          ))}
        </div>

        <div className="border-l border-current/20 pl-2 ml-1">
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-rose-300 animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 text-rose-400" />
          )}
        </div>
      </button>

      {/* Styled animation helper in style tag */}
      <style>{`
        @keyframes visualizer {
          0%, 100% { height: 15%; }
          50% { height: 100%; }
        }
        .animate-visualizer {
          animation-name: visualizer;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>
    </div>
  );
}
