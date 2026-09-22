---
name: TicketLuxe Design Narrative
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  surface-main: '#FFFFFF'
  surface-alt: '#F8FAFC'
  text-on-dark: '#FFFFFF'
  accent-blue: '#0B57D0'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system is engineered for a premium, high-end ticketing experience that balances technical precision with luxury hospitality. The brand personality is sophisticated, exclusive, and hyper-modern, targeting an audience that values efficiency and aesthetic refinement. 

The aesthetic follows a **Modern Minimalist** approach with subtle **Technical** undertones. It leverages heavy whitespace, razor-sharp typography, and a restricted color palette to create an atmosphere of "quiet luxury." The interface should feel like a digital concierge—uncluttered, high-performance, and intuitively organized.

## Colors

The palette is anchored in a monochromatic foundation to maintain a premium feel. The primary color is a deep, modern navy-black used for high-contrast elements and primary actions. 

- **Primary:** A commanding Navy-Black (#0F172A) used for headers, primary buttons, and critical branding elements.
- **Secondary:** A neutral technical gray (#1F1F1F) for secondary text and icons.
- **Neutral/Background:** Pure White (#FFFFFF) serves as the primary canvas, while Light Gray (#F8FAFC) is used to differentiate content sections, such as Q&A areas or secondary cards.
- **Accents:** A precision blue (#0B57D0) is used sparingly for interactive states or subtle status indicators to maintain the technical edge of the Space Grotesk typeface.

## Typography

This design system utilizes **Space Grotesk** exclusively to achieve a cohesive, Swiss-inspired technical look. 

- **Headings:** Set in Bold (700) or Semi-Bold (600) weights with slightly tightened letter-spacing to give titles a compact, impactful presence.
- **Body:** Set in Regular (400) or Medium (500) for readability. The geometric nature of the font ensures clarity even at smaller sizes.
- **Labels:** Used for metadata, tags, and small captions. These should often be set in Medium with increased letter-spacing for better legibility in all-caps or small-scale applications.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to maintain the premium, editorial feel of a high-end magazine. 

- **Desktop:** A 12-column grid with a 1280px max-width. Large 40px external margins ensure the content feels "framed" and exclusive.
- **Mobile:** A fluid 4-column grid with 16px margins.
- **Rhythm:** An 8px base unit governs all padding and margins. Vertical rhythm is generous; use white space to separate distinct functional areas rather than lines where possible.

## Elevation & Depth

To maintain a "Modern Clean" look, this design system avoids heavy shadows. Depth is primarily communicated through **Tonal Layers** and **Low-Contrast Outlines**.

- **Level 0 (Base):** White (#FFFFFF) background.
- **Level 1 (Sub-sections):** Light Gray (#F8FAFC) surfaces with no borders.
- **Level 2 (Interactive Cards):** White surfaces with a very fine 1px border (#E2E8F0) and a subtle 4px "micro-shadow" (0 2px 4px rgba(15, 23, 42, 0.05)).
- **Overlays:** Modals use a high-opacity dark overlay (70% #0F172A) to bring focus to the content.

## Shapes

The shape language is defined by a "Pill-Shaped" hierarchy. While the overall layout is structured and grid-based, interactive elements use high corner radii to feel approachable and ergonomic.

- **Primary Actions:** Fully rounded (pill) buttons.
- **Containers/Cards:** Large 2rem (32px) corner radii for a soft, premium feel.
- **Input Fields:** 0.75rem (12px) roundedness to bridge the gap between the soft containers and pill buttons.

## Components

- **Buttons:** Primary buttons are pill-shaped with #0F172A backgrounds and White text. Secondary buttons should use a 1px #0F172A border with transparent backgrounds.
- **Inputs:** Clean, white backgrounds with a 1px #E2E8F0 border. On focus, the border transitions to #0F172A. Use Space Grotesk Medium for labels.
- **Cards:** White surfaces with 32px (rounded-lg) corners. Use the Light Gray (#F8FAFC) for the internal header or footer of the card to create internal hierarchy.
- **Chips/Tags:** Small, pill-shaped elements with #F8FAFC backgrounds and #0F172A text. 
- **Q&A/Accordion:** Use the Light Gray (#F8FAFC) for the collapsed state, expanding into a White surface to signify an "active" or "open" state.
- **Navigation:** Minimalist top bar with high-contrast text and no background shadow; use a subtle bottom border if needed for separation.