import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, Trophy } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/20 dark:border-white/10 bg-background/60 backdrop-blur-lg transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-japanese font-bold text-white shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform">
              日
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              NihonGo
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/">
            <div className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
              ${location === '/' 
                ? 'bg-white/10 text-white shadow-inner' 
                : 'text-muted-foreground hover:text-white hover:bg-white/5'}
            `}>
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </div>
          </Link>
          
          <Link href="/leaderboard">
            <div className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
              ${location === '/leaderboard' 
                ? 'bg-white/10 text-white shadow-inner' 
                : 'text-muted-foreground hover:text-white hover:bg-white/5'}
            `}>
              <Trophy className="w-4 h-4" />
              <span>Skor</span>
            </div>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
