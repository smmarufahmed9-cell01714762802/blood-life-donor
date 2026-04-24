# Design Brief: Blood Life Donor Society

## Tone & Differentiation
Professional humanitarian clarity. Blood red for urgency/compassion, vital green for hope/healing. Modern medical aesthetic with Bengali cultural respect. Bold typography, clean grid, card-based composition. Memorable and inspiring—not generic corporate.

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|-------------|-----------|---------|
| Primary | `0.58 0.22 22` | `0.72 0.2 20` | Blood red—urgent, life-saving |
| Secondary | `0.65 0.15 142` | `0.72 0.14 140` | Vital green—hope, healing, growth |
| Accent | `0.72 0.18 56` | `0.78 0.18 55` | Gold highlights—warmth, prestige |
| Background | `0.98 0.01 0` | `0.12 0 0` | Off-white light / deep dark |
| Foreground | `0.2 0.02 25` | `0.95 0.01 0` | Slate grey / near-white |

## Typography
- **Display**: BricolageGrotesque (bold, modern, distinctive)
- **Body**: DMSans (clean, professional, readable)
- **Scale**: 4-tier hierarchy (h1: 2.25rem, h2: 1.875rem, body: 1rem, caption: 0.875rem)

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | White bg, red bottom border | Navigation, logo, clear separation |
| Hero | Red→green gradient bg, centered text | Full visual impact, mission statement |
| Activities | Card grid on subtle background | Organized content, visual rhythm |
| Footer | Slate bg with red/green accents | Contact, social, clear closure |

## Elevation & Depth
- Card shadow: `0 4px 6px -1px rgba(0,0,0,0.08)`
- Subtle shadow: `0 1px 2px 0 rgba(0,0,0,0.05)`
- Border: 1px solid `oklch(0.88 0.01 0)` light / `oklch(0.22 0 0)` dark

## Spacing & Rhythm
6px base unit. Layouts use 12px, 24px, 36px, 48px gaps. Mobile-first, 2–3 column cards at breakpoints. Dense header, generous hero breathing room, moderate content density.

## Component Patterns
- Buttons: Primary (red bg, white text), Secondary (green outline), Tertiary (ghost)
- Cards: 4px border-radius, subtle shadow, hover lift effect
- Badges: Red/green with semantic meaning (active, inactive, alert)
- Forms: Green focus ring, clear error states

## Motion & Animation
- Smooth transition default: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- Card hover: subtle 2px upward transform
- Text gradient fade-in on page load

## Signature Detail
Red-to-green gradient text on hero headlines. Thematic iconography (droplet, heart, leaf). Bengali typography for organization name and key messaging. Medical precision meets humanitarian warmth.

## Constraints & Anti-patterns
- No shadow-only elevation (always use background contrast too)
- No gradient abuse; gradients reserved for hero and text accents
- No animations on scroll (respect prefers-reduced-motion)
- Bengali names honored with display font, never compromised for readability
