# Elena Vance Luxury Real Estate - Implementation Kickstart

## Project Overview

A high-conversion, single-page luxury real estate landing page for Elena Vance, a top-tier Auckland, New Zealand agent specializing in Suburban Estates. The aesthetic is "Kiwi Modernism" -- generous white space, deep forest green, and gold accents with glass-effect cards and subtle scroll-triggered animations.

**Tech Stack:** Next.js 16 (App Router), Tailwind CSS 3, Framer Motion, shadcn/ui, Lucide React, Geist + Playfair Display fonts.

---

## 1. Design Token System

### Color Palette (5 Colors)

| Token Role       | Name           | Hex       | HSL (approx)      | Usage                                      |
| ---------------- | -------------- | --------- | ------------------ | ------------------------------------------ |
| Primary          | Forest Green   | `#1B3022` | 140, 28%, 15%      | Navbar, headings, section backgrounds, FAQ  |
| Accent           | Luxury Gold    | `#C9A961` | 42, 48%, 58%       | CTAs, ribbons, highlights, hover states     |
| Background       | Warm White     | `#FAFAF8` | 60, 20%, 97%       | Page background, light sections             |
| Foreground       | Charcoal       | `#1A1A1A` | 0, 0%, 10%         | Body text, headings on light backgrounds    |
| Muted/Border     | Sage Gray      | `#E8E6E1` | 43, 12%, 90%       | Borders, dividers, muted backgrounds, cards |

### Additional Derived Values

| Purpose              | Value              | Notes                                         |
| -------------------- | ------------------ | --------------------------------------------- |
| Gold Hover           | `#B8953F`          | Darker gold for hover/active states            |
| Gold Foreground      | `#1B3022`          | Forest green text on gold buttons              |
| Glass Card BG        | `rgba(255,255,255,0.7)` | Semi-transparent white with backdrop-blur |
| Glass Card Border    | `rgba(255,255,255,0.3)` | Subtle white border for glass effect      |
| Green Section Text   | `#FAFAF8`          | Warm white text on forest green backgrounds    |
| Muted Foreground     | `#6B7280`          | Secondary/caption text                         |

### Mapped shadcn/ui Design Tokens (globals.css)

```
:root {
  --background:        60 20% 97%;        /* #FAFAF8 Warm White */
  --foreground:        0 0% 10%;           /* #1A1A1A Charcoal */
  --card:              60 20% 97%;         /* Same as background */
  --card-foreground:   0 0% 10%;           /* Charcoal */
  --popover:           0 0% 100%;          /* Pure white for modals */
  --popover-foreground:0 0% 10%;           /* Charcoal */
  --primary:           140 28% 15%;        /* #1B3022 Forest Green */
  --primary-foreground:60 20% 97%;         /* Warm White on green */
  --secondary:         43 12% 90%;         /* #E8E6E1 Sage Gray */
  --secondary-foreground:0 0% 10%;         /* Charcoal */
  --muted:             43 12% 94%;         /* Lighter sage */
  --muted-foreground:  220 9% 46%;         /* #6B7280 */
  --accent:            42 48% 58%;         /* #C9A961 Gold */
  --accent-foreground: 140 28% 15%;        /* Forest Green on gold */
  --border:            43 12% 88%;         /* Sage border */
  --input:             43 12% 88%;         /* Input borders */
  --ring:              42 48% 58%;         /* Gold focus ring */
  --radius:            0.5rem;
}
```

### Custom CSS Variables (added beyond shadcn defaults)

```
:root {
  --gold:              42 48% 58%;
  --gold-hover:        42 55% 48%;
  --gold-foreground:   140 28% 15%;
  --forest:            140 28% 15%;
  --forest-light:      140 15% 25%;
  --glass-bg:          rgba(255, 255, 255, 0.7);
  --glass-border:      rgba(255, 255, 255, 0.3);
}
```

---

## 2. Typography

### Font Pairing

| Role            | Font             | Weight(s)      | Class Usage          | Rationale                                  |
| --------------- | ---------------- | -------------- | -------------------- | ------------------------------------------ |
| Body / UI       | Geist Sans       | 400, 500       | `font-sans`          | User preference; modern, clean, readable   |
| Headings        | Playfair Display | 600, 700       | `font-serif`         | Luxury serif per brief; prestige aesthetic  |
| Stat Numbers    | Playfair Display | 700            | `font-serif font-bold` | Bold serif numbers per brief requirement |

