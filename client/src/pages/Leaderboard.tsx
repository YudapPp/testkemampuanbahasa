import { useScores } from "@/hooks/use-scores";
import { motion } from "framer-motion";
import { Loader2, Medal } from "lucide-react";

export default function Leaderboard() {
  const { data: scores, isLoading } = useScores();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  // Sort by score descending
  const sortedScores = scores?.sort((a, b) => b.score - a.score) || [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">Papan Peringkat Global</h1>
        <p className="text-muted-foreground">Para master huruf Jepang terbaik</p>
      </motion.div>

      <div className="space-y-4">
        {sortedScores.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
            <p className="text-muted-foreground">Belum ada skor. Jadilah yang pertama!</p>
          </div>
        ) : (
          sortedScores.map((score, index) => (
            <motion.div
              key={score.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="
                group relative overflow-hidden
                flex items-center justify-between p-6 rounded-2xl
                bg-card/50 backdrop-blur-md border border-white/5
                hover:bg-white/5 hover:border-white/10 hover:shadow-lg
                transition-all duration-300
              "
            >
              {/* Rank Badge */}
              <div className="flex items-center gap-6">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                  ${index === 0 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]' : 
                    index === 1 ? 'bg-slate-400/20 text-slate-300 border border-slate-400/50' :
                    index === 2 ? 'bg-amber-700/20 text-amber-600 border border-amber-700/50' :
                    'bg-white/5 text-muted-foreground'}
                `}>
                  {index + 1}
                </div>
                
                <div>
                  <p className="font-bold text-lg capitalize">{score.category}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Medal className={`w-5 h-5 ${index < 3 ? 'text-primary' : 'text-muted-foreground/30'}`} />
                <span className="text-2xl font-mono font-bold tracking-tight">
                  {score.score.toLocaleString()}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
