# Portfolio World - Style Guide

## Design Philosophy
A playful, game-inspired portfolio that balances creativity with professionalism. Cozy Minecraft-style aesthetics meet modern web design.

---

## Color Palette

### Primary Colors
- **Purple Primary**: `#9333ea` (purple-600) - Main brand color
- **Pink Accent**: `#ec4899` (pink-600) - Secondary accent
- **Blue Accent**: `#3b82f6` (blue-600) - Tertiary accent

### Zone-Specific Colors
- **AI/ML Lab**: `from-purple-500 to-indigo-600` (#a855f7 → #4f46e5)
- **Data Garden**: `from-cyan-400 to-blue-500` (#22d3ee → #3b82f6)
- **Dev Workshop**: `from-emerald-400 to-teal-500` (#34d399 → #14b8a6)
- **Design Studio**: `from-pink-400 to-rose-500` (#f472b6 → #f43f5e)
- **Community Hub**: `from-amber-400 to-orange-500` (#fbbf24 → #f97316)

### Background Colors
- **Main Background**: `from-purple-100 via-pink-50 to-blue-100`
- **Card Backgrounds**: White with 60-90% opacity + backdrop blur
- **Overlay**: Black 60% opacity + backdrop blur

### Accent Colors
- **Yellow Highlight**: `#fbbf24` (yellow-400) - For badges, stars
- **White**: `#ffffff` - Borders, text on colored backgrounds
- **Gray**: `#374151` (gray-700) - Body text

---

## Typography

### Font Families
- **Headings**: System font stack (inherits from theme.css)
- **Body**: System font stack

### Font Sizes
- **Hero Title**: `text-6xl md:text-8xl` (4rem / 6rem)
- **Section Headings**: `text-4xl md:text-5xl` (2.25rem / 3rem)
- **Card Titles**: `text-lg` (1.125rem)
- **Body Text**: `text-xl md:text-2xl` (1.25rem / 1.5rem)
- **Small Text**: `text-sm` (0.875rem)
- **Tiny Text**: `text-xs` (0.75rem)

### Font Weights
- **Bold**: `font-bold` (700) - For headings and emphasis
- **Semibold**: `font-semibold` (600) - For labels
- **Medium**: `font-medium` (500) - For tags
- **Regular**: Default weight

---

## Components

### Buttons

#### Primary Button
```tsx
className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-shadow"
```

#### Secondary Button
```tsx
className="px-8 py-4 bg-white text-purple-600 font-bold rounded-full shadow-xl hover:shadow-2xl transition-shadow border-2 border-purple-200"
```

#### Icon Button
```tsx
className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
```

### Cards

#### Map Zone Card
- Gradient background matching zone color
- Rounded-3xl border radius
- 4px white border at 40% opacity
- Floating yellow badge indicator (top-right)
- Shadow-lg + glow on hover
- Scale and y-transform animations

#### Project Card
- Same styling as Map Zone
- Icon in white/30 background box
- Tag pills with white/20 background
- Clickable with hover lift effect

#### Modal/Dialog
- Colored gradient background
- Rounded-3xl with 4px white/40 border
- Backdrop blur overlay
- Scale + fade animations

### Navigation

#### Desktop Navigation
- Fixed at top center
- White/90 background + backdrop blur
- Rounded-full pill shape
- 2px purple-200 border
- Icon + text buttons

#### Mobile Navigation
- Hamburger menu button (top-right)
- Slide-in panel from right
- Stacked vertical buttons
- Same styling as desktop

---

## Icons

### Icon Library
Using **Lucide React** for all icons

### Zone Icons
- **AI/ML**: `Brain`
- **Data**: `Database`
- **Software**: `Code`
- **Design**: `Palette`
- **Community**: `Users`

### UI Icons
- **Map**: `Map`
- **Profile**: `User`
- **Email**: `Mail`
- **Document**: `FileText`
- **Sparkles**: `Sparkles`
- **Award**: `Award`
- **GitHub**: `Github`
- **External Link**: `ExternalLink`
- **Close**: `X`
- **Menu**: `Menu`
- **Chevron Down**: `ChevronDown`
- **Message**: `MessageCircle`

---

## Animations

### Motion Library
Using **Motion** (formerly Framer Motion) from `motion/react`

### Animation Patterns

#### Hover Effects
```tsx
whileHover={{ scale: 1.05, y: -8 }}
```

#### Tap Effects
```tsx
whileTap={{ scale: 0.95 }}
```

#### Entry Animations
```tsx
initial={{ opacity: 0, y: -50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
```

#### Floating/Bobbing
```tsx
animate={{ y: [0, -10, 0] }}
transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
```

#### Glow Effects
```tsx
whileHover={{
  boxShadow: `0 0 30px ${glowColor}, 0 0 60px ${glowColor}40`
}}
```

---

## Spacing

### Container Spacing
- **Max Width**: `max-w-6xl` (72rem / 1152px)
- **Section Padding**: `py-16 px-4`
- **Card Padding**: `p-6` or `p-8`

### Gap Spacing
- **Small Gap**: `gap-2` (0.5rem)
- **Medium Gap**: `gap-4` (1rem)
- **Large Gap**: `gap-6` (1.5rem)

---

## Borders & Shadows

### Border Radius
- **Full Round**: `rounded-full` - Buttons, badges
- **Large**: `rounded-3xl` - Cards, modals
- **Medium**: `rounded-2xl` - Icons, smaller elements
- **Small**: `rounded-xl` - Tags, tooltips

### Shadows
- **Small**: `shadow-lg`
- **Medium**: `shadow-xl`
- **Large**: `shadow-2xl`
- **Glow**: Custom box-shadow with zone color

### Borders
- **Thick Borders**: `border-4` for cards
- **Medium Borders**: `border-2` for navigation
- **Opacity**: Usually `border-white/40` or `border-white/20`

---

## Layout Patterns

### Hero Section
- Full viewport height: `min-h-screen`
- Centered content: `flex flex-col items-center justify-center`
- Gradient background
- Floating stars overlay

### Map Section
- Fixed container: `w-full max-w-6xl h-[600px]`
- Absolute positioned zones
- Background panel with glass effect
- SVG path decorations

### Grid Section
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Gap: `gap-6`
- Stagger animations on scroll

---

## Accessibility

### Interactive States
- Clear hover states with scale/color changes
- Focus states inherit from Tailwind defaults
- Sufficient color contrast (WCAG AA)

### Semantic HTML
- Proper heading hierarchy
- Button elements for interactions
- Alt text for icons (via aria-label where needed)

---

## Mobile Responsiveness

### Breakpoints
- **Mobile**: Default (< 768px)
- **Tablet**: `md:` (≥ 768px)
- **Desktop**: `lg:` (≥ 1024px)

### Mobile Adjustments
- Text sizes reduce on mobile (6xl → 8xl on desktop)
- Navigation switches to hamburger menu
- Map zones stack or simplify positioning
- Touch-friendly button sizes (min 44x44px)
- Reduced animation complexity

---

## Game-Inspired Elements

### Quest Levels
Display project difficulty as "Level X Quest" (1-5)

### Badges & Indicators
- Yellow pulsing dots for notifications
- Star/sparkle decorations
- Achievement-style icons

### Character/Guide
- Floating helper character (sparkle emoji)
- Speech bubble with tips
- Bobbing animation

### Map Elements
- Portal/marker styled zones
- Dotted path connectors (SVG)
- Glowing hover states
- Pixel-art inspired but polished

---

## Best Practices

1. **Consistency**: Use defined color zones for related content
2. **Hierarchy**: Maintain clear visual hierarchy with size/weight
3. **Performance**: Use CSS transforms for animations (not position)
4. **Accessibility**: Ensure sufficient contrast, keyboard navigation
5. **Responsiveness**: Test on mobile, tablet, desktop viewports
6. **Motion**: Respect `prefers-reduced-motion` where possible
7. **Loading**: Consider loading states for dynamic content

---

## Example Component Usage

```tsx
// Map Zone Button
<motion.button
  className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-6 shadow-lg border-4 border-white/40"
  whileHover={{ scale: 1.05, y: -8 }}
  whileTap={{ scale: 0.95 }}
>
  <div className="p-4 bg-white/30 rounded-2xl">
    <Brain className="w-8 h-8 text-white" />
  </div>
  <h3 className="font-bold text-white">AI/ML Lab</h3>
</motion.button>

// Project Tag
<span className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium text-white border-2 border-white/30">
  PyTorch
</span>

// Floating Element
<motion.div
  animate={{ y: [0, -10, 0] }}
  transition={{ duration: 2, repeat: Infinity }}
>
  ✨
</motion.div>
```

---

**Version**: 1.0
**Last Updated**: April 2026
