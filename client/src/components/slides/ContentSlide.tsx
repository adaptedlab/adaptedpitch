import { motion } from 'framer-motion';
import { Slide } from '@shared/schema';
import { LucideIcon, CheckCircle2 } from 'lucide-react';

interface ContentSlideProps {
  slide: Slide;
}

interface ContentItem {
  icon?: LucideIcon;
  title: string;
  description: string;
}

interface Step {
  number: number;
  title: string;
  description: string;
  example?: string;
  hints?: Array<{ label: string; value: string }>;
}

interface TimelinePhase {
  phase: string;
  title: string;
  items: string[];
  timeline?: string;
  image?: string;
  imageCaption?: string;
}

interface Reason {
  number: number;
  color: string;
  title: string;
  description: string;
}

const colorMap = {
  'chart-1': 'bg-chart-1',
  'chart-2': 'bg-chart-2',
  'chart-3': 'bg-chart-3',
  'chart-4': 'bg-chart-4',
  'chart-5': 'bg-chart-5',
};

export function ContentSlide({ slide }: ContentSlideProps) {
  const items = slide.content?.items as ContentItem[];
  const steps = slide.content?.steps as Step[];
  const timeline = slide.content?.timeline as TimelinePhase[];
  const reasons = slide.content?.reasons as Reason[];
  const bottomText = slide.content?.bottomText as string;
  const quote = slide.content?.quote as string;
  const quoteSubtext = slide.content?.quoteSubtext as string;
  const vision = slide.content?.vision as string;
  const roadmap = slide.content?.roadmap as string;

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

        {/* Original 3-column items layout */}
        {items && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="group"
                  data-testid={`content-item-${index}`}
                >
                  <div className="bg-card/30 backdrop-blur-sm rounded-xl p-6 lg:p-8 h-full border border-card-border hover:border-primary/30 transition-all duration-300">
                    {Icon && (
                      <div className="bg-primary/20 rounded-xl p-4 w-fit mb-4 group-hover:bg-primary/30 transition-colors duration-300">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    )}
                    
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {item.title}
                    </h3>
                    
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* How it Works - Numbered Steps */}
        {steps && steps.length > 0 && (
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="relative"
              >
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-lg text-muted-foreground mb-3">{step.description}</p>
                    {step.example && (
                      <div className="bg-muted/30 rounded-lg p-4 mb-3 border-l-4 border-primary">
                        <p className="text-muted-foreground italic">{step.example}</p>
                      </div>
                    )}
                    {step.hints && (
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        {step.hints.map((hint, hintIndex) => (
                          <div key={hintIndex} className="bg-card/40 rounded-lg p-4 border border-card-border">
                            <p className="text-sm text-primary font-medium mb-1">{hint.label}</p>
                            <p className="text-sm text-foreground">{hint.value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Timeline - Vertical phases */}
        {timeline && timeline.length > 0 && (
          <div className="space-y-8">
            {timeline.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className={`relative pl-8 border-l-4 ${index === 0 ? 'border-chart-3' : index === 1 ? 'border-chart-1' : 'border-muted'}`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${index === 0 ? 'text-chart-3' : index === 1 ? 'text-chart-1' : 'text-muted-foreground'}`}>
                  {phase.phase}
                </h3>
                <p className="text-lg text-foreground mb-3">{phase.title}</p>
                <ul className="space-y-2 mb-4">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                {phase.timeline && (
                  <p className="text-sm text-primary font-medium mt-3 mb-4">{phase.timeline}</p>
                )}
                {phase.image && (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-xl mt-4">
                    <img 
                      src={phase.image} 
                      alt={phase.imageCaption || 'Development progress'}
                      className="w-full h-auto"
                      data-testid={`timeline-image-${index}`}
                    />
                    {phase.imageCaption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm p-3 text-center">
                        <p className="text-sm text-white font-medium">{phase.imageCaption}</p>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Why We'll Win - Numbered reasons with colored badges */}
        {reasons && reasons.length > 0 && (
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="flex gap-6 items-start bg-card/20 rounded-xl p-6 border border-card-border"
                data-testid={`reason-${index}`}
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${colorMap[reason.color as keyof typeof colorMap]} text-white flex items-center justify-center font-bold text-xl`}>
                  {reason.number}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{reason.title}</h3>
                  <p className="text-base text-muted-foreground">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Quote section for final slide */}
        {quote && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <div className="bg-primary/10 border-2 border-primary rounded-2xl p-8 mb-6">
              <p className="text-3xl font-bold text-primary mb-3">{quote}</p>
              <p className="text-xl text-foreground">{quoteSubtext}</p>
            </div>
            {vision && (
              <p className="text-lg text-muted-foreground mb-2">{vision}</p>
            )}
            {roadmap && (
              <p className="text-xl font-semibold text-primary">{roadmap}</p>
            )}
          </motion.div>
        )}

        {/* Bottom text callout */}
        {bottomText && !quote && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12"
          >
            <div className="bg-primary/10 border-2 border-primary rounded-xl p-6 text-center">
              <p className="text-xl font-semibold text-primary">{bottomText}</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
