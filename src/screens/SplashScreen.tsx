import { motion } from 'motion/react';
import { Sun } from 'lucide-react';

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.main 
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      onAnimationComplete={() => setTimeout(onComplete, 2000)}
      className="relative flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-b from-[#0F172A] via-[#2E1065] to-[#000000] overflow-hidden"
    >
      {/* Twinkling Stars */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full w-[2px] h-[2px] animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              '--duration': `${2 + Math.random() * 4}s`,
              '--delay': `${Math.random() * 2}s`
            } as any}
          />
        ))}
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="mb-8 p-6 rounded-full bg-surface-variant/20 backdrop-blur-2xl border border-outline-variant/10 shadow-[0_0_64px_rgba(238,194,0,0.08)]">
          <Sun className="w-12 h-12 text-primary" strokeWidth={1} />
        </div>
        <h1 className="font-headline italic text-[40px] leading-none text-on-surface tracking-tight mb-2">
          Skyline
        </h1>
        <p className="font-body text-base text-on-surface-variant/80 tracking-wide font-light mb-12">
          Preparing your day...
        </p>
        <div className="flex items-center space-x-3">
          {[0, 0.2, 0.4].map((delay, i) => (
            <motion.div 
              key={i}
              animate={{ y: [0, -4, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay }}
              className="w-2.5 h-2.5 rounded-full bg-primary"
            />
          ))}
        </div>
      </motion.div>
    </motion.main>
  );
};
