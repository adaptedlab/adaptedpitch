import { motion } from 'framer-motion';
import { Slide } from '@shared/schema';
import { GraduationCap, Sparkles } from 'lucide-react';

interface TitleSlideProps {
  slide: Slide;
}

export function TitleSlide({ slide }: TitleSlideProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      
      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Floating Elements */}
      <motion.div
        className="absolute top-10 sm:top-20 right-4 sm:right-20 text-primary/20 hidden sm:block"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <GraduationCap className="w-16 h-16 sm:w-24 sm:h-24" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 sm:bottom-32 left-4 sm:left-20 text-accent/20 hidden sm:block"
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <Sparkles className="w-14 h-14 sm:w-20 sm:h-20" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-4 sm:mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent leading-tight">
            {slide.title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium mb-6 sm:mb-8">
            {slide.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-4 text-muted-foreground/60"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-muted-foreground/40" />
          <span className="text-sm font-medium tracking-wider uppercase">Investor Pitch Deck</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-muted-foreground/40" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-sm text-muted-foreground/50"
        >
          Press <kbd className="px-2 py-1 bg-white/5 rounded border border-white/10">→</kbd> or click Next to continue
        </motion.div>
      </div>
    </div>
  );
}
