import { useState } from "react";
import { Calendar, MapPin, Sparkles, Heart, ChevronRight, ChevronLeft } from "lucide-react";

interface Milestone {
  id: number;
  date: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  location: string;
  tag: string;
  iconColor: string;
}

export default function Timeline() {
  const milestones: Milestone[] = [
    {
      id: 1,
      date: "April 23, 2023",
      title: "The Magical Start of Us",
      subtitle: "Our Relationship Began",
      image: "public/images/hero.jpg",
      description: "On this beautiful day, our worlds collided and we decided to walk the path of life hand-in-hand. We confessed our love under the starry promise of forever. Little did we know that this was the birth of the most beautiful love story ever told.",
      location: "In our special spot",
      tag: "Day One 💖",
      iconColor: "bg-rose-500",
    },
    {
      id: 2,
      date: "August 2023",
      title: "1st Ganpati Darshan Together",
      subtitle: "Seeking Blessings of Bappa",
      image: "public/images/ganpati.jpg",
      description: "Standing side by side in front of Bappa, with our heads bowed, holding hands secretly under the sacred red thread, we asked Ganesha to remove all obstacles from our paths and bless our beautiful union. The aroma of incense, sweet modaks, and our shared prayer bound our souls with divine energy.",
      location: "Ganesh Mandap",
      tag: "Blessed Beginnings 🙏",
      iconColor: "bg-amber-500",
    },
    {
      id: 3,
      date: "March 2024",
      title: "Our 1st Holi Celebration",
      subtitle: "Colors of Love on Rangpanchami",
      image: "public/images/holi.jpg",
      description: "The main day of Holi is fun, but our real celebration on the day after Rangpanchami was pure magic! We ran, laughed, splashed colors, and painted each other's cheeks with pink, red, and golden hues. It wasn't just colors; it was our hearts merging in playfulness and joy that will never wash away.",
      location: "Our Colorful World",
      tag: "Playful Love 🎨",
      iconColor: "bg-pink-500",
    },
    {
      id: 4,
      date: "October 2024",
      title: "1st Beach Photoshoot",
      subtitle: "Capturing Smiles Against the Waves",
      image: "public/images/beach.jpg",
      description: "With your hair dancing wildly in the sea breeze, and golden sun rays painting your face, I took photos of you that I'll cherish forever. Running along the wet shore, waves tickling our feet, laughing like kids, we captured the breeze, the water, and our infinite happiness.",
      location: "Sunset Beach",
      tag: "Romantic Sunset 🌊",
      iconColor: "bg-cyan-500",
    },
    {
      id: 5,
      date: "July 2025",
      title: "1st Visit to ISKCON Temple",
      subtitle: "Finding Serenity Together",
      image: "public/images/iskcon.jpg",
      description: "Stepping onto the cool, pure white marble of ISKCON together felt like entering heaven. We sat in the corner listening to the soulful Hare Krishna chants, completely lost in devotion and peace. Praying to Radha Krishna, I thanked them for sending their most beautiful angel to be my partner.",
      location: "ISKCON Temple",
      tag: "Spiritual Peace 🌸",
      iconColor: "bg-orange-500",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextMilestone = () => {
    setActiveIndex((prev) => (prev + 1) % milestones.length);
  };

  const prevMilestone = () => {
    setActiveIndex((prev) => (prev - 1 + milestones.length) % milestones.length);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12 relative z-10">
      
      {/* Timeline Section Title */}
      <div className="text-center mb-12">
        <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 animate-spin [animation-duration:10s]" />
          Our Magical Chapters
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
          Our 3-Year <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Storybook</span>
        </h2>
        <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
          Every moment we have spent together is a gorgeous memory etched in golden ink. Click through to relive our best highlights!
        </p>
      </div>

      {/* Main Interactive Storyboard Card */}
      <div className="bg-white/90 backdrop-blur-md border border-rose-100 rounded-3xl p-4 md:p-8 shadow-2xl shadow-rose-100/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-500 relative">
        
        {/* Left Side: Stunning Photo Showcase */}
        <div className="lg:col-span-5 relative group overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-square shadow-md">
          <img
            src={milestones[activeIndex].image}
            alt={milestones[activeIndex].title}
            className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-all duration-700"
          />
          {/* Tag Overlay */}
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-rose-100">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            {milestones[activeIndex].tag}
          </span>

          {/* Bottom Gradient Fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
        </div>

        {/* Right Side: Emotional Narrative Description */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full py-2">
          <div>
            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-rose-500 mb-3">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-rose-50 rounded-lg">
                <Calendar className="w-3.5 h-3.5" />
                {milestones[activeIndex].date}
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-rose-50 rounded-lg text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                {milestones[activeIndex].location}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-1 leading-snug">
              {milestones[activeIndex].title}
            </h3>
            <p className="text-sm font-semibold text-rose-400 mb-4 tracking-wide">
              {milestones[activeIndex].subtitle}
            </p>

            {/* Divider */}
            <div className="h-0.5 w-16 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full mb-5" />

            {/* Emotion Narrative */}
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium italic">
              "{milestones[activeIndex].description}"
            </p>
          </div>

          {/* Navigation and Dots indicators */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-rose-50">
            
            {/* Slider Dots */}
            <div className="flex items-center gap-1.5">
              {milestones.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-rose-500 shadow-md shadow-rose-300"
                      : "w-2.5 bg-rose-200 hover:bg-rose-300"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevMilestone}
                className="p-2.5 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 border border-rose-100"
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextMilestone}
                className="p-2.5 bg-rose-500 text-white hover:bg-rose-600 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-rose-300/30"
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Decorative timeline graphic linking under the slider */}
      <div className="hidden md:flex justify-around items-center mt-12 bg-white/40 rounded-2xl py-4 border border-rose-100/30">
        {milestones.map((m, i) => (
          <button
            key={m.id}
            onClick={() => setActiveIndex(i)}
            className="flex flex-col items-center gap-1.5 focus:outline-none group relative px-3 py-1.5 rounded-xl transition-all duration-300"
          >
            {i < activeIndex && (
              <span className="absolute inset-0 bg-rose-50/50 rounded-xl -z-10" />
            )}
            <span
              className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                i === activeIndex
                  ? "bg-rose-500 border-rose-300 scale-125 shadow-lg shadow-rose-300"
                  : i < activeIndex
                  ? "bg-rose-300 border-rose-200"
                  : "bg-slate-200 border-slate-300 group-hover:border-rose-400"
              }`}
            />
            <span
              className={`text-[11px] font-bold tracking-tight transition-colors duration-300 ${
                i === activeIndex
                  ? "text-rose-600"
                  : "text-slate-400 group-hover:text-rose-500"
              }`}
            >
              {m.date.split(",")[0]}
            </span>
          </button>
        ))}
      </div>

    </div>
  );
}
