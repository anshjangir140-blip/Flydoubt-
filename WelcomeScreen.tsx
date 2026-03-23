import { motion } from 'framer-motion';
import { Atom, BookOpen, Calculator, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onSelectSuggestion: (text: string) => void;
  examMode: 'NEET' | 'JEE';
}

export function WelcomeScreen({ onSelectSuggestion, examMode }: WelcomeScreenProps) {
  const suggestions = examMode === 'NEET' ? [
    { icon: <Atom className="w-4 h-4 text-blue-400" />, text: "Explain the mechanism of action of competitive enzyme inhibitors with an example." },
    { icon: <BookOpen className="w-4 h-4 text-emerald-400" />, text: "What is the difference between C3 and C4 pathways in photosynthesis?" },
    { icon: <Sparkles className="w-4 h-4 text-violet-400" />, text: "How do I calculate the empirical formula of a compound?" }
  ] : [
    { icon: <Calculator className="w-4 h-4 text-orange-400" />, text: "Find the limit as x approaches 0 of (sin x - x) / x³" },
    { icon: <Atom className="w-4 h-4 text-blue-400" />, text: "Explain the concept of moment of inertia for a solid cylinder." },
    { icon: <Sparkles className="w-4 h-4 text-violet-400" />, text: "What is Markovnikov's rule in organic addition reactions?" }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-start md:justify-center px-4 pt-8 md:pt-0 pb-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl w-full flex flex-col items-center text-center"
      >
        {/* Logo */}
        <div className="w-12 h-12 md:w-16 md:h-16 mb-5 rounded-2xl bg-gradient-to-tr from-primary/20 to-accent/20 border border-white/8 p-1 shadow-xl shadow-primary/10">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="Logo"
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>

        <h1 className="text-2xl md:text-4xl font-bold mb-2 tracking-tight text-white">
          Master your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {examMode}
          </span>{' '}
          prep
        </h1>
        <p className="text-sm md:text-base text-white/40 mb-8 max-w-md leading-relaxed">
          Your personal AI tutor. Ask complex doubts, get step-by-step solutions, and master core concepts.
        </p>

        {/* Suggestion cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          {suggestions.map((s, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.08 }}
              onClick={() => onSelectSuggestion(s.text)}
              className="flex flex-col items-start text-left p-4 rounded-xl bg-white/3 border border-white/7 hover:bg-white/6 hover:border-primary/25 transition-all duration-200 group"
            >
              <div className="mb-2.5 p-1.5 rounded-lg bg-white/5 border border-white/8 group-hover:bg-white/8 transition-colors">
                {s.icon}
              </div>
              <p className="text-xs text-white/55 leading-relaxed group-hover:text-white/75 transition-colors">
                "{s.text}"
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
