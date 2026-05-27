# Public Assets

This folder contains static assets served from the root of the application.

## Logo Assets

### Primary Wordmark
- **File:** `logo-wordmark.svg` (126KB, vector)
- **Format:** SVG (scalable vector graphics)
- **Usage:** Hero section, Footer, Full branding
- **Path:** `/logo-wordmark.svg`
- **Benefits:** Scales perfectly at any size, crisp at any resolution

### Wordmark with Orbit
- **File:** `logo-wordmark-orbit.png` (69KB)
- **Size:** Original resolution with orbital ring
- **Usage:** Alternative branding (currently unused)
- **Path:** `/logo-wordmark-orbit.png`

### Favicon
- **File:** `favicon.svg` (vector)
- **Format:** SVG with pixel art styling
- **Icon:** Cyan pixel heart
- **Usage:** Browser tab icon, bookmarks
- **Path:** `/favicon.svg`

## Usage in Components

### Importing in React/Vite:
```tsx
// Public assets are referenced from root
<img src="/logo-wordmark.png" alt="Logo" />
```

### Components:
- **PrimaryLogo** (`src/app/components/brand/PrimaryLogo.tsx`) - Uses `/logo-wordmark.png`
- **PixelHeart** (`src/app/components/brand/PixelHeart.tsx`) - Inline SVG component
- **Favicon** - Served from `/favicon.svg`

## File Sizes
- logo-wordmark.svg: 126KB ✅ Vector (scalable)
- logo-wordmark.png: 25KB ✅ Optimized backup
- logo-wordmark-orbit.png: 69KB ⚠️ Large (use sparingly)
- favicon.svg: <2KB ✅ Vector

## Notes
- All logos use `imageRendering: 'pixelated'` for crisp pixel art
- Logos are served from public folder for optimal Vite performance
- Original source files in `src/imports/` (archived)