### Font Setup in layout.tsx

```tsx
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
```

### Tailwind Config Extension

```js
fontFamily: {
  sans: ["var(--font-geist)"],
  serif: ["var(--font-playfair)"],
}
```

### Typography Scale

| Element          | Classes                                        |
| ---------------- | ---------------------------------------------- |
| H1 (Hero)        | `font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance` |
| H2 (Section)     | `font-serif text-3xl md:text-4xl font-semibold leading-tight text-balance` |
| H3 (Card Title)  | `font-serif text-xl md:text-2xl font-semibold` |
| Body             | `font-sans text-base md:text-lg leading-relaxed` |
| Caption/Small    | `font-sans text-sm text-muted-foreground`       |
| Stat Numbers     | `font-serif text-4xl md:text-5xl font-bold`    |
| CTA Button       | `font-sans text-base font-semibold tracking-wide uppercase` |

---

## 3. Component Architecture

### File Structure (all files target < 600 lines)

```
app/
  layout.tsx                          # Root layout: fonts, metadata, smooth scroll
  globals.css                         # Design tokens, glass utilities, animations
  page.tsx                            # Landing page orchestrator (~80 lines)
  contact/
    page.tsx                          # Separate contact page (~250 lines)

components/
  ui/
    accordion.tsx                     # shadcn/ui (generate via CLI pattern)
    button.tsx                        # shadcn/ui
    dialog.tsx                        # shadcn/ui (for CTA modal)
  navbar.tsx                          # Sticky nav with burger menu (~150 lines)
  cta-button.tsx                      # Reusable gold CTA button (~50 lines)
  cta-modal.tsx                       # Valuation claim modal (~120 lines)
  property-card.tsx                   # Glass-effect property card (~100 lines)
  testimonial-card.tsx                # Glass-effect testimonial card (~80 lines)
  back-to-top.tsx                     # Smooth scroll-to-top button (~60 lines)
  animated-section.tsx                # Reusable Framer Motion scroll wrapper (~50 lines)
  sections/
    hero-section.tsx                  # Hero with headline + CTA #1 (~150 lines)
    properties-section.tsx            # 3 property cards grid (~120 lines)
    guarantee-section.tsx             # Shield icon + guarantee box (~120 lines)
    statistics-section.tsx            # 3-stat horizontal bar (~120 lines)
    testimonials-section.tsx          # Bento grid + REA link + CTA #2 (~150 lines)
    faq-section.tsx                   # Accordion FAQ section (~150 lines)
    final-cta-section.tsx             # Bottom CTA #3 + back-to-top (~100 lines)
```

### Component Dependency Graph

```
page.tsx
  |-- navbar.tsx
  |     |-- cta-button.tsx -> cta-modal.tsx (dialog)
  |
  |-- hero-section.tsx
  |     |-- animated-section.tsx
  |     |-- cta-button.tsx -> cta-modal.tsx
  |
  |-- properties-section.tsx
  |     |-- animated-section.tsx
  |     |-- property-card.tsx (x3)
  |
  |-- guarantee-section.tsx
  |     |-- animated-section.tsx
  |     |-- Lucide Shield icon
  |
  |-- statistics-section.tsx
  |     |-- animated-section.tsx
  |
  |-- testimonials-section.tsx
  |     |-- animated-section.tsx
  |     |-- testimonial-card.tsx (x6)
  |     |-- cta-button.tsx -> cta-modal.tsx
  |
  |-- faq-section.tsx
  |     |-- animated-section.tsx
  |     |-- shadcn Accordion
  |
  |-- final-cta-section.tsx
  |     |-- animated-section.tsx
  |     |-- cta-button.tsx -> cta-modal.tsx
  |
  |-- back-to-top.tsx
```

---

## 4. Section-by-Section Specifications

### 4.1 Navbar

- **Position:** Sticky top, z-50, full width
- **Background:** Glass effect (`backdrop-blur-md bg-white/80`) on scroll; transparent at top
- **Left:** "Elena Vance" text logo in `font-serif font-bold text-primary`
- **Right (Desktop):** Single gold CTA button "Sell My House" opening the modal
- **Right (Mobile):** Hamburger icon (Lucide `Menu` / `X`) toggling a slide-down menu with the same CTA
- **Transition:** Background becomes opaque/glass on scroll (detected via `IntersectionObserver` or scroll event)

