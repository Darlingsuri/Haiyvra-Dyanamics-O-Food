# Haiyvra Dynamics - Food Business Solutions Website

A professional food business website template that balances tech parent brand identity with food vertical branding.

## Brand Architecture

**Parent Brand:** Haiyvra Dynamics (Technology & Solutions)
**Sub-Brand:** Food Business Solutions

## Key Features

- **Dual Brand Identity**: Subtle parent brand presence with prominent food vertical branding
- **Professional Design**: Tech-style layouts with food-focused imagery and color accents
- **Modular Components**: Reusable, customizable components for easy adaptation
- **Responsive Layout**: Mobile-first design with clean spacing and structured grids
- **Clear Hierarchy**: Proper separation between parent brand and food vertical

## Component Overview

### Core Components

1. **Header** (`/components/Header.tsx`)
   - Small parent brand logo (top-left)
   - Clean navigation menu
   - Customizable CTA button
   - Mobile-responsive menu

2. **HeroSection** (`/components/HeroSection.tsx`)
   - Customizable sub-brand badge
   - Large food-focused headline
   - Dual CTA buttons (Order, Contact)
   - Stats display
   - Hero image with overlay elements

3. **SolutionsSection** (`/components/SolutionsSection.tsx`)
   - 4-column grid (responsive)
   - Icon-based solution cards
   - Hover effects
   - Feature lists

4. **FeaturesSection** (`/components/FeaturesSection.tsx`)
   - Image + content layout
   - Switchable image position (left/right)
   - Checkmark feature list
   - Decorative elements

5. **StatsSection** (`/components/StatsSection.tsx`)
   - 4-column statistics grid
   - Dark background option
   - Customizable metrics

6. **TestimonialsSection** (`/components/TestimonialsSection.tsx`)
   - 3-column testimonial grid
   - Quote styling
   - Client attribution

7. **CTASection** (`/components/CTASection.tsx`)
   - Centered call-to-action
   - Dual button layout
   - Dark background

8. **Footer** (`/components/Footer.tsx`)
   - Multi-column layout
   - Contact information
   - Link sections
   - Parent brand attribution

## Customization Guide

### Colors

The design uses a neutral tech palette with food accent colors:

- **Primary (Tech)**: Slate shades (`slate-900`, `slate-600`, `slate-50`)
- **Accent (Food)**: Orange (`orange-500`, `orange-100`)
- **Secondary**: Various neutral grays

To customize, update the color classes throughout components.

### Content

Each section component accepts props for easy customization:

```tsx
<HeroSection
  subBrandName="Your Food Brand"
  headline="Your Headline"
  description="Your description"
  imageUrl="your-image-url"
/>
```

### Layout

Components are built with:
- Responsive grid systems (Tailwind CSS)
- Max-width containers (`max-w-7xl`)
- Consistent padding/spacing
- Mobile-first breakpoints

### Images

Replace image URLs with your own:
1. Update props in `/App.tsx`
2. Or replace URLs directly in component files
3. Use high-quality food photography for best results

## Usage

### Basic Setup

The main App component (`/App.tsx`) composes all sections:

```tsx
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
// ... other imports

export default function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <SolutionsSection />
      {/* ... more sections */}
      <Footer />
    </div>
  );
}
```

### Customizing Sections

**Add/Remove Sections**: Simply import and add/remove components in `/App.tsx`

**Reorder Sections**: Change the order of components to adjust page flow

**Duplicate Sections**: Use multiple instances of components with different props

### Brand Customization

1. **Parent Brand Logo**: Update SVG in `Header.tsx`
2. **Sub-Brand Name**: Change `subBrandName` prop in `HeroSection`
3. **Color Scheme**: Update Tailwind classes throughout
4. **Typography**: Modify font sizes and weights as needed

## Design Principles

1. **Brand Separation**: Parent brand maintains neutral, tech-focused design while food vertical uses warm imagery and accent colors

2. **Visual Hierarchy**: Large headlines, clear CTAs, and strategic use of whitespace guide user attention

3. **Professional Tone**: Suitable for B2B/enterprise clients, avoiding playful or casual elements

4. **Scalability**: Modular components allow for easy expansion and adaptation

5. **Consistency**: Repeating patterns and spacing create cohesive user experience

## Best Practices

- Use high-quality, professional food photography
- Maintain consistent spacing between sections
- Keep navigation simple and clear
- Ensure mobile responsiveness is tested
- Update contact information in Footer component
- Replace placeholder content with real business information

## Technical Details

- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4.0
- **Icons**: Lucide React
- **Responsive**: Mobile-first approach
- **Performance**: Optimized components with minimal dependencies
