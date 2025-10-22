import { Slide } from "@shared/schema";
import { 
  BarChart3,
  BookOpen,
  Gamepad2,
  Users,
  TrendingUp,
  Target,
  Zap,
  Award,
  Lightbulb
} from "lucide-react";

// Import images
import abandonedVillageImg from "@assets/AbandonedVillage_1761150402057.jpg";
import protagonistsImg from "@assets/Protagonists_1761150402057.jpg";
import ariaImg from "@assets/ARIA_1761150402057.jpg";
import greyboxImg from "@assets/greybox_1761150402057.jpg";

export const slides: Slide[] = [
  {
    id: 1,
    type: 'title',
    title: 'AdaptEd Labs',
    subtitle: 'Personalizing Education Through Adaptive Gaming',
  },
  {
    id: 2,
    type: 'content',
    title: 'Up to 40% of Students Fail Algebra I',
    subtitle: 'Traditional platforms test understanding instead of building it:',
    content: {
      items: [
        {
          icon: BarChart3,
          title: 'Khan Academy: Low sustained engagement',
          description: 'Only 9% of students meet recommended usage levels'
        },
        {
          icon: Gamepad2,
          title: 'DreamBox: Mechanical drill-and-practice',
          description: 'Gamification without meaning doesn\'t sustain engagement'
        },
        {
          icon: Users,
          title: 'AI Tutors: Effective but students disengage',
          description: 'No narrative context for why math matters'
        }
      ],
      bottomText: 'The core issue: Students don\'t see WHY math matters'
    }
  },
  {
    id: 3,
    type: 'split',
    title: 'Our Vision: AdaptEd Platform',
    subtitle: 'Immersive 3D adaptive learning environments',
    content: {
      heading: 'Variable Valley Game Worlds',
      images: [abandonedVillageImg],
      imageCaption: 'Abandoned Village Concept',
      points: [
        'Immersive 3D game worlds',
        'AI-powered adaptive difficulty',
        'Multi-subject curriculum',
        'Real-time performance analytics'
      ]
    }
  },
  {
    id: 4,
    type: 'split',
    title: 'Proof of Concept: Variable Valley',
    subtitle: 'Our working Algebra I prototype',
    content: {
      heading: 'What We Built:',
      images: [protagonistsImg, ariaImg],
      imageCaptions: ['Protagonist Characters', 'ARIA AI Assistant'],
      points: [
        'Working narrative adventure game',
        '76 TEKS-aligned algebra problems',
        'ARIA AI teaching assistant',
        'Adaptive hint system',
        'Interactive graphing system'
      ],
      callout: 'Variable Valley proves our teaching model works. Students engage with math when it has narrative meaning. ARIA\'s progressive hints adapt to student struggles, teaching concepts instead of just testing them.',
      cta: 'Demo-ready today →',
      ctaUrl: 'https://vvconcept.netlify.app/'
    }
  },
  {
    id: 5,
    type: 'content',
    title: 'How Variable Valley Works',
    content: {
      steps: [
        {
          number: 1,
          title: 'Story Choice',
          description: 'Student navigates Mathematics Island, making narrative choices that lead to different regions',
          example: '"Investigate Variable Valley - glowing crystals hold trapped expressions"'
        },
        {
          number: 2,
          title: 'Math Puzzle Appears',
          description: 'Story context requires solving an algebra problem to progress',
          example: 'Solve for x: 3x + 7 = 22'
        },
        {
          number: 3,
          title: 'ARIA Teaches Through Progressive Hints',
          description: 'After incorrect attempts, ARIA provides conceptual guidance → procedural steps → full solution',
          hints: [
            { label: 'After 1st miss:', value: 'Conceptual hint' },
            { label: 'After 2nd miss:', value: 'Guided steps' },
            { label: 'After 3rd miss:', value: 'Worked solution' }
          ]
        }
      ],
      bottomText: 'Math isn\'t separate from the story — it IS the story'
    }
  },
  {
    id: 6,
    type: 'content',
    title: 'From POC to Platform',
    content: {
      timeline: [
        {
          phase: 'Phase 1: Text-Based POC ✓',
          title: 'Variable Valley - Algebra I narrative adventure',
          items: [
            '76 TEKS-aligned problems with ARIA teaching',
            'Prove teaching model works',
            'Demo-ready for investors'
          ]
        },
        {
          phase: 'Phase 2: Expand & Validate ($500K Seed)',
          title: 'Complete curriculum + pilot deployment',
          items: [
            '6 months: Vertical slice of full experience',
            '12 months: Complete Algebra I curriculum (150+ problems)',
            '18 months: 10-school pilots with learning outcomes',
            '24 months: Demonstrate measurable improvement → Series A ready'
          ],
          timeline: 'Timeline: 2 years → Series A readiness'
        },
        {
          phase: 'Phase 3: Build Vision (Series A)',
          title: 'Full 3D adaptive platform',
          items: [
            '3D environment development',
            'Multi-subject expansion (Geometry, Chemistry, etc.)',
            'Scale to 100+ schools nationally',
            'Advanced AI adaptive systems'
          ],
          image: greyboxImg,
          imageCaption: '3D development already underway - level design greyboxing'
        }
      ]
    }
  },
  {
    id: 7,
    type: 'data',
    title: 'Market Opportunity',
    content: {
      metrics: [
        { value: '$7-10B', label: 'U.S. K-12 Math EdTech Market', color: 'chart-1' },
        { value: '~3.5M', label: 'Students take Algebra I annually', color: 'chart-2' }
      ],
      sections: [
        {
          title: 'Starting Point: Texas',
          items: [
            'Largest state market for algebra students',
            'STAAR testing creates measurable outcomes',
            'Strong district relationships'
          ]
        },
        {
          title: 'Expansion Path',
          items: [
            'Years 1-3: Algebra I in Texas',
            'Years 4-5: Full secondary math curriculum',
            'Years 5+: Chemistry, Physics, History → Every STEM subject'
          ]
        }
      ],
      bottomText: 'Vision: Every subject where mastery requires practice + understanding'
    }
  },
  {
    id: 8,
    type: 'team',
    title: 'Team',
    content: {
      founders: [
        {
          name: 'Chris Morris',
          role: 'Founder & Tech Designer',
          details: [
            'Video Game Design Teacher - Understands educational + game design',
            '8 years game development - Can build the vision',
            '9 years Navy Intelligence Analyst - Disciplined execution'
          ],
          tagline: 'Unique blend: Educational design + game mechanics + execution discipline'
        },
        {
          name: 'Jason Weiman',
          role: 'Art & Design Director',
          description: 'Leading visual design and game systems'
        }
      ],
      coreTeam: {
        title: 'Core Team',
        description: '+ 12 developers, designers, and artists',
        count: '14 total team members'
      },
      globalTeam: {
        title: 'Global Team',
        locations: ['United States', 'Canada', 'France', 'Ukraine']
      },
      tagline: 'We\'re not teachers who learned to code. We\'re game developers who understand education.'
    }
  },
  {
    id: 9,
    type: 'data',
    title: 'Business Model',
    content: {
      revenueStreams: [
        {
          type: 'B2B School Licenses',
          price: '$8/student/year',
          note: 'Primary revenue source'
        },
        {
          type: 'B2C Direct-to-Student',
          note: 'Alternative for homeschool/tutoring'
        },
        {
          type: 'Custom Content',
          note: 'Enterprise partnerships for specialized curriculum'
        }
      ],
      pathToRevenue: [
        { years: 'Years 1-2', students: '1,000 students', revenue: 'Pilots (free)' },
        { years: 'Year 3', students: '20,000 students in Texas', revenue: '$160K' },
        { years: 'Year 4', students: '300,000 students nationally', revenue: '$2.4M' },
        { years: 'Year 5+', students: 'Multi-subject platform', revenue: '$10M+' }
      ],
      unitEconomics: [
        { label: 'CAC (School)', value: '$15' },
        { label: 'LTV (3-year retention)', value: '$24' },
        { label: 'LTV:CAC', value: '1.6:1', color: 'chart-3' }
      ]
    }
  },
  {
    id: 10,
    type: 'split',
    title: 'Competitive Landscape',
    content: {
      heading: 'What Makes Us Different',
      points: [
        'Narrative immersion (not just gamification)',
        'AI teaching (not just testing)',
        'Standards-aligned curriculum',
        'Measurable learning outcomes'
      ],
      callout: 'First platform combining narrative storytelling, AI-adaptive teaching, and rigorous curriculum. Students engage because the story matters. They learn because ARIA teaches, not tests.',
      calloutTitle: 'Our Moat'
    }
  },
  {
    id: 11,
    type: 'data',
    title: 'The Ask',
    content: {
      heading: 'We\'re raising:',
      askAmount: '$500K',
      askLabel: 'Seed Round',
      details: [
        { label: 'Product Development', value: '40%', color: 'chart-1' },
        { label: 'Pilot Programs', value: '20%', color: 'chart-2' },
        { label: 'Content Creation', value: '20%', color: 'chart-3' },
        { label: 'Operations', value: '20%', color: 'chart-4' }
      ],
      milestones: [
        { month: 'Month 6', goal: 'Vertical slice of full experience' },
        { month: 'Month 12', goal: 'Complete Algebra I curriculum (150+ problems)' },
        { month: 'Month 18', goal: '10-school pilots with outcome data' },
        { month: 'Month 24', goal: 'Demonstrate learning gains → Series A ready' }
      ],
      cta: 'This runway gets us to product-market fit with measurable outcomes',
      subtext: 'Proving learning gains unlocks Series A to build full 3D platform'
    }
  },
  {
    id: 12,
    type: 'content',
    title: 'Why We\'ll Win',
    content: {
      reasons: [
        {
          number: 1,
          color: 'chart-3',
          title: 'Working POC proves concept',
          description: 'Variable Valley demonstrates the teaching model works—students engage when math has meaning'
        },
        {
          number: 2,
          color: 'chart-4',
          title: 'Team capable of executing vision',
          description: '14-person team with game dev + educational design expertise, already shipping'
        },
        {
          number: 3,
          color: 'chart-1',
          title: 'Founder lived the problem',
          description: 'Video game design teacher who understands both domains deeply'
        },
        {
          number: 4,
          color: 'chart-5',
          title: 'First-mover advantage',
          description: 'Only platform combining narrative + AI teaching + rigorous curriculum'
        },
        {
          number: 5,
          color: 'chart-2',
          title: 'Measurable outcomes',
          description: 'STAAR testing provides clear proof of learning gains for investors and schools'
        }
      ],
      quote: '"We\'re not building a game company."',
      quoteSubtext: 'We\'re building a teaching company that uses games to unlock human potential.',
      vision: 'Starting with 2.5M students who fail algebra annually',
      roadmap: 'Algebra I → Geometry → Full Secondary Math → Every Subject'
    }
  }
];
