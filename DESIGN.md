# Design Brief

## Direction
Develvyn Group LLP — Premium warm farm estate corporate portal with unified navigation across six agricultural/food brands, glassmorphic UI, and real imagery.

## Tone
Natural authenticity meets refined luxury. Cream-and-green sophistication with frosted glass surfaces honor the family farm heritage while creating an elevated digital experience.

## Differentiation
Glassmorphism cards with brand-specific accent colors per vertical, live IST clock, smooth pull-to-refresh animations, and real South Indian agricultural imagery throughout.

## Color Palette
| Token | OKLCH | Role |
|-------|-------|------|
| background | 0.98 0.006 120 | Warm cream (#FDFAF4) — spacious, never pure white |
| foreground | 0.15 0.008 260 | Deep charcoal (#1A1A1A) — primary text |
| card | 1.0 0.0 0 | Pure white card surfaces |
| primary | 0.36 0.18 133 | Deep forest green (#1B5E20) — buttons, headers |
| accent | 0.67 0.15 55 | Warm gold (#F9A825) — highlights, badges, seasonal banners |
| muted | 0.94 0.004 260 | Light grey — inactive states |
| destructive | 0.55 0.22 25 | Red — warnings, errors |
| success | 0.65 0.18 145 | Green — confirmations |

### Brand Accent Colors
| Brand | Color | Hex |
|-------|-------|-----|
| Develvyn Scoops | Pink | #E91E63 |
| Develvyn Jamun Resort | Teal | #00695C |
| Develvyn Farmmart | Amber | #E65100 |
| Develvyn Food Hub | Saffron | #F57F17 |
| Develvyn Pure & Raw | Blue | #0277BD |
| Develvyn Group LLP | Green | #1B5E20 |

## Typography
- Display: Plus Jakarta Sans (700 weight) — hero text, brand names, headings
- Body: Plus Jakarta Sans (400–600 weight) — all UI labels, paragraphs, form text
- Mono: Geist Mono — code, admin panels
- Scale: Hero `text-5xl md:text-7xl font-bold`, H2 `text-3xl md:text-5xl font-bold`, H3 `text-xl font-bold`, Body `text-base leading-relaxed`

## Elevation & Depth
Glassmorphic layering: frosted glass cards (bg-white/80 backdrop-blur-md border border-white/60) with soft shadows (0 8px 32px rgba(0,0,0,0.08)) on cream background. Header and footer elevated with subtle borders, content sections alternate between card and muted backgrounds.

## Structural Zones
| Zone | Background | Border | Notes |
|------|------------|--------|-------|
| Header | bg-white/80 glass | border-b border-white/60 | Sticky top, nav tabs, cart badge, logo |
| Hero | bg-cream with real image | — | Animated splash, seasonal banner, live clock |
| Content | bg-background (#FDFAF4) | — | 6 brand cards, product grid, pull-to-refresh per brand |
| Footer | bg-[#1B5E20] text-white | — | Address, hours, WhatsApp, UPI, social, legal |

## Spacing & Rhythm
Base unit 4px; sections spaced 48–64px, content grouped 16–24px, micro-spacing 4–8px. Mobile-first: `sm:640px`, `md:768px`, `lg:1024px`. Grid: 4-col mobile, 8-col tablet, 12-col desktop.

## Component Patterns
- Buttons: Primary (bg-[#1B5E20] text-white rounded-full hover:bg-[#2E7D32]), Ghost (border-2 border-[#1B5E20] text-[#1B5E20])
- Cards: Glassmorphic (bg-white/80 backdrop-blur-md border border-white/60 rounded-2xl shadow-lg)
- Brand Cards: Accent-colored left border (4px), glass-card, hover lift + shadow-elevated
- Badges: Status (Available green, Out of Stock red, Coming Soon grey), Seasonal (gold background)
- Forms: Input with subtle border, focus:ring-[#1B5E20]/20

## Motion
- Entrance: Fade-in (0.6s) + slide-up (0.6s) staggered per card
- Hover: Card lift (transform translateY -2px, shadow-elevated), button highlight
- Decorative: Pull-to-refresh per brand (swirl, ripple, steam, leaf-flutter), float animation
- Transition: All 0.3s cubic-bezier(0.4, 0, 0.2, 1)

## Constraints
- White/cream backgrounds only — never dark theme, never dark Tailwind classes
- All colors via OKLCH tokens, no hex literals in components
- Glassmorphism on all cards — backdrop-blur-md required
- Plus Jakarta Sans primary font across all UI
- Mobile-first responsive design
- No pure white (#ffffff) — use cream (#FDFAF4)

## Signature Detail
Animated green "D" logo with lightning bolt on splash screen, establishing premium brand identity and natural energy of Develvyn's integrated ecosystem.
