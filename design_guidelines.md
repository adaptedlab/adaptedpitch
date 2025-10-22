# AdaptEd Labs Pitch Deck - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium pitch deck designs (Sequoia Capital, Pitch.com) merged with modern EdTech aesthetics (Duolingo's playfulness, Labster's professionalism). The design balances investor-ready sophistication with the innovative spirit of adaptive gaming education.

## Core Design Principles
- **Bold Confidence**: Large typography and generous whitespace convey authority
- **Progressive Disclosure**: Each slide reveals one key message with supporting visuals
- **Visual Storytelling**: Data and concepts illustrated through charts, icons, and imagery
- **Professional Playfulness**: Subtle gaming-inspired elements without compromising credibility

## Color Palette

### Dark Mode (Primary Presentation Mode)
- **Background**: 220 25% 8% (Deep navy-charcoal for sophistication)
- **Surface**: 220 20% 12% (Slightly lighter cards/panels)
- **Primary Brand**: 260 85% 65% (Vibrant purple - innovation & education)
- **Accent**: 340 75% 60% (Energetic coral-pink for CTAs and highlights)
- **Success/Growth**: 155 70% 55% (Mint green for traction metrics)
- **Text Primary**: 220 15% 95%
- **Text Secondary**: 220 10% 70%

### Light Mode (Optional Secondary)
- **Background**: 220 30% 98%
- **Primary Brand**: 260 75% 50% (Deeper purple for contrast)
- **Accent**: 340 80% 50%

## Typography
- **Headlines**: Inter or Poppins (700-800 weight) - Bold, modern, geometric
- **Body**: Inter (400-500 weight) - Clean readability
- **Data/Metrics**: Tabular figures enabled, 600-700 weight
- **Sizes**: 
  - Hero Headlines: text-6xl to text-8xl (72-96px)
  - Slide Titles: text-4xl to text-5xl (36-48px)
  - Body: text-lg to text-xl (18-20px)
  - Captions: text-sm (14px)

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Slide padding: p-16 to p-24 (desktop), p-8 (mobile)
- Section gaps: gap-12 to gap-16
- Element spacing: space-y-6 to space-y-8

**Grid Structure**:
- Full-width slides (100vw × 100vh) for immersive presentation
- Content constrained to max-w-7xl centered
- Two-column layouts for Problem/Solution, Feature showcases (60/40 or 50/50 splits)
- Three-column grids for metrics, team members, feature trios

## Component Library

### Slide Templates
1. **Title Slide**: Centered large logo/title, tagline, minimal navigation hints
2. **Content Slides**: Left-aligned title (text-5xl), main content area with supporting visuals
3. **Data Slides**: Large metrics (text-7xl) with context, charts/graphs with subtle gradients
4. **Full-Bleed Visual**: Hero images with overlay text, semi-transparent dark gradient (from transparent to bg-black/60)
5. **Split Content**: Image/visual on one side, text content on other (alternate per slide for rhythm)

### Navigation
- **Previous/Next Buttons**: Fixed position bottom-left and bottom-right, subtle bg-white/10 backdrop-blur-md, rounded-full, p-4
- **Progress Indicator**: Subtle dots or bar at bottom center showing slide position (1/12 format or dot array)
- **Keyboard Support**: Arrow keys for navigation, ESC for fullscreen exit

### Data Visualization
- **Bar Charts**: Rounded corners (rounded-lg), gradient fills (from primary to accent)
- **Line Graphs**: Smooth curves, glow effects on data points
- **Pie/Donut Charts**: Subtle shadows, color-coded segments
- **Metric Cards**: Large number (text-6xl font-bold), label below (text-sm text-secondary), icon or visual accent

### Feature Cards
- **Structure**: Icon at top (bg-primary/20 rounded-2xl p-6), title (text-2xl font-semibold), description (text-base text-secondary)
- **Layout**: Grid of 3 columns on desktop, stack on mobile
- **Spacing**: gap-8 between cards, p-8 internal padding
- **Hover**: Subtle lift effect (hover:translate-y-[-4px] transition-transform)

### Team Section
- **Avatar Cards**: Circular images (w-32 h-32), name (text-xl font-semibold), title (text-sm text-primary), brief bio
- **Layout**: Grid of 3-4 members, centered alignment

### Call-to-Action Elements
- **Primary CTA**: Large button (px-12 py-4 text-xl), bg-accent with glow effect, prominent placement on Ask slide
- **Supporting Text**: Contact email, investment deck link, next steps clearly visible

## Animations
**Slide Transitions**: Smooth fade + subtle slide (200-300ms duration)
**Element Entrance**: Stagger content appearance on slide load (fade-in with slight upward movement)
**Interaction Feedback**: Minimal - only on buttons and clickable elements
**Data Animation**: Numbers count up on first view, charts animate in from zero

## Imagery Strategy
**Hero Section**: Full-bleed background image showing students engaged with adaptive learning technology (tablets, interactive screens), overlaid with semi-transparent gradient and white text

**Product Screenshots**: 
- Gaming interface examples (2-3 slides)
- Teacher dashboard mockups
- Student progress analytics
- Placed as large visuals (50-60% of slide width) alongside explanatory text

**Supporting Visuals**:
- Abstract geometric patterns (hexagons, neural network nodes) as subtle backgrounds
- Icon illustrations for features (game controller + graduation cap fusion concepts)
- Charts and infographics for market data, traction metrics

**Image Placement**:
- Slide 1 (Title): Abstract tech/education pattern background
- Slide 2 (Problem): Frustrated student in traditional classroom (subtle)
- Slide 3 (Solution): Student engaged with gaming interface (hero image)
- Slide 4-6 (Product/Features): Product screenshots and interface mockups
- Slide 7 (Market): Charts/graphs (generated, not photographic)
- Slide 9 (Traction): Dashboard screenshots showing metrics
- Slide 11 (Team): Professional headshots (circular crops)

## Responsive Considerations
- **Desktop (1920×1080)**: Optimal presentation size, full slide real estate
- **Tablet**: Maintain landscape orientation, reduce text sizes slightly
- **Mobile**: Stack all multi-column layouts, increase touch target sizes, simplified navigation

## Accessibility
- High contrast ratios (minimum 4.5:1 for body text)
- Focus indicators on all interactive elements
- Keyboard navigation fully supported
- Screen reader announcements for slide changes