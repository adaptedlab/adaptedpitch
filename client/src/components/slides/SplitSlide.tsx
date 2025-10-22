import { motion } from 'framer-motion';
import { Slide } from '@shared/schema';
import { CheckCircle2, Expand } from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface SplitSlideProps {
  slide: Slide;
}

export function SplitSlide({ slide }: SplitSlideProps) {
  const heading = slide.content?.heading as string;
  const points = slide.content?.points as string[];
  const callout = slide.content?.callout as string;
  const calloutTitle = slide.content?.calloutTitle as string;
  const cta = slide.content?.cta as string;
  const ctaUrl = slide.content?.ctaUrl as string;
  const images = slide.content?.images as string[];
  const imageCaption = slide.content?.imageCaption as string;
  const imageCaptions = slide.content?.imageCaptions as string[];

  const [enlargedImage, setEnlargedImage] = useState<{ src: string; caption: string } | null>(null);

  return (
    <div className="w-full h-full flex items-center justify-center p-8 md:p-16 lg:p-24">
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-3 text-foreground">
            {slide.title}
          </h2>
          {slide.subtitle && (
            <p className="text-lg md:text-xl text-muted-foreground">{slide.subtitle}</p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {images && images.length > 0 ? (
              <div className="space-y-6">
                {images.length === 1 ? (
                  <div 
                    className="relative rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl cursor-pointer group"
                    onClick={() => setEnlargedImage({ src: images[0], caption: imageCaption || 'Game concept art' })}
                    data-testid="slide-image-0"
                  >
                    <img 
                      src={images[0]} 
                      alt={imageCaption || 'Game concept art'}
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <Expand className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    {imageCaption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 text-center">
                        <p className="text-sm text-white font-medium">{imageCaption}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  // Multiple images grid
                  <div className="grid grid-cols-2 gap-4">
                    {images.map((img, idx) => (
                      <div 
                        key={idx} 
                        className="relative rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl cursor-pointer group hover:border-primary/40 transition-all duration-300"
                        onClick={() => setEnlargedImage({ src: img, caption: imageCaptions?.[idx] || `Concept art ${idx + 1}` })}
                        data-testid={`slide-image-${idx}`}
                      >
                        <img 
                          src={img} 
                          alt={imageCaptions?.[idx] || `Concept art ${idx + 1}`}
                          className="w-full h-auto transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                          <Expand className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        {imageCaptions?.[idx] && (
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2 text-center">
                            <p className="text-xs text-white font-medium">{imageCaptions[idx]}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Fallback gradient box
              <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-chart-3/20 backdrop-blur-sm border border-primary/20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                    style={{
                      backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%),
                                       radial-gradient(circle at 80% 80%, hsl(var(--accent)) 0%, transparent 50%),
                                       radial-gradient(circle at 40% 20%, hsl(var(--chart-3)) 0%, transparent 50%)`,
                      backgroundSize: '200% 200%',
                    }}
                  />
                </div>

                <div className="relative z-10 h-full flex items-center justify-center p-12">
                  <div className="text-center">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-primary via-accent to-chart-3 bg-clip-text text-transparent font-display">
                      {heading}
                    </h3>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {points && points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-4 group"
                data-testid={`point-${index}`}
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-chart-3 group-hover:text-primary transition-colors duration-300" />
                </div>
                <p className="text-lg md:text-xl text-foreground leading-relaxed group-hover:text-primary/90 transition-colors duration-300">
                  {point}
                </p>
              </motion.div>
            ))}

            {/* Callout box */}
            {callout && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-8 bg-primary/10 border-2 border-primary rounded-xl p-6"
              >
                {calloutTitle && (
                  <h4 className="text-xl font-bold text-primary mb-3">{calloutTitle}</h4>
                )}
                <p className="text-base text-foreground leading-relaxed">{callout}</p>
                {cta && (
                  ctaUrl ? (
                    <a 
                      href={ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-primary font-semibold mt-4 hover:text-primary/80 transition-colors duration-200 underline underline-offset-4"
                      data-testid="cta-link"
                    >
                      {cta}
                    </a>
                  ) : (
                    <p className="text-primary font-semibold mt-4">{cta}</p>
                  )
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Image Enlargement Dialog */}
      <Dialog open={!!enlargedImage} onOpenChange={(open) => !open && setEnlargedImage(null)}>
        <DialogContent className="max-w-5xl w-full p-0 bg-black/95 border-primary/30">
          <DialogTitle className="sr-only">Enlarged Image</DialogTitle>
          <DialogDescription className="sr-only">
            {enlargedImage?.caption}
          </DialogDescription>
          {enlargedImage && (
            <div className="relative">
              <img 
                src={enlargedImage.src} 
                alt={enlargedImage.caption}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center">
                <p className="text-lg text-white font-medium">{enlargedImage.caption}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
