import { motion } from 'framer-motion';
import { Slide } from '@shared/schema';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface TeamSlideProps {
  slide: Slide;
}

interface Founder {
  name: string;
  role: string;
  details?: string[];
  tagline?: string;
  description?: string;
}

interface CoreTeam {
  title: string;
  description: string;
  count: string;
}

interface GlobalTeam {
  title: string;
  locations: string[];
}

export function TeamSlide({ slide }: TeamSlideProps) {
  const founders = slide.content?.founders as Founder[];
  const coreTeam = slide.content?.coreTeam as CoreTeam;
  const globalTeam = slide.content?.globalTeam as GlobalTeam;
  const tagline = slide.content?.tagline as string;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getAvatarColor = (index: number) => {
    const colors = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4'];
    return colors[index % colors.length];
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-8 md:p-16 lg:p-24 overflow-y-auto">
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

        {/* Founders */}
        {founders && founders.length > 0 && (
          <div className="space-y-6 mb-12">
            {founders.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group"
                data-testid={`founder-${index}`}
              >
                <div className="bg-primary/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border-2 border-primary/30">
                  <div className="flex items-start gap-6">
                    <Avatar className="w-20 h-20 border-4 border-primary/40">
                      <AvatarFallback className={`${getAvatarColor(index)} text-white text-2xl font-bold`}>
                        {getInitials(founder.name)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground font-display mb-1">
                        {founder.name}
                      </h3>
                      <p className="text-lg text-primary font-semibold mb-4">{founder.role}</p>
                      
                      {founder.details && (
                        <ul className="space-y-2 mb-4">
                          {founder.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {founder.description && (
                        <p className="text-muted-foreground mb-4">{founder.description}</p>
                      )}
                      
                      {founder.tagline && (
                        <p className="text-primary font-medium italic">{founder.tagline}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Core Team and Global Team */}
        {(coreTeam || globalTeam) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            {coreTeam && (
              <div className="bg-card/30 rounded-xl p-6 border border-card-border">
                <h4 className="text-xl font-bold text-foreground mb-3">{coreTeam.title}</h4>
                <p className="text-muted-foreground mb-2">{coreTeam.description}</p>
                <p className="text-sm text-muted-foreground">{coreTeam.count}</p>
              </div>
            )}

            {globalTeam && (
              <div className="bg-card/30 rounded-xl p-6 border border-card-border">
                <h4 className="text-xl font-bold text-foreground mb-3">{globalTeam.title}</h4>
                <ul className="space-y-1">
                  {globalTeam.locations.map((location, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-primary">•</span>
                      <span className="text-muted-foreground">{location}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}

        {/* Bottom tagline */}
        {tagline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8"
          >
            <div className="bg-chart-3/10 border-2 border-chart-3 rounded-xl p-6 text-center">
              <p className="text-xl font-semibold text-chart-3">{tagline}</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
