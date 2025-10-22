import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from '@/data/slides';
import { TitleSlide } from './slides/TitleSlide';
import { ContentSlide } from './slides/ContentSlide';
import { DataSlide } from './slides/DataSlide';
import { SplitSlide } from './slides/SplitSlide';
import { TeamSlide } from './slides/TeamSlide';
import { Button } from './ui/button';

export function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slides.length;

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goToPrevious = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [goToNext, goToPrevious]);

  const slide = slides[currentSlide];

  const renderSlide = () => {
    switch (slide.type) {
      case 'title':
        return <TitleSlide slide={slide} />;
      case 'content':
        return <ContentSlide slide={slide} />;
      case 'data':
        return <DataSlide slide={slide} />;
      case 'split':
        return <SplitSlide slide={slide} />;
      case 'team':
        return <TeamSlide slide={slide} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls - Centered above progress indicator */}
      <div className="fixed bottom-20 md:bottom-24 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-4">
        <Button
          size="icon"
          variant="ghost"
          onClick={goToPrevious}
          disabled={currentSlide === 0}
          data-testid="button-previous"
          className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full w-12 h-12 md:w-14 md:h-14 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          onClick={goToNext}
          disabled={currentSlide === totalSlides - 1}
          data-testid="button-next"
          className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full w-12 h-12 md:w-14 md:h-14 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="fixed bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-50" data-testid="progress-indicator">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 md:px-6 py-2 md:py-3 rounded-full">
          <span className="text-white/90 text-xs md:text-sm font-medium">
            {currentSlide + 1} / {totalSlides}
          </span>
        </div>
      </div>

      {/* Slide Dots - Hidden on mobile, positioned above navigation buttons */}
      <div className="fixed bottom-36 md:bottom-40 left-1/2 transform -translate-x-1/2 z-40 hidden sm:flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            data-testid={`dot-${index}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary w-8'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
