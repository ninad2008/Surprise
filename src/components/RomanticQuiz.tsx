import { useState } from "react";
import { Heart, Trophy, RefreshCw, Star, Sparkles, Check, X, Award } from "lucide-react";
import confetti from "canvas-confetti";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export default function RomanticQuiz() {
  const questions: Question[] = [
    {
      id: 1,
      question: "When did our beautiful love story officially begin? 📅",
      options: [
        "April 23, 2022",
        "April 23, 2023",
        "April 25, 2023",
        "May 23, 2023",
      ],
      correctAnswerIndex: 1,
      explanation: "Yes! On April 23, 2023, we made it official. It was the best day of my life, starting our 3 years of pure magic!",
    },
    {
      id: 2,
      question: "What was incredibly unique about our very first Holi celebration together? 🎨",
      options: [
        "We wore matching black outfits",
        "We celebrated it with actual rain",
        "We celebrated on the day after the actual Rangpanchami",
        "We didn't use colors, only flowers",
      ],
      correctAnswerIndex: 2,
      explanation: "Exactly! Celebrating on the day after Rangpanchami made it our exclusive, perfect day of love and flying colors!",
    },
    {
      id: 3,
      question: "Where did we capture our first beach photo shoot together? 🌊",
      options: [
        "On a rocky mountain lake",
        "On a windy, beautiful golden beach",
        "Near a river bank at sunrise",
        "Inside a high-tech photography studio",
      ],
      correctAnswerIndex: 1,
      explanation: "Yes, the beach! The golden sunset, the salt air, your flying hair... you looked absolutely angelic!",
    },
    {
      id: 4,
      question: "To which deity did we offer our very first joint prayers for our love? 🙏",
      options: [
        "Lord Shiva (Kedarnath)",
        "Lord Krishna (Vrindavan)",
        "Lord Ganesha (1st Ganpati Darshan together)",
        "Lord Hanuman",
      ],
      correctAnswerIndex: 2,
      explanation: "Correct! We took our first Ganpati Darshan to receive Bappa's blessings, laying a divine foundation for us.",
    },
    {
      id: 5,
      question: "How much does your boyfriend love you? 💖",
      options: [
        "To the moon and back",
        "More than there are sand grains on our beach",
        "More than all stars in the universe",
        "All of the above (And infinite times more! 💖)",
      ],
      correctAnswerIndex: 3,
      explanation: "Bingo! My love for you has no borders, no endings, and no limits. You are my entire world, my princess!",
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOptionIndex(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || isAnswered) return;

    setIsAnswered(true);
    const isCorrect = selectedOptionIndex === questions[currentQuestionIndex].correctAnswerIndex;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      // Trigger a mini-confetti burst
      confetti({
        particleCount: 25,
        spread: 30,
        origin: { y: 0.8 },
        colors: ["#ec4899", "#f43f5e", "#ffd700"],
      });
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIndex(null);
    setIsAnswered(false);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
      // Grand final applause confetti
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#ec4899", "#10b981", "#3b82f6", "#f59e0b"],
      });
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 relative z-10 text-center">
      
      <span className="px-4 py-1.5 bg-rose-50 text-rose-500 text-xs font-bold rounded-full tracking-wider uppercase inline-flex items-center gap-1">
        <Trophy className="w-3.5 h-3.5" />
        Relationship Game
      </span>
      <h2 className="text-3xl md:text-4xl font-black text-slate-800 mt-3">
        How Well Do You <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Know Us?</span>
      </h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto mb-10">
        Let's test your memory on some of our sweetest, most unforgettable moments together. Get 5/5 for a special surprise!
      </p>

      {/* Quiz Card */}
      <div className="max-w-xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl border border-rose-100 shadow-xl shadow-rose-100/30 overflow-hidden">
        
        {/* Progress Bar Header */}
        <div className="w-full bg-slate-100 h-2 flex">
          <div
            className="bg-gradient-to-r from-rose-500 to-pink-500 h-full transition-all duration-500"
            style={{
              width: `${((quizCompleted ? questions.length : currentQuestionIndex) / questions.length) * 100}%`,
            }}
          />
        </div>

        {!quizCompleted ? (
          <div className="p-6 md:p-8 text-left">
            
            {/* Question Indicator */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-rose-500 uppercase tracking-widest">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                Score: {score}/{questions.length}
              </span>
            </div>

            {/* Question Text */}
            <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-6 leading-snug">
              {currentQuestion.question}
            </h3>

            {/* Options List */}
            <div className="flex flex-col gap-3.5 mb-6">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOptionIndex === idx;
                const isCorrect = currentQuestion.correctAnswerIndex === idx;
                
                // Color formatting
                let optionStyle = "border-slate-100 hover:border-rose-200 hover:bg-rose-50/20 bg-slate-50/40 text-slate-700";
                
                if (isSelected && !isAnswered) {
                  optionStyle = "border-rose-400 bg-rose-50 text-rose-600 font-semibold ring-2 ring-rose-200";
                } else if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = "border-emerald-500 bg-emerald-50/70 text-emerald-700 font-semibold ring-2 ring-emerald-200";
                  } else if (isSelected) {
                    optionStyle = "border-rose-400 bg-rose-50 text-rose-600 font-semibold ring-2 ring-rose-200 opacity-90";
                  } else {
                    optionStyle = "border-slate-100 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(idx)}
                    className={`w-full p-4 rounded-2xl border-2 text-left text-sm md:text-base font-medium transition-all duration-250 cursor-pointer flex items-center justify-between group ${optionStyle}`}
                  >
                    <span>{option}</span>
                    <span className="flex items-center justify-center">
                      {isAnswered && isCorrect && <Check className="w-5 h-5 text-emerald-500" />}
                      {isAnswered && isSelected && !isCorrect && <X className="w-5 h-5 text-rose-500" />}
                      {!isAnswered && (
                        <span className={`w-4 h-4 rounded-full border border-slate-300 group-hover:border-rose-400 transition-colors ${
                          isSelected ? "bg-rose-500 border-rose-500" : ""
                        }`} />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Answer Feedbacks / Explanation */}
            {isAnswered && (
              <div className={`p-4 rounded-2xl mb-6 border animate-scaleUp text-sm leading-relaxed ${
                selectedOptionIndex === currentQuestion.correctAnswerIndex
                  ? "bg-emerald-50/50 border-emerald-100 text-emerald-800"
                  : "bg-amber-50/50 border-amber-100 text-amber-800"
              }`}>
                <div className="flex items-center gap-2 font-bold mb-1">
                  {selectedOptionIndex === currentQuestion.correctAnswerIndex ? (
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <Star className="w-4 h-4 fill-emerald-500 text-emerald-500 animate-spin [animation-duration:5s]" />
                      You got it right! 🥰
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-amber-600">
                      <Heart className="w-4 h-4 fill-amber-500 text-amber-500 animate-bounce" />
                      Oops! Close match! 😘
                    </span>
                  )}
                </div>
                <p className="font-medium">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-end">
              {!isAnswered ? (
                <button
                  disabled={selectedOptionIndex === null}
                  onClick={handleSubmitAnswer}
                  className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                    selectedOptionIndex === null
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-rose-500 hover:bg-rose-600 text-white shadow-md shadow-rose-200 hover:scale-102 active:scale-98"
                  }`}
                >
                  Confirm Answer 💌
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl font-extrabold text-sm shadow-md shadow-rose-200 hover:scale-102 active:scale-98 transition-all cursor-pointer"
                >
                  {currentQuestionIndex === questions.length - 1 ? "Finish Quiz 🎓" : "Next Question 🔮"}
                </button>
              )}
            </div>

          </div>
        ) : (
          /* Quiz Results Dashboard */
          <div className="p-8 text-center animate-scaleUp">
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 relative shadow-xl shadow-rose-100/50">
                <Award className="w-12 h-12 stroke-[1.5]" />
                <Sparkles className="w-5 h-5 text-yellow-400 absolute -top-1.5 -right-1.5 animate-pulse" />
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-800 mb-2">
              Match Quiz Completed!
            </h3>

            {/* Score Bubble */}
            <div className="inline-block px-5 py-2.5 bg-rose-50 border border-rose-100 rounded-2xl mb-6">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest block">Your Match Score</span>
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
                {Math.round((score / questions.length) * 100)}% Perfect Match
              </span>
            </div>

            {/* Dynamic Result Feedback */}
            <p className="text-sm text-slate-600 max-w-sm mx-auto mb-8 leading-relaxed font-medium">
              {score === questions.length
                ? "Oh my goodness! You remembered every single detail! You are officially the absolute perfect partner and the queen of my heart! 👑💖"
                : score >= 3
                ? "A beautiful score! You remember all our high points. You possess my entire heart and soul! I love you so much! 😘"
                : "A cute score! No worries, my beautiful princess. The best part is that we have a whole lifetime ahead to make and memorize a billion more moments! ❤️"}
            </p>

            {/* Certificate Medal Overlay */}
            {score === questions.length && (
              <div className="bg-amber-50/70 border-2 border-dashed border-amber-300 rounded-2xl p-4 max-w-sm mx-auto mb-8 animate-pulse text-amber-800 text-xs font-semibold flex items-center gap-2.5 justify-center">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>Unlocked Virtual Badge: 👑 Queen of Memory Lane</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={handleResetQuiz}
                className="px-6 py-3 border border-rose-200 hover:bg-rose-50 rounded-xl text-rose-600 font-bold text-sm transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
