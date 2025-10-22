# Variable Valley Pitch Deck

A standalone interactive pitch deck presentation for AdaptEd Labs, showcasing their Variable Valley adaptive Algebra I learning game.

## Overview

This is a professional, investor-ready pitch deck built as a fullstack JavaScript application. The presentation includes 12 comprehensive slides covering the complete business case from problem statement through the $500K seed round ask.

## Recent Changes

- **2025-10-22**: Complete pitch deck implementation with accurate Variable Valley content
  - Built all 12 slide layouts matching the original pitch deck exactly
  - Slide 1: Title - AdaptEd Labs
  - Slide 2: Problem - "Up to 40% of Students Fail Algebra I" with competitor analysis
  - Slide 3: Vision - AdaptEd Platform with game world concepts
  - Slide 4: Proof of Concept - Variable Valley prototype details
  - Slide 5: How Variable Valley Works - 3-step teaching process with ARIA AI
  - Slide 6: From POC to Platform - 3-phase roadmap (POC → $500K Seed → Series A)
  - Slide 7: Market Opportunity - $7-10B market, Texas focus, expansion path
  - Slide 8: Team - Chris Morris and Jason Weiman with 14-person team
  - Slide 9: Business Model - B2B school licenses ($8/student/year), revenue projections
  - Slide 10: Competitive Landscape - Positioning against IXL, Khan Academy, Prodigy
  - Slide 11: The Ask - $500K seed round with use of funds and milestones
  - Slide 12: Why We'll Win - 5 key advantages with vision statement
  - Implemented smooth slide transitions using Framer Motion
  - Added keyboard navigation (arrow keys, space bar) and click-based controls
  - Created responsive design optimized for presentation mode
  - Configured dark mode color scheme with purple/coral accent colors

## Project Architecture

### Frontend Stack
- **React** with TypeScript for component-based UI
- **Wouter** for client-side routing
- **Framer Motion** for smooth slide transitions and animations
- **Tailwind CSS** + **Shadcn UI** for styling and components
- **Lucide React** for icons

### Slide Types
1. **Title Slide**: Hero landing with animated background
2. **Content Slides**: Multi-purpose layouts for problems, steps, timeline, reasons
3. **Data Slides**: Large metrics, revenue streams, unit economics, milestones
4. **Split Slides**: Two-column layout with visual + text content
5. **Team Slide**: Founder profiles with core team and global team details

### Key Features
- Full-screen presentation mode (100vw × 100vh slides)
- Keyboard navigation (←/→ arrow keys, Space)
- Click navigation (Previous/Next buttons)
- Progress indicator showing current slide position
- Slide dots for quick navigation
- Smooth fade + slide transitions
- Animated number counting on data slides
- Responsive design for desktop, tablet, and mobile

## File Structure

```
client/src/
├── components/
│   ├── PitchDeck.tsx          # Main presentation container
│   └── slides/
│       ├── TitleSlide.tsx     # Hero/title layout
│       ├── ContentSlide.tsx   # Flexible content layout (items, steps, timeline, reasons)
│       ├── DataSlide.tsx      # Metrics and financial data
│       ├── SplitSlide.tsx     # Two-column layout
│       └── TeamSlide.tsx      # Team member profiles
├── data/
│   └── slides.tsx             # All slide content data (Variable Valley specific)
└── pages/
    └── PitchDeckPage.tsx      # Main route
```

## Design System

### Colors (Dark Mode - Primary)
- **Background**: Deep navy-charcoal (220 25% 8%)
- **Primary**: Vibrant purple (260 85% 65%)
- **Accent**: Energetic coral-pink (340 75% 60%)
- **Success/Growth**: Mint green (155 70% 55%)

### Typography
- **Display Font**: Poppins (700-900 weight) for headlines
- **Body Font**: Inter (400-500 weight)
- **Sizes**: Hero (text-8xl/9xl), Titles (text-5xl/6xl), Body (text-lg/xl)

### Spacing
- Slide padding: p-8 to p-24 (responsive)
- Section gaps: gap-6 to gap-12
- Consistent use of Tailwind spacing units

## Running the Project

The application runs on a single port with Vite serving both frontend and Express backend:

```bash
npm run dev
```

Navigate to the preview URL to view the pitch deck presentation.

## Navigation

- **Arrow Keys**: Use ← and → to navigate between slides
- **Space Bar**: Advance to next slide
- **Click**: Use Previous/Next buttons in bottom corners
- **Dots**: Click on slide dots for direct navigation to any slide

## Content Overview

1. **Title**: AdaptEd Labs - Personalizing Education Through Adaptive Gaming
2. **Problem**: Up to 40% of Students Fail Algebra I (Khan Academy, DreamBox, AI Tutors comparison)
3. **Vision**: AdaptEd Platform - Immersive 3D adaptive learning environments
4. **Proof of Concept**: Variable Valley - Working Algebra I prototype with ARIA AI
5. **How It Works**: 3-step process (Story Choice → Math Puzzle → ARIA Teaching)
6. **Roadmap**: Phase 1 (POC ✓), Phase 2 ($500K Seed), Phase 3 (Series A)
7. **Market**: $7-10B market, 3.5M students annually, Texas starting point
8. **Team**: Chris Morris (Founder), Jason Weiman (Art Director), 14-person team
9. **Business Model**: $8/student/year, B2B/B2C/Custom, path to $10M+
10. **Competition**: Differentiated through narrative + AI + curriculum
11. **The Ask**: $500K seed round, 40% product dev, 20% pilots, 20% content, 20% ops
12. **Why We'll Win**: POC proof, capable team, founder expertise, first-mover, measurable outcomes

## Key Messaging

- "We're not building a game company. We're building a teaching company that uses games to unlock human potential."
- Starting with 2.5M students who fail algebra annually
- Path: Algebra I → Geometry → Full Secondary Math → Every Subject
- Math isn't separate from the story — it IS the story

## User Preferences

- Dark mode as primary presentation mode
- Professional yet innovative aesthetic
- Emphasis on narrative-driven learning
- Clear metrics and measurable outcomes focus
