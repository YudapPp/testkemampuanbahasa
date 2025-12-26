import { useState, useEffect, useMemo } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Loader2, RefreshCcw, Save } from "lucide-react";
import { getDataset, type Character } from "@/lib/data";
import { useCreateScore } from "@/hooks/use-scores";
import { useToast } from "@/hooks/use-toast";

type QuizState = 'playing' | 'completed';

export default function Quiz() {
  const [match, params] = useRoute("/quiz/:category");
  const category = params?.category || "hiragana";
  const dataset = useMemo(() => getDataset(category), [category]);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [quizState, setQuizState] = useState<QuizState>('playing');
  
  // Create a randomized queue of questions
  const [questionQueue, setQuestionQueue] = useState<Character[]>([]);

  const createScoreMutation = useCreateScore();
  const { toast } = useToast();

  // Initialize Quiz
  useEffect(() => {
    // Shuffle dataset
    const shuffled = [...dataset].sort(() => Math.random() - 0.5);
    setQuestionQueue(shuffled.slice(0, 10)); // 10 questions per round
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setQuizState('playing');
  }, [dataset]);

  const currentCharacter = questionQueue[currentQuestionIndex];

  // Generate options when character changes
  useEffect(() => {
    if (!currentCharacter) return;

    const correct = currentCharacter.romaji;
    // Get 3 random wrong answers
    const others = dataset
      .filter(c => c.romaji !== correct)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(c => c.romaji);
    
    setShuffledOptions([...others, correct].sort(() => Math.random() - 0.5));
    setSelectedAnswer(null);
  }, [currentCharacter, dataset]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return; // Prevent double clicks
    setSelectedAnswer(answer);

    const isCorrect = answer === currentCharacter.romaji;
    
    if (isCorrect) {
      setScore(s => s + 100 + (streak * 10)); // Base 100 + streak bonus
      setStreak(s => s + 1);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#db2777', '#06b6d4', '#8b5cf6']
      });
    } else {
      setStreak(0);
      // Shake effect logic handled by framer-motion variants below
    }

    // Next question delay
    setTimeout(() => {
      if (currentQuestionIndex < questionQueue.length - 1) {
        setCurrentQuestionIndex(i => i + 1);
      } else {
        setQuizState('completed');
        fireCompletionConfetti();
      }
    }, 1200);
  };

  const fireCompletionConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#db2777', '#06b6d4']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#db2777', '#8b5cf6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const saveScore = async () => {
    try {
      await createScoreMutation.mutateAsync({
        category,
        score,
        totalQuestions: 10
      });
      toast({
        title: "Skor Disimpan!",
        description: `Anda mendapatkan ${score} poin di kategori ${category}.`,
      });
      // Reset game
      window.location.reload();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Kesalahan",
        description: "Gagal menyimpan skor.",
      });
    }
  };

  if (!currentCharacter && quizState === 'playing') {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* HUD */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold block">Skor</span>
            <span className="text-2xl font-mono font-bold text-primary">{score}</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hidden sm:block">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold block">Beruntun</span>
            <span className="text-2xl font-mono font-bold text-secondary">x{streak}</span>
          </div>
        </div>
        
        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold block">Progress</span>
          <span className="text-2xl font-mono font-bold">{currentQuestionIndex + 1}/{questionQueue.length}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {quizState === 'playing' ? (
          <motion.div
            key={currentCharacter.char}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            {/* Character Card */}
            <div className="relative mb-12 group">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-secondary/20 rounded-[2rem] blur-2xl opacity-50" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex flex-col items-center justify-center bg-card border border-white/10 rounded-[2rem] shadow-2xl">
                <span className="text-9xl sm:text-[10rem] font-japanese font-black text-white drop-shadow-lg">
                  {currentCharacter.char}
                </span>
                {currentCharacter.meaning && (
                  <span className="absolute bottom-6 text-sm sm:text-base text-muted-foreground bg-black/20 px-3 py-1 rounded-full backdrop-blur-md">
                    {currentCharacter.meaning}
                  </span>
                )}
              </div>
            </div>

            <div className="mb-6 text-center">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Apa bunyi huruf ini?</span>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
              {shuffledOptions.map((opt) => {
                const isSelected = selectedAnswer === opt;
                const isCorrect = opt === currentCharacter.romaji;
                
                let buttonStyle = "bg-white/5 hover:bg-white/10 border-white/10";
                
                if (selectedAnswer) {
                  if (isCorrect) buttonStyle = "bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]";
                  else if (isSelected) buttonStyle = "bg-red-500/20 border-red-500 text-red-400";
                  else buttonStyle = "opacity-50 bg-white/5 border-white/10";
                }

                return (
                  <motion.button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    disabled={!!selectedAnswer}
                    whileHover={!selectedAnswer ? { scale: 1.02, y: -2 } : {}}
                    whileTap={!selectedAnswer ? { scale: 0.98 } : {}}
                    animate={
                      isSelected && !isCorrect 
                        ? { x: [0, -5, 5, -5, 5, 0] } 
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                    className={`
                      relative h-20 text-2xl font-bold rounded-2xl border-2 transition-all duration-200
                      ${buttonStyle}
                    `}
                  >
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-12"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-8 shadow-2xl shadow-primary/30">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-bold mb-2">Kuis Selesai!</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Anda berhasil dengan skor <span className="text-primary font-bold">{score}</span>
            </p>

            <div className="flex gap-4">
              <button 
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <RefreshCcw className="w-5 h-5" />
                Coba Lagi
              </button>
              
              <button
                onClick={saveScore}
                disabled={createScoreMutation.isPending}
                className="
                  flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                  bg-gradient-to-r from-primary to-primary/80
                  text-primary-foreground shadow-lg shadow-primary/25
                  hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5
                  active:translate-y-0 disabled:opacity-50
                  transition-all duration-200
                "
              >
                {createScoreMutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Save className="w-5 h-5" />
                )}
                Simpan Skor
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Icon for completed state
function Trophy(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}