### 4.2 Hero Section

- **Layout:** Full viewport height (`min-h-screen`), centered content, background image overlay
- **Background:** Generated hero image of luxury Auckland suburban estate with dark overlay (`bg-black/40`)
- **Headline:** "Your Estate Sold in 30 Days. Guaranteed." -- `font-serif`, white text, text-balance
- **Subheadline:** "Auckland's most trusted closer. If I don't sell your property for the agreed premium, you pay $0 commission." -- `font-sans`, white/90 opacity
- **CTA #1:** Gold button "Claim Your Guaranteed Valuation" opening the modal
- **Scroll indicator:** Subtle animated chevron-down at bottom

### 4.3 Properties Section

- **Title:** "Exclusive Suburban Estates" -- `font-serif`, centered
- **Layout:** 3-column grid on desktop (`grid-cols-3`), 2-column on tablet (`md:grid-cols-2`), 1-column on mobile
- **Cards:** Glass-effect cards with:
  - Generated property placeholder images (aspect-ratio 4:3)
  - "Guaranteed Sale" gold ribbon in top-right corner (absolute positioned, rotated)
  - Property name, location, brief description
  - Subtle hover: scale(1.02) + shadow increase
- **Content (Placeholder):**
  1. "Meadowridge Estate" -- Remuera, Auckland
  2. "Kingswood Manor" -- Epsom, Auckland
  3. "Harbour Crest Villa" -- Devonport, Auckland

### 4.4 Guarantee Section

- **Layout:** Centered, max-width container, bordered box with subtle gold border
- **Icon:** Lucide `ShieldCheck` icon in gold, large (48px)
- **Heading:** "The Elena Vance Guarantee"
- **Body text:** Explanation of the legal guarantee terms (placeholder copy):
  - "If your Suburban Estate doesn't sell within 30 days at our agreed premium price, you pay absolutely zero commission. No hidden fees, no fine print. Your home, your terms, your guarantee."
- **Style:** Padding generous (`p-8 md:p-12`), subtle background tint, centered text

### 4.5 Statistics Section

- **Layout:** Horizontal bar (`flex justify-around`) on desktop, vertical stack on mobile
- **Background:** Forest green (`bg-primary`) full-width section
- **Text color:** Warm white (`text-primary-foreground`)
- **Stats:**
  1. "18" + "Days Avg. Sale Time"
  2. "104%" + "List-to-Sale Price"
  3. "$185M+" + "Total Sales"
- **Number style:** `font-serif text-4xl md:text-5xl font-bold`
- **Label style:** `font-sans text-sm md:text-base uppercase tracking-wider`
- **Animation:** Numbers count up on scroll into view (optional enhancement; static as fallback)

### 4.6 Testimonials Section

- **Title:** "What Our Clients Say" -- `font-serif`, centered
- **Layout:** 3-column bento grid on desktop, 2 on tablet, 1 on mobile
- **Cards (6 total):** Glass-effect cards with:
  - 5 gold stars (Lucide `Star` filled)
  - Bold quote text
  - Client name + property location
  - Small property thumbnail image (generated placeholder)
- **Content (Placeholder Testimonials):**
  1. "Elena sold our home in just 12 days, above asking price. Incredible." -- Sarah & Tom, Remuera
  2. "Professional, strategic, and genuinely caring. The best agent in Auckland." -- Michael R., Epsom
  3. "We were nervous about the guarantee, but Elena delivered on every promise." -- The Patels, Devonport
  4. "From staging to settlement, every detail was handled with precision." -- James W., Parnell
  5. "Our home sold for 108% of the listed price. We couldn't be happier." -- Linda & Mark, Mt Eden
  6. "Elena's market knowledge is unmatched. She found buyers we didn't know existed." -- David C., Ponsonby
- **REA Link:** Below grid, centered text link "View more verified sales on REA" (href="#" placeholder)
- **CTA #2:** Gold button "Guarantee My Sale Now" opening the modal

### 4.7 FAQ Section

