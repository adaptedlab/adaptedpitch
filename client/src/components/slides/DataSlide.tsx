import { motion } from 'framer-motion';
import { Slide } from '@shared/schema';
import { useEffect, useState } from 'react';

interface DataSlideProps {
  slide: Slide;
}

interface Metric {
  value: string;
  label: string;
  color: string;
}

interface FundingDetail {
  label: string;
  value: string;
  color: string;
}

interface RevenueStream {
  type: string;
  price?: string;
  note: string;
}

interface PathToRevenue {
  years: string;
  students: string;
  revenue: string;
}

interface UnitEconomic {
  label: string;
  value: string;
  color?: string;
}

interface Milestone {
  month: string;
  goal: string;
}

interface Section {
  title: string;
  items: string[];
}

const colorMap = {
  'chart-1': 'from-chart-1 to-chart-1/60',
  'chart-2': 'from-chart-2 to-chart-2/60',
  'chart-3': 'from-chart-3 to-chart-3/60',
  'chart-4': 'from-chart-4 to-chart-4/60',
  'chart-5': 'from-chart-5 to-chart-5/60',
};

const textColorMap = {
  'chart-1': 'text-chart-1',
  'chart-2': 'text-chart-2',
  'chart-3': 'text-chart-3',
  'chart-4': 'text-chart-4',
  'chart-5': 'text-chart-5',
};

function AnimatedNumber({ value, duration = 2000 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState('0');
  
  useEffect(() => {
    const isPercentage = value.includes('%');
    const isCurrency = value.includes('$') || value.includes('B') || value.includes('M') || value.includes('K');
    const hasPlus = value.includes('+');
    const hasTilde = value.includes('~');
    
    let numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }

    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      
      if (step >= steps) {
        current = numericValue;
        clearInterval(timer);
      }

      let formatted = current.toFixed(value.includes('.') ? 1 : 0);
      
      if (isCurrency) {
        if (value.includes('B')) formatted = formatted + 'B';
        else if (value.includes('M')) formatted = formatted + 'M';
        else if (value.includes('K')) formatted = formatted + 'K';
        formatted = '$' + formatted;
      }
      
      if (isPercentage) formatted = formatted + '%';
      if (hasPlus) formatted = formatted + '+';
      if (hasTilde) formatted = '~' + formatted;
      
      setDisplayValue(formatted);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{displayValue}</span>;
}

export function DataSlide({ slide }: DataSlideProps) {
  const metrics = slide.content?.metrics as Metric[];
  const details = slide.content?.details as FundingDetail[];
  const heading = slide.content?.heading as string;
  const cta = slide.content?.cta as string;
  const subtext = slide.content?.subtext as string;
  const bottomText = slide.content?.bottomText as string;
  const sections = slide.content?.sections as Section[];
  
  // Business Model specific
  const revenueStreams = slide.content?.revenueStreams as RevenueStream[];
  const pathToRevenue = slide.content?.pathToRevenue as PathToRevenue[];
  const unitEconomics = slide.content?.unitEconomics as UnitEconomic[];
  
  // The Ask specific
  const askAmount = slide.content?.askAmount as string;
  const askLabel = slide.content?.askLabel as string;
  const milestones = slide.content?.milestones as Milestone[];

  return (
    <div className="w-full h-full flex items-center justify-center p-8 md:p-16 lg:p-24">
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-12 text-foreground">
            {slide.title}
          </h2>
        </motion.div>

        {/* The Ask - Large centered amount */}
        {askAmount && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            {heading && <p className="text-xl text-muted-foreground mb-4">{heading}</p>}
            <div className="text-7xl md:text-8xl font-bold text-primary mb-2 font-display">
              {askAmount}
            </div>
            {askLabel && <p className="text-2xl text-muted-foreground">{askLabel}</p>}
          </motion.div>
        )}

        {heading && !askAmount && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mb-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-accent">{heading}</h3>
          </motion.div>
        )}

        {/* Standard metrics grid */}
        {metrics && metrics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="text-center"
                data-testid={`metric-${index}`}
              >
                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-card-border">
                  <div className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-br ${colorMap[metric.color as keyof typeof colorMap]} bg-clip-text text-transparent font-display`}>
                    <AnimatedNumber value={metric.value} />
                  </div>
                  <div className="text-base md:text-lg text-muted-foreground font-medium">
                    {metric.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Sections (for Market Opportunity) */}
        {sections && sections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-card/20 rounded-xl p-6 border border-card-border"
              >
                <h4 className="text-xl font-bold text-primary mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}

        {/* Revenue Streams */}
        {revenueStreams && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-bold text-primary mb-6">Revenue Streams</h4>
            <div className="bg-primary/10 rounded-xl p-6 space-y-4">
              {revenueStreams.map((stream, index) => (
                <div key={index} className="pb-4 border-b border-primary/20 last:border-0 last:pb-0">
                  <h5 className="text-lg font-bold text-foreground">{stream.type}</h5>
                  {stream.price && <p className="text-2xl font-bold text-primary mt-1">{stream.price}</p>}
                  <p className="text-sm text-muted-foreground mt-1">{stream.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Path to Revenue */}
        {pathToRevenue && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-bold mb-6">Path to Revenue</h4>
            <div className="space-y-3">
              {pathToRevenue.map((path, index) => (
                <div key={index} className="flex items-center gap-4 bg-card/20 rounded-lg p-4 border border-card-border">
                  <div className="font-bold text-primary min-w-[100px]">{path.years}</div>
                  <div className="flex-1 text-muted-foreground">{path.students}</div>
                  <div className="font-bold text-primary text-xl">{path.revenue}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Unit Economics */}
        {unitEconomics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-bold mb-6">Unit Economics</h4>
            <div className="grid grid-cols-3 gap-4">
              {unitEconomics.map((econ, index) => (
                <div key={index} className="bg-card/30 rounded-xl p-6 text-center border border-card-border">
                  <p className="text-sm text-muted-foreground mb-2">{econ.label}</p>
                  <p className={`text-3xl font-bold ${econ.color ? textColorMap[econ.color as keyof typeof textColorMap] : 'text-foreground'}`}>
                    {econ.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Use of Funds / Details */}
        {details && details.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mb-12"
          >
            <h4 className="text-2xl font-bold mb-6">Use of Funds</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {details.map((detail, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 bg-primary/10 rounded-xl p-6 border border-primary/20"
                  data-testid={`detail-${index}`}
                >
                  <div className="text-lg text-foreground font-medium">
                    {detail.label}
                  </div>
                  <div className={`text-3xl font-bold ${textColorMap[detail.color as keyof typeof textColorMap]}`}>
                    {detail.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Milestones */}
        {milestones && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-bold mb-6">Key Milestones</h4>
            <div className="space-y-3">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-4 bg-card/20 rounded-lg p-4 border border-card-border">
                  <div className="font-bold text-primary min-w-[100px]">{milestone.month}</div>
                  <div className="text-muted-foreground">{milestone.goal}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom text / Vision */}
        {bottomText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8"
          >
            <div className="bg-primary/10 border-2 border-primary rounded-xl p-6 text-center">
              <p className="text-xl font-semibold text-primary">{bottomText}</p>
            </div>
          </motion.div>
        )}

        {/* CTA section */}
        {cta && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="text-center mt-12"
          >
            <div className="bg-primary/10 border-2 border-primary rounded-2xl p-8 mb-4">
              <p className="text-2xl font-bold text-primary mb-3">{cta}</p>
              {subtext && <p className="text-lg text-muted-foreground">{subtext}</p>}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
