# Design Brief — Naysha

**Purpose**: Warm AI wellness companion with social DM management. Users seek care, affirmation, and organized communication. Design must feel human, approachable, not clinical.

**Tone**: Feminine, nurturing, editorial. Avoids cold wellness clichés (flat minimalism, generic meditation aesthetics). Communicates: "I care about you."

**Differentiation**: Warm peachy-pink palette + elegant serif display font (Fraunces) + humanist body typeface (Figtree) = "luxury wellness friend" vs. generic competitor apps.

## Color Palette

| Role | OKLCH | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Primary | 0.65 0.14 25 | Peachy-pink | Warm rose | CTAs, highlights, mood indicators |
| Secondary | 0.7 0.08 142 | Soft sage | Muted sage | Accents, secondary actions |
| Accent | 0.68 0.12 20 | Coral-rose | Warm coral | Emphasis, hover states |
| Background | 0.98 0.01 62 | Warm cream | Dark charcoal | Page canvas |
| Foreground | 0.25 0.02 28 | Deep taupe | Soft white | Body text |
| Muted | 0.92 0.01 62 | Off-white | Card layer | Inactive states, borders |
| Destructive | 0.55 0.22 25 | Red-orange | Soft red | Danger, delete actions |

## Typography

| Tier | Font | Usage | Weight | Size |
|------|------|-------|--------|------|
| Display | Fraunces | Headlines, "Naysha" brand | 400–700 | 24–32px |
| Body | Figtree | Copy, labels, UI text | 400–600 | 14–16px |
| Mono | GeistMono | Code, data, mood stats | 400–600 | 12–14px |

## Structural Zones

| Zone | Treatment | Dark Mode | Purpose |
|------|-----------|-----------|---------|
| Header | Bg-card, border-b soft | Same, elevated | Brand + navigation |
| Content | Bg-background, cards layered | Dark charcoal + cards | Main flow, breathing room |
| Bottom Nav | Bg-card, border-t soft | Same, elevated | Tab navigation (Home, DM, Trends, Profile) |
| Card/Modal | Bg-card, shadow-subtle | Lighter card layer | Content containers |

## Component Patterns

- **Buttons**: Primary (peachy fill) / secondary (sage outline) / ghost (text-only)
- **Cards**: Rounded-lg (12px), soft shadow, ample padding (1.25rem)
- **Tags/Badges**: Soft background (muted/20), colored text, rounded-full
- **Inputs**: Subtle border (border-muted), focus ring (ring primary)
- **Modals/Dialogs**: Overlay + card, positioned center/bottom on mobile

## Motion & Interactions

- **Entrance**: fade-in 0.3s ease-out on route load, slide-up 0.3s for cards
- **Button hover**: Opacity +10%, subtle scale (1.02)
- **Mood selection**: Scale + glow on selection
- **DM suggestions**: Stagger reveal left-to-right
- **Transition default**: All 0.3s cubic-bezier(0.4, 0, 0.2, 1)

## Spacing & Rhythm

- **Density**: Ample whitespace; 1.25rem card padding, 1rem gaps
- **Hierarchy**: Breathing room between sections; visual separation via shadow/border, not just color
- **Mobile-first**: sm (640px), md (768px), lg (1024px) breakpoints

## Signature Detail

**Warm glow accent**: Peachy-tinted shadow (shadow-warm) on primary CTAs and mood cards creates warmth without heaviness. Reinforces "care" in every interaction.

## Constraints

- No harsh angles; no full-width backgrounds (leave breathing room)
- Max width 1200px on desktop (productivity/focus)
- Labels in English + Hinglish where possible
- Dark mode default for evening wellness check-ins; light mode available
- No generic AI purple; warm palette throughout

