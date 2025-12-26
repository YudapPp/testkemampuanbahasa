import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: "hiragana",
    title: "Hiragana",
    subtitle: "Dasar Bahasa Jepang",
    char: "あ",
    gradient: "from-pink-500 to-rose-500",
    desc: "Suku kata inti yang digunakan untuk kata-kata asli Jepang.",
    delay: 0.1
  },
  {
    id: "katakana",
    title: "Katakana",
    subtitle: "Kata Serapan",
    char: "ア",
    gradient: "from-cyan-400 to-blue-500",
    desc: "Digunakan terutama untuk kata-kata asing dan penekanan.",
    delay: 0.2
  },
  {
    id: "kanji",
    title: "Kanji",
    subtitle: "Logografis",
    char: "日",
    gradient: "from-violet-500 to-purple-600",
    desc: "Karakter Tionghoa yang diadopsi. Dasar dari makna kata.",
    delay: 0.3
  }
];

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-12">
      <div className="text-center mb-16 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 border border-primary/20 text-primary mb-4 inline-block">
            BELAJAR BAHASA JEPANG
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">
            Kuasai <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">Hurufnya</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-lg">
            Pilih sistem penulisan untuk memulai perjalanan Anda. Latih pengenalan dan ingatan Anda di dojo interaktif kami.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 w-full">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/quiz/${cat.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: cat.delay, duration: 0.4 }}
              className="relative group cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
              
              <div className="relative h-full glass-card rounded-3xl p-8 border border-white/10 overflow-hidden group-hover:border-white/20 transition-colors">
                <div className={`absolute -right-8 -top-8 w-48 h-48 bg-gradient-to-br ${cat.gradient} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity`} />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold">{cat.title}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{cat.subtitle}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-lg`}>
                      <ArrowRight className="w-6 h-6 text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="text-8xl font-japanese font-black text-white/90 mb-6 drop-shadow-2xl">
                      {cat.char}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