- **Title:** "Certainty, Clarified." -- `font-serif`, centered
- **Component:** shadcn/ui Accordion (single-open mode)
- **Style:** Wide-width, subtle border, green question text when expanded (`text-primary`)
- **Questions:**
  1. "How is the 30-day price determined?" -- "We use a triple-verified appraisal based on recent local sales and current market heat."
  2. "What if I decide not to sell?" -- "You are in control. The guarantee triggers once the property is live on the market."
  3. "Does the $0 commission include marketing costs?" -- "I cover the premium photography and digital staging; standard listing fees apply so we ensure maximum reach."
  4. "Why only Suburban Estates?" -- "To guarantee results, I only take on properties where I have a proven buyer network and 10+ years of local data."

### 4.8 Final CTA Section

- **Layout:** Full-width forest green background section
- **Content:** Centered headline + subtext + CTA #3
- **Headline:** "Ready to Sell with Certainty?" -- `font-serif`, white
- **Subtext:** "Join 200+ Auckland homeowners who sold with the Elena Vance Guarantee." -- `font-sans`, white/80
- **CTA #3:** Gold button "Claim Your Guaranteed Valuation" opening the modal

### 4.9 Back-to-Top Button

- **Position:** Fixed bottom-right (`fixed bottom-6 right-6`)
- **Visibility:** Appears after scrolling past 500px
- **Icon:** Lucide `ChevronUp`
- **Style:** Circle, forest green bg, white icon, shadow
- **Behavior:** Smooth scroll to top (`window.scrollTo({ top: 0, behavior: 'smooth' })`)

### 4.10 CTA Modal (Dialog)

- **Component:** shadcn/ui Dialog
- **Trigger:** All CTA buttons across the page
- **Content:**
  - Heading: "Claim Your Guaranteed Valuation"
  - Brief text: "Enter your details and Elena will personally reach out within 24 hours."
  - Form fields (placeholder, no submission logic):
    - Full Name (text input)
    - Email Address (email input)
    - Phone Number (tel input)
    - Property Address (text input)
    - Submit button: "Request My Valuation" (gold, full-width)
  - No actual form submission -- placeholder/prototype only
- **Style:** Clean white background, generous padding, gold submit button

### 4.11 Contact Page (`/contact`)

- **Separate page** linked from navbar mobile menu or discoverable via URL
- **Content:**
  - Heading: "Contact Elena Vance"
  - Contact details (placeholder): phone, email, office address
  - Simple contact form (placeholder, no submission logic)
  - Map placeholder or Auckland reference
- **Style:** Consistent with landing page design tokens

---

## 5. Glass Effect Specification

### CSS Utility Classes (in globals.css)

```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.glass-dark {
  background: rgba(27, 48, 34, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Application

- Property cards: `.glass` + `rounded-lg` + `shadow-lg`
- Testimonial cards: `.glass` + `rounded-lg` + `shadow-md`
- Navbar (on scroll): `.glass` + `shadow-sm`

---

## 6. Animation Strategy

### Framer Motion (needs to be added to package.json)

**Dependency:** `"framer-motion": "^11"`

### AnimatedSection Wrapper

A reusable component that wraps any section content and triggers fade-in + slide-up on scroll into view using Framer Motion's `useInView` hook.

```
Props:
  - children: ReactNode
  - delay?: number (default: 0)
  - direction?: "up" | "left" | "right" (default: "up")
  - className?: string
