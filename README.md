# 🎮 Precious' Portfolio World

An interactive, game-map inspired portfolio website showcasing work in AI/ML, software development, design, and community leadership.

![Portfolio Preview](https://img.shields.io/badge/React-18.3.1-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4.1.12-cyan) ![TypeScript](https://img.shields.io/badge/TypeScript-Latest-blue)

---

## ✨ Features

### 🗺️ Interactive Map Interface
- Five explorable zones representing different skill areas
- Clickable map markers with smooth animations
- Hover effects with glowing shadows
- Responsive positioning for all screen sizes

### 🎨 Cozy Game Aesthetic
- Pastel color palette inspired by Minecraft and pixel art
- Soft gradients and rounded UI elements
- Floating stars and ambient animations
- Game-inspired project levels and quest system

### 📱 Fully Responsive
- Desktop-first design with mobile optimization
- Hamburger menu for mobile navigation
- Touch-friendly interactive elements
- Adaptive text sizes and spacing

### 🚀 Smooth Animations
- Motion-powered (Framer Motion) interactions
- Scale and glow effects on hover
- Smooth page transitions
- Floating and bobbing animations

---

## 🎯 Portfolio Zones

### 1. 🧠 AI/ML Lab (Purple/Indigo)
Projects in artificial intelligence, machine learning, and research:
- Survival Analysis with MTLR
- Computer Vision Pipeline
- Neural network implementations
- Healthcare AI applications

### 2. 📊 Data Garden (Cyan/Blue)
Data science, analytics, and visualization work:
- Healthcare Data Dashboard
- Research Data Analysis
- Statistical modeling
- Interactive visualizations

### 3. 💻 Dev Workshop (Emerald/Teal)
Full-stack software development projects:
- Mobile Health App (Swift/SwiftUI)
- Full-Stack Web Platform (React/Node/Supabase)
- API development
- Database design

### 4. 🎨 Design Studio (Pink/Rose)
UX/UI design and human-computer interaction:
- Healthcare App Redesign
- Usability Evaluation Studies
- Figma prototypes
- User research

### 5. 👥 Community Hub (Amber/Orange)
Leadership, mentorship, and community impact:
- ColorStack UofA Leadership
- Tech Workshops & Mentorship
- Event planning
- Student community building

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4.1.12** - Styling
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icon library

### Build Tools
- **Vite 6.3.5** - Build tool and dev server
- **pnpm** - Package manager

### UI Components
- Custom-built interactive components
- Radix UI primitives for accessibility
- Motion-based animations

---

## 📁 Project Structure

```
src/
├── app/
│   ├── App.tsx                 # Main application component
│   └── components/
│       ├── MapZone.tsx         # Interactive map zone button
│       ├── ProjectModal.tsx    # Project detail modal
│       ├── Navigation.tsx      # Desktop navigation
│       ├── MobileNavigation.tsx # Mobile hamburger menu
│       ├── GuideCharacter.tsx  # Floating guide helper
│       └── FloatingStars.tsx   # Background animation
├── styles/
│   ├── index.css              # Main styles
│   ├── tailwind.css           # Tailwind config
│   ├── theme.css              # Theme tokens
│   └── fonts.css              # Font imports
└── imports/                   # Assets and resources
```

---

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--purple-primary: #9333ea;
--pink-accent: #ec4899;
--blue-accent: #3b82f6;

/* Zone Colors */
--ai-ml: linear-gradient(to-br, #a855f7, #4f46e5);
--data: linear-gradient(to-br, #22d3ee, #3b82f6);
--dev: linear-gradient(to-br, #34d399, #14b8a6);
--design: linear-gradient(to-br, #f472b6, #f43f5e);
--community: linear-gradient(to-br, #fbbf24, #f97316);

/* Background */
--bg-gradient: linear-gradient(to-br, #f3e8ff, #fdf2f8, #dbeafe);
```

### Typography
- **Hero**: 4xl → 8xl (responsive)
- **Section Headers**: 4xl → 5xl
- **Card Titles**: lg → xl
- **Body Text**: base → 2xl
- **Small Text**: xs → sm

### Spacing
- **Container Max Width**: 72rem (1152px)
- **Section Padding**: py-16 px-4
- **Card Padding**: p-6 → p-8
- **Gaps**: 2 → 6 (0.5rem → 1.5rem)

### Borders & Shadows
- **Border Radius**: full, 3xl, 2xl, xl
- **Shadows**: lg, xl, 2xl + custom glows
- **Borders**: 2px → 4px with opacity

---

## 🎮 Interactive Elements

### Map Zones
- Gradient backgrounds matching zone theme
- Yellow pulsing notification badge
- Icon with glass-effect container
- Tooltip on hover (desktop)
- Scale + glow animation

### Project Cards
- Zone-colored backgrounds
- Level indicator ("Level X Quest")
- Technology tags
- Click to open modal

### Modals
- Backdrop blur overlay
- Full project details
- Technology tags
- External links (demo + GitHub)
- Smooth scale animations

### Navigation
- Desktop: Floating pill at top center
- Mobile: Hamburger menu slide-in
- Smooth transitions
- Purple accent colors

---

## 📱 Responsive Breakpoints

```css
/* Mobile First */
Default: < 768px

/* Tablet */
md: ≥ 768px

/* Desktop */
lg: ≥ 1024px
```

### Mobile Optimizations
- Smaller zone markers and icons
- Hamburger navigation menu
- Touch-friendly tap targets (44x44px min)
- Hidden tooltips on mobile
- Simplified animations
- Adaptive text sizes

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
# (Note: Server already running in Figma Make)
```

### Development
The Vite dev server runs automatically. Changes are hot-reloaded in the preview.

---

## 🎯 Component Guide

### MapZone Component
```tsx
<MapZone
  title="AI/ML Lab"
  icon={Brain}
  description="Neural networks & research"
  color="bg-gradient-to-br from-purple-500 to-indigo-600"
  glowColor="#a855f7"
  position="top-12 left-24"
  onClick={handleClick}
/>
```

### ProjectModal Component
```tsx
<ProjectModal
  isOpen={isOpen}
  onClose={handleClose}
  project={projectData}
  zoneColor="bg-gradient-to-br from-purple-500 to-indigo-600"
/>
```

---

## 🎨 Customization

### Adding New Projects
Edit the `zones` array in `App.tsx`:

```tsx
{
  title: "Your Project",
  description: "Project description...",
  tags: ["Tag1", "Tag2"],
  level: 5,
  link: "https://...",
  github: "https://github.com/..."
}
```

### Changing Colors
Update zone colors in the `zones` array or create new color gradients using Tailwind classes.

### Modifying Animations
Adjust Motion parameters in components:
- `whileHover`: Hover state animations
- `whileTap`: Click animations
- `initial/animate`: Entry animations
- `transition`: Timing and easing

---

## 📖 Documentation

- **[STYLE_GUIDE.md](./STYLE_GUIDE.md)** - Complete visual design system
- Component props and types in TypeScript files
- Inline comments for complex logic

---

## 🌟 Key Features to Highlight

✅ **Professional yet playful** - Balances creativity with credibility  
✅ **Fully interactive** - Engaging user experience  
✅ **Mobile-responsive** - Works on all devices  
✅ **Smooth animations** - Polished micro-interactions  
✅ **Accessible** - Semantic HTML, keyboard navigation  
✅ **Performant** - Optimized with Vite and React  
✅ **Type-safe** - TypeScript for reliability  
✅ **Customizable** - Easy to update content  

---

## 🎓 Technical Highlights

- **Motion animations** for smooth interactions
- **Tailwind CSS 4** for modern styling
- **Component-based architecture** for maintainability
- **Responsive design** with mobile-first approach
- **TypeScript** for type safety
- **Modular structure** for easy customization
- **Glass morphism** and modern UI trends
- **Gradient backgrounds** for visual depth

---

## 🤝 Contributing

This is a personal portfolio project. However, if you find this design inspiring and want to create your own version:

1. Fork the repository
2. Customize the content to match your profile
3. Update colors, zones, and projects
4. Deploy to your preferred hosting platform

---

## 📄 License

This project is open source and available for personal use and learning.

---

## 🎯 Future Enhancements

Ideas for expansion:
- [ ] Add project filtering by technology
- [ ] Implement smooth scroll navigation
- [ ] Add project detail pages with more content
- [ ] Include blog/writing section
- [ ] Add dark mode toggle
- [ ] Integrate with CMS for easy updates
- [ ] Add analytics tracking
- [ ] Include testimonials section
- [ ] Add downloadable resume
- [ ] Create project showcase videos

---

## 🙏 Acknowledgments

- **Lucide React** for beautiful icons
- **Motion** for smooth animations
- **Tailwind CSS** for rapid styling
- **Minecraft** for cozy aesthetic inspiration
- **Figma Make** for the development platform

---

<div align="center">

**Built with 💜 by Precious**

*Software Developer | ML Researcher | Community Builder*

</div>
