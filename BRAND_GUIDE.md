# Brand System Guide

## Logo Assets

### Primary Logo: "PRECIOUS ajilore" Wordmark
**File:** `public/logo-wordmark.svg` (126KB, vector SVG)

**Component:** `PrimaryLogo` from `src/app/components/brand/PrimaryLogo.tsx`

**Path:** `/logo-wordmark.svg` (served from public folder)

**Format:** SVG - scales perfectly at any size, crisp at all resolutions

**Usage:**
- Hero section / splash screens
- Footer branding
- Full portfolio branding moments
- Major page headers

**Animation:**
- Subtle pixel-style fade/slide on page load
- Gentle lift (2-3px) on hover with soft glow
- Shimmer effect across text on hover
- Orbit/ring element rotates slowly (wordmark text stays readable)

**Sizes:**
- `sm`: 120x120px
- `md`: 180x180px (default)
- `lg`: 240x240px
- `xl`: 320x320px

**Example:**
```tsx
import { PrimaryLogo } from "./components/brand/PrimaryLogo";

<PrimaryLogo size="xl" />
```

---

### Secondary Icon: Pixel Heart
**Component:** `PixelHeart` from `src/app/components/brand/PixelHeart.tsx`

**Usage:**
- Navbar compact icon
- Favicon (16x16, 32x32)
- Loading spinner/indicator
- Decorative UI accent (section headers, cards, buttons)
- Small collectible-style element

**Animation:**
- `pulse`: Heartbeat animation for loading states
- `pop`: Scale + rotate on hover with sparkle
- `none`: Static (default)

**Color:**
- Default: `#5FDBEB` (cyan)
- Customizable via `color` prop

**Example:**
```tsx
import { PixelHeart } from "./components/brand/PixelHeart";

// Loading state
<PixelHeart size={64} animate="pulse" />

// Decorative accent
<PixelHeart size={24} showSparkle />

// Interactive button icon
<PixelHeart size={16} animate="pop" />
```

---

## Brand Components

### LoadingScreen
**Component:** `LoadingScreen` from `src/app/components/brand/LoadingScreen.tsx`

**Usage:** Full-page loading state with pixel heart heartbeat pulse

**Example:**
```tsx
import { LoadingScreen } from "./components/brand/LoadingScreen";

{isLoading && <LoadingScreen />}
```

---

### Footer
**Component:** `Footer` from `src/app/components/brand/Footer.tsx`

**Usage:** Global footer with primary logo, quick links, social links

**Features:**
- Primary logo display
- Pixel heart accents on links
- Animated heartbeat on "Made with ❤️"
- Responsive grid layout

---

## Logo Placement Guidelines

### ✅ DO:
- Use PrimaryLogo in the hero section of the homepage
- Use PixelHeart as navbar icon with "Precious' World" text
- Use PixelHeart for loading states and spinners
- Use PixelHeart as subtle decorative accent on section headers
- Use PrimaryLogo in footer for brand reinforcement
- Keep animations subtle and professional
- Ensure logo contrast on all backgrounds

### ❌ DON'T:
- Spin or rotate the entire PrimaryLogo wordmark
- Use logos where they compete with main content
- Overuse PixelHeart decorations (use sparingly)
- Make PixelHeart feel childish or sticker-like
- Distort logo proportions
- Use low-quality or pixelated versions of logo images

---

## Color Palette

### Primary Brand Colors:
- **Cyan Heart:** `#5FDBEB` - Main brand accent
- **Dark Panel:** `#3A3A3A` - UI panels
- **Medium Gray:** `#2A2A2A` - Borders, secondary panels
- **Sky Blue:** `#87CEEB` - Background

### Zone Colors:
- **AI/ML:** `#9C7FD8` (purple)
- **Data:** `#6BA5D8` (blue)
- **Software:** `#6BAF7D` (green)
- **Design:** `#E89FC4` (pink)
- **Community:** `#E8C77D` (yellow)

---

## Typography

### Pixel Font:
The logo uses a pixelated Minecraft-style font. For consistency:
- Use `imageRendering: 'pixelated'` for all pixel art
- Use `textShadow` for readability on varied backgrounds
- Maintain strong contrast (white text on dark, dark text on light)

---

## Animation Principles

1. **Subtle & Professional** - Animations support the brand, not distract
2. **Game-Inspired** - Feel alive like a game UI, not overwhelming
3. **Performance** - Use CSS transforms, avoid layout thrashing
4. **Accessibility** - Respect `prefers-reduced-motion`

---

## File Structure

```
public/
├── logo-wordmark.svg          # Primary wordmark (126KB, vector)
├── logo-wordmark.png          # Primary wordmark PNG backup (25KB)
├── logo-wordmark-orbit.png    # Wordmark with orbit ring (69KB)
├── favicon.svg                # Pixel heart favicon (vector)
└── ASSETS_README.md           # Asset documentation

src/app/components/brand/
├── PrimaryLogo.tsx            # Main wordmark logo component
├── PixelHeart.tsx             # Secondary icon/heart (inline SVG)
├── LoadingScreen.tsx          # Loading state component
└── Footer.tsx                 # Global footer with branding
```

---

## Implementation Checklist

- [x] Create PrimaryLogo component
- [x] Create PixelHeart component
- [x] Update navbar to use PixelHeart icon
- [x] Update hero to use PrimaryLogo
- [x] Create LoadingScreen component
- [x] Create Footer component
- [x] Add pixel heart accents to section headers
- [x] Add footer to all pages
- [x] Create favicon from PixelHeart (SVG vector)
- [x] Move logo assets to public folder
- [x] Fix logo image paths for Vite
- [ ] Add loading states using LoadingScreen
- [ ] Update meta tags with branding
- [ ] Add favicon.svg reference to HTML head

---

## Future Enhancements

- [ ] Animated logo reveal on initial page load
- [ ] Pixel heart collectible animations on scroll
- [ ] Loading progress bar with pixel heart indicator
- [ ] Custom 404 page with logo + pixel heart
- [ ] Print-friendly logo variants for resume PDF