```

### Animation Map

| Element               | Animation                    | Trigger         | Duration | Delay   |
| --------------------- | ---------------------------- | --------------- | -------- | ------- |
| Hero headline         | Fade in + slide up           | Page load       | 0.8s     | 0.2s    |
| Hero subheadline      | Fade in + slide up           | Page load       | 0.8s     | 0.4s    |
| Hero CTA              | Fade in + scale up           | Page load       | 0.6s     | 0.6s    |
| Scroll chevron        | Bounce (infinite)            | Page load       | 2s loop  | 1s      |
| Property cards        | Fade in + slide up (stagger) | Scroll into view| 0.6s     | 0/0.15/0.3s |
| Guarantee badge       | Fade in + scale              | Scroll into view| 0.8s     | 0.2s    |
| Stat numbers          | Fade in + slide up (stagger) | Scroll into view| 0.6s     | 0/0.15/0.3s |
| Testimonial cards     | Fade in + slide up (stagger) | Scroll into view| 0.5s     | 0-0.5s  |
| FAQ items             | Accordion (built-in)         | Click           | 0.2s     | --      |
| Final CTA             | Fade in + slide up           | Scroll into view| 0.8s     | 0.2s    |
| Back-to-top button    | Fade in/out                  | Scroll position | 0.3s     | --      |
| Navbar background     | Opacity transition           | Scroll position | 0.3s     | --      |

### Smooth Scroll

Applied via `html { scroll-behavior: smooth; }` in globals.css, plus anchored navigation for back-to-top.

---

## 7. Image Generation Plan

All images are placeholders generated with the GenerateImage tool. The user will replace them later.

| Image                  | File Path                              | Prompt Description                                                        |
| ---------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| Hero Background        | `/public/images/hero-bg.jpg`           | Aerial view of luxury suburban estate neighborhood in Auckland, NZ, lush green gardens, modern architecture, golden hour lighting, cinematic |
| Property 1             | `/public/images/property-1.jpg`        | Luxury modern suburban home with manicured lawn, white and timber facade, Auckland hills backdrop, real estate photography, bright daylight |
| Property 2             | `/public/images/property-2.jpg`        | Elegant two-story estate home with large windows, native NZ garden, stone driveway, warm afternoon light, architectural photography |
| Property 3             | `/public/images/property-3.jpg`        | Contemporary villa with infinity pool, panoramic harbor views, lush landscaping, premium real estate photography, Auckland |
| Testimonial Thumbnails | `/public/images/testimonial-[1-6].jpg` | Exterior of a beautiful sold suburban home in Auckland, tidy lawn, "sold" signage feel, real estate photography, daylight |

**Total: 10 images** (1 hero + 3 properties + 6 testimonial thumbnails)

---

## 8. SEO Strategy

### Metadata (layout.tsx / page.tsx)

```tsx
export const metadata: Metadata = {
  title: "Elena Vance | Auckland's #1 Luxury Real Estate Agent | 30-Day Guaranteed Sale",
  description: "Sell your Auckland suburban estate in 30 days or pay $0 commission. Elena Vance delivers 104% list-to-sale price with a legally-backed guarantee. Claim your free valuation today.",
  keywords: ["Auckland real estate", "luxury homes Auckland", "guaranteed home sale", "Elena Vance", "suburban estates", "sell my house Auckland"],
  openGraph: {
    title: "Your Estate Sold in 30 Days. Guaranteed. | Elena Vance",
    description: "Auckland's most trusted closer. $185M+ in total sales. Claim your guaranteed valuation.",
    type: "website",
    locale: "en_NZ",
    images: [{ url: "/images/hero-bg.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elena Vance | Guaranteed Luxury Home Sales in Auckland",
    description: "Sell your suburban estate in 30 days or pay $0 commission.",
  },
};
```

### Semantic HTML Structure

```
<header>  -- Navbar
<main>
  <section id="hero">        -- Hero
  <section id="properties">  -- Properties
  <section id="guarantee">   -- Guarantee
  <section id="results">     -- Statistics + Testimonials
  <section id="faq">         -- FAQ (with FAQ structured data)
  <section id="cta">         -- Final CTA
</main>
```

### Additional SEO Considerations

- All images get descriptive `alt` attributes
- Proper heading hierarchy: single `h1` in hero, `h2` for each section
- FAQ structured data (JSON-LD) for potential rich snippets
- Semantic landmarks: `<header>`, `<main>`, `<section>`, `<nav>`
- `lang="en-NZ"` on html element
- Preload hero image for LCP optimization

---

## 9. Responsive Breakpoints

| Breakpoint | Width     | Layout Changes                                                    |
| ---------- | --------- | ----------------------------------------------------------------- |
| Mobile     | < 768px   | Single column, burger menu, full-width CTA, stacked stats, vertical testimonials |
| Tablet     | 768-1023px| 2-column properties, 2-column testimonials, burger menu remains   |
| Desktop    | >= 1024px | 3-column properties, 3-column testimonials, full navbar, horizontal stats |

### Mobile-Specific Adjustments

- Navbar: Hamburger menu with slide-down overlay
- Hero: Reduced font sizes, full-width CTA button
- Property cards: Single column, full width
- Stats: Vertical stack with dividers between
- Testimonials: Single column, swipe-friendly
- FAQ: Full width with generous touch targets
- Final CTA: Full-width button
- Back-to-top: Slightly smaller, maintains fixed position

---

## 10. Implementation Order (Task Sequence)

### Phase 1: Foundation

1. **Install dependencies** -- Add `framer-motion` to package.json
2. **Configure design tokens** -- Update `globals.css` with full color system, glass utilities, smooth scroll
3. **Configure fonts** -- Update `layout.tsx` with Geist + Playfair Display, metadata, lang attribute
4. **Update tailwind.config.ts** -- Add font families and any custom color extensions

### Phase 2: Shared Components

5. **Generate shadcn/ui components** -- Ensure `button`, `accordion`, `dialog` exist in `components/ui/`
6. **Build `animated-section.tsx`** -- Reusable Framer Motion scroll-trigger wrapper
7. **Build `cta-button.tsx`** -- Reusable gold CTA button component
8. **Build `cta-modal.tsx`** -- Valuation claim dialog with placeholder form
9. **Build `back-to-top.tsx`** -- Fixed scroll-to-top button

### Phase 3: Generate Images

10. **Generate all 10 placeholder images** using the GenerateImage tool

### Phase 4: Page Sections (build in order)

11. **Build `navbar.tsx`** -- Sticky nav with glass effect + burger menu
12. **Build `hero-section.tsx`** -- Full-viewport hero with CTA #1
13. **Build `properties-section.tsx`** + **`property-card.tsx`** -- 3-card grid with glass + ribbons
14. **Build `guarantee-section.tsx`** -- Shield icon + bordered guarantee box
15. **Build `statistics-section.tsx`** -- Green bar with 3 stats
16. **Build `testimonials-section.tsx`** + **`testimonial-card.tsx`** -- Bento grid + CTA #2
17. **Build `faq-section.tsx`** -- Accordion with 4 questions
18. **Build `final-cta-section.tsx`** -- Green section with CTA #3

### Phase 5: Assembly and Pages

19. **Build `app/page.tsx`** -- Import and compose all sections
20. **Build `app/contact/page.tsx`** -- Contact page with form placeholder

### Phase 6: Polish

21. **SEO structured data** -- Add FAQ JSON-LD script
22. **Accessibility audit** -- Verify ARIA labels, focus states, alt text, heading order
23. **Responsive QA** -- Verify all breakpoints render correctly

---

## 11. CTA Placement Map

| Location              | Button Text                      | Position in Page | Notes                        |
| --------------------- | -------------------------------- | ---------------- | ---------------------------- |
| Navbar                | "Sell My House"                  | Always visible   | Sticky, always accessible    |
| Hero Section          | "Claim Your Guaranteed Valuation"| Top of page      | Primary conversion point     |
| After Testimonials    | "Guarantee My Sale Now"          | Mid-page         | Social proof reinforcement   |
| Final CTA Section     | "Claim Your Guaranteed Valuation"| Bottom of page   | Last-chance conversion       |

All 4 buttons trigger the same CTA modal (Dialog component).

---

## 12. Reusability Notes

- **`animated-section.tsx`**: Wraps any content with scroll-triggered Framer Motion animation. Configurable direction and delay. Used by every section.
- **`cta-button.tsx`**: Accepts `children` and optional `variant` prop. Can be styled differently per context while maintaining consistent gold theme.
- **`cta-modal.tsx`**: Single source of truth for the valuation modal. Imported wherever a CTA is placed. State managed internally via shadcn Dialog.
- **`property-card.tsx`**: Accepts props for image, title, location, description. Easily extensible for additional fields.
- **`testimonial-card.tsx`**: Accepts props for quote, author, location, thumbnail. Ready for real data swap.
- **All placeholder data**: Defined as typed arrays/objects at the top of each section file for easy future replacement.

---

## 13. Dependencies to Add

```json
{
  "framer-motion": "^11"
}
```

No other new dependencies required. The project already includes:
- `lucide-react` (icons)
- `@radix-ui/react-accordion` (FAQ)
- `@radix-ui/react-dialog` (modal)
- `tailwindcss-animate` (CSS animations)
- All shadcn/ui Radix primitives

---

## 14. Out of Scope (Confirmed)

- No email capture on landing page (modal has placeholder form only)
- No backend / API routes / form submission logic
- No state management library (React state only for UI toggles)
- No dark mode toggle (light mode only)
- No blog, about page, or additional routes beyond `/` and `/contact`
- No analytics or tracking scripts
- No real REA integration (placeholder link)
- No cookie consent or legal compliance banners
