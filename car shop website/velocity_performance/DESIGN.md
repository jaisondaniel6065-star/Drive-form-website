---
name: Velocity Performance
colors:
  surface: '#111411'
  surface-dim: '#111411'
  surface-bright: '#373a36'
  surface-container-lowest: '#0c0f0c'
  surface-container-low: '#191c19'
  surface-container: '#1d201d'
  surface-container-high: '#282b27'
  surface-container-highest: '#333632'
  on-surface: '#e1e3dd'
  on-surface-variant: '#e8bcb7'
  inverse-surface: '#e1e3dd'
  inverse-on-surface: '#2e312e'
  outline: '#ae8783'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4ab'
  primary: '#ffb4ab'
  on-primary: '#690005'
  primary-container: '#ff544a'
  on-primary-container: '#5c0004'
  inverse-primary: '#c00012'
  secondary: '#95ccff'
  on-secondary: '#003352'
  secondary-container: '#04a8ff'
  on-secondary-container: '#003a5d'
  tertiary: '#c6c6c6'
  on-tertiary: '#2f3131'
  tertiary-container: '#909191'
  on-tertiary-container: '#282a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ab'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#93000b'
  secondary-fixed: '#cde5ff'
  secondary-fixed-dim: '#95ccff'
  on-secondary-fixed: '#001d32'
  on-secondary-fixed-variant: '#004a75'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#111411'
  on-background: '#e1e3dd'
  surface-variant: '#333632'
typography:
  display-lg:
    fontFamily: Rajdhani
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Rajdhani
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Rajdhani
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Rajdhani
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  technical-mono:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  container-max: 1440px
---

## Brand & Style

This design system embodies the adrenaline and precision of high-end automotive engineering. It is crafted for enthusiasts who demand performance and aesthetics in equal measure. The visual language is **Aggressive Minimalism** mixed with **High-Contrast Boldness**, evoking the feeling of a supercar cockpit at night.

The brand personality is authoritative, technical, and unapologetically sporty. The UI must feel fast—using sharp lines, technical overlays, and a dark, atmospheric environment to let the metallic and vibrant accents pop. 

**Key Principles:**
- **Precision Engineering:** Every element should feel deliberate and machined.
- **Speed & Velocity:** Use italics and directional lines to imply forward motion.
- **Materiality:** Incorporate subtle carbon fiber textures and brushed metal finishes to provide tactile depth.

## Colors

The palette is anchored in **Carbon Black (#0D100D)**, providing a deep, high-contrast foundation that absorbs light and mimics automotive interiors.

- **Primary (Racing Red):** Used exclusively for critical calls to action, performance metrics, and "high-rev" states. It represents power and urgency.
- **Secondary (Electric Blue):** Utilized for technical information, interactive states, and "tech-mode" features like GPS or AR overlays.
- **Metallic Silver:** Used for borders, subtle dividers, and iconography to simulate aluminum or chrome hardware.
- **Surfaces:** Deep Grey (#1E1E1E) is used for containers to provide subtle separation from the pure black background without breaking the immersive dark environment.

## Typography

The typography system is a study in contrast between technical aggression and modern clarity. 

**Headlines:** Rajdhani Bold is the voice of the machine. It is squared, technical, and high-impact. Headlines should frequently use `italic` styling to reinforce the theme of speed.

**Body:** Montserrat provides the necessary balance, offering high legibility for product descriptions and technical specs.

**Usage Notes:**
- All H1-H3 headers should be uppercase.
- Technical data (SKUs, dimensions, performance stats) should use a monospaced font where possible to enhance the "engineer's dashboard" aesthetic.
- Tracking should be tight on display text but loose on small labels for a premium, airy feel.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop and a **Fluid Fluid** model on mobile. We utilize a strict 4px baseline grid to ensure mathematical precision in component sizing.

- **Desktop (1440px+):** 12-column grid with wide margins to create a focused, cinematic experience.
- **Tablet (768px - 1439px):** 8-column grid with 32px margins.
- **Mobile (< 767px):** 4-column grid. Vertically stacked content with aggressive horizontal padding.

**Layout Philosophy:** Use "empty" space strategically to focus on high-fidelity product imagery. Avoid cluttered layouts; instead, use large image-to-edge transitions that bleed off the screen, mimicking the wide-angle perspective of automotive photography.

## Elevation & Depth

Depth is conveyed through **Material Layering** rather than traditional shadows. In a dark-mode-first environment, light is used to define edges.

- **Tonal Tiers:** The background is Carbon Black (#0D100D). Primary containers sit on top in Deep Grey (#1E1E1E).
- **Hard Edges:** Avoid soft shadows. Instead, use 1px "rim light" borders (Metallic Silver at 10-20% opacity) on the top and left edges of components to simulate light catching a metal edge.
- **Glassmorphism:** Use high-intensity backdrop blurs (40px+) for overlays and navigation bars to maintain context of the underlying textures.
- **Textures:** Subtle carbon fiber pattern overlays should be applied to primary surface containers to provide a premium, tactile feel.

## Shapes

The shape language is **Sharp and Geometric**. To reflect the aerodynamic and structural rigidity of automotive parts, the design system utilizes 0px border radii for most primary elements.

- **Buttons & Inputs:** Hard 90-degree corners.
- **Containers:** Sharp corners.
- **Accents:** Use 45-degree angled cuts (chamfers) on the corners of cards or buttons to mimic machined components.
- **Exceptions:** Only use rounded shapes for elements that represent physical wheels or circular dials (e.g., color swatches or progress rings).

## Components

### Buttons
- **Primary:** Racing Red background, white uppercase text, sharp corners. On hover, a "glow" effect (red drop shadow) should activate.
- **Ghost:** Metallic Silver 1px border, transparent background. Text is Silver.

### Input Fields
- **Style:** Underline-only or 1px bordered boxes. Background should be slightly darker than the surface it sits on. Focus state is indicated by an Electric Blue bottom border.

### Chips / Tags
- Small, rectangular blocks with "Technical-Mono" typography. Used for categorizing parts (e.g., "CARBON FIBER", "V8 COMPATIBLE").

### Cards
- No shadows. Instead, use a subtle 1px border. The header area of a card should have a 45-degree chamfered corner on the top right to create a distinctive technical silhouette.

### Progress & Gauges
- Linear indicators should be used for inventory levels or performance specs. Use Electric Blue for "Optimal" states and Racing Red for "Limit" states.

### Lists
- Separated by thin, low-opacity Silver dividers. Each list item should have a subtle hover state that shifts the background to a slightly lighter grey.