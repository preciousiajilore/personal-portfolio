# 🎨 Customization Guide

Quick reference for personalizing your Portfolio World.

---

## 🔄 Quick Updates

### Update Your Name and Info

**File**: `src/app/App.tsx`

```tsx
// Line ~186
<h1 className="...">
  Welcome to Precious' World  {/* ← Change your name here */}
</h1>

<p className="...">
  Explore my journey through AI/ML research, software development, design, and community impact.
  {/* ← Update your tagline */}
</p>
```

---

## 📁 Adding Projects

**File**: `src/app/App.tsx`

Find the `zones` array (~30-150) and add projects to any zone:

```tsx
{
  id: "ai-ml",
  title: "AI/ML Lab",
  // ... other properties
  projects: [
    {
      title: "Your New Project",
      description: "Detailed description of what you built and why...",
      tags: ["Python", "TensorFlow", "AWS"],
      level: 5,  // 1-5 difficulty
      link: "https://yourproject.com",  // optional
      github: "https://github.com/you/repo",  // optional
    },
    // ... other projects
  ],
}
```

---

## 🎨 Changing Colors

### Zone Colors

**File**: `src/app/App.tsx`

```tsx
const zones: ZoneData[] = [
  {
    id: "ai-ml",
    title: "AI/ML Lab",
    color: "bg-gradient-to-br from-purple-500 to-indigo-600",  // ← Change this
    glowColor: "#a855f7",  // ← And this for hover glow
    // ...
  },
];
```

### Available Tailwind Gradient Colors

```tsx
// Purple/Pink
"bg-gradient-to-br from-purple-400 to-pink-500"

// Blue/Cyan
"bg-gradient-to-br from-blue-400 to-cyan-500"

// Green/Teal
"bg-gradient-to-br from-green-400 to-teal-500"

// Orange/Red
"bg-gradient-to-br from-orange-400 to-red-500"

// Yellow/Amber
"bg-gradient-to-br from-yellow-400 to-amber-500"
```

### Background Gradient

**File**: `src/app/App.tsx` (Line ~174)

```tsx
<div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
  {/* Change the from/via/to colors */}
</div>
```

---

## 🗺️ Modifying Map Zones

### Add a New Zone

**File**: `src/app/App.tsx`

1. **Add to zones array**:

```tsx
{
  id: "new-zone",
  title: "New Zone",
  description: "Description here",
  color: "bg-gradient-to-br from-green-500 to-blue-600",
  glowColor: "#10b981",
  icon: YourIcon,  // Import from lucide-react
  projects: [/* your projects */],
}
```

2. **Add MapZone component** (after line ~234):

```tsx
<MapZone
  title={zones[5].title}  {/* Use correct index */}
  icon={zones[5].icon}
  description={zones[5].description}
  color={zones[5].color}
  glowColor={zones[5].glowColor}
  position="top-1/4 right-1/4"  {/* Position as needed */}
  onClick={() => handleZoneClick(zones[5])}
/>
```

### Zone Positioning

Use Tailwind absolute positioning classes:

```tsx
position="top-12 left-24"      // Top left
position="top-12 right-24"     // Top right
position="bottom-12 left-24"   // Bottom left
position="bottom-12 right-24"  // Bottom right
position="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"  // Center
```

---

## 🎯 Changing Icons

**File**: `src/app/App.tsx`

Import icons from Lucide React:

```tsx
import { 
  Brain,      // Current: AI/ML
  Database,   // Current: Data
  Code,       // Current: Software
  Palette,    // Current: Design
  Users,      // Current: Community
  
  // Other options:
  Rocket, Zap, Star, Trophy, Target, Cpu, Cloud,
  Book, Briefcase, Camera, Coffee, Heart, Music,
  // ... many more at https://lucide.dev
} from "lucide-react";
```

Then update in the zones array:

```tsx
{
  icon: Rocket,  // ← Change to your preferred icon
}
```

---

## ✏️ Updating Navigation

**Files**: 
- `src/app/components/Navigation.tsx` (Desktop)
- `src/app/components/MobileNavigation.tsx` (Mobile)

Add/remove navigation items:

```tsx
<button className="...">
  <YourIcon className="w-4 h-4 text-purple-600" />
  <span className="...">Your Link</span>
</button>
```

---

## 🎬 Tweaking Animations

### Hover Effects

**File**: Any component with `whileHover`

```tsx
whileHover={{ 
  scale: 1.05,  // Size increase (1.0 = normal)
  y: -8,        // Move up (negative) or down (positive)
}}
```

### Animation Speed

```tsx
transition={{ 
  duration: 0.8,  // Seconds
  delay: 0.5,     // Start delay
  repeat: Infinity,  // Loop forever
}}
```

### Floating Animation

**File**: `src/app/components/GuideCharacter.tsx`

```tsx
animate={{ y: [0, -10, 0] }}  // Bounce range
transition={{ 
  duration: 2,  // Speed
  repeat: Infinity 
}}
```

---

## 🌟 Customizing the Guide Character

**File**: `src/app/components/GuideCharacter.tsx`

Change the emoji or message:

```tsx
<span className="text-3xl">✨</span>  {/* ← Change emoji */}

// And the message:
<p className="...">Click a zone to explore!</p>  {/* ← Change message */}
```

Available emojis: ✨ 🚀 💜 🎮 🎯 🌟 💎 🔮 ⚡ 🎨

---

## 🎨 Adding a New Component

1. **Create the file**: `src/app/components/YourComponent.tsx`

2. **Component structure**:

```tsx
import { motion } from "motion/react";

interface YourComponentProps {
  title: string;
  // ... other props
}

export function YourComponent({ title }: YourComponentProps) {
  return (
    <motion.div
      className="..."
      whileHover={{ scale: 1.05 }}
    >
      {title}
    </motion.div>
  );
}
```

3. **Use in App.tsx**:

```tsx
import { YourComponent } from "./components/YourComponent";

// Inside JSX:
<YourComponent title="Hello" />
```

---

## 📱 Mobile Responsiveness

### Responsive Text Sizes

```tsx
className="text-base sm:text-lg md:text-xl lg:text-2xl"
//         mobile    tablet    desktop    large
```

### Responsive Spacing

```tsx
className="p-4 sm:p-6 md:p-8"  // Padding
className="gap-2 sm:gap-4 md:gap-6"  // Gap
className="mb-4 sm:mb-6 md:mb-8"  // Margin
```

### Hide/Show on Mobile

```tsx
className="hidden md:block"  // Hide on mobile, show on desktop
className="block md:hidden"  // Show on mobile, hide on desktop
```

---

## 🎯 Project Levels

Match levels to project complexity:

- **Level 1**: Simple projects, learning exercises
- **Level 2**: Small projects with basic features
- **Level 3**: Medium projects with multiple features
- **Level 4**: Complex projects with advanced functionality
- **Level 5**: Large-scale, production-ready applications

---

## 🔗 Adding Links

### Navigation Links

Make navigation buttons functional:

```tsx
<a 
  href="#projects"  // or external URL
  className="flex items-center gap-2 px-4 py-2 ..."
>
  <Icon className="w-4 h-4" />
  <span>Projects</span>
</a>
```

### Social Links

Add to the hero section:

```tsx
<div className="flex gap-4 mt-4">
  <a href="https://github.com/yourname" className="...">
    <Github className="w-6 h-6" />
  </a>
  <a href="https://linkedin.com/in/yourname" className="...">
    <Linkedin className="w-6 h-6" />
  </a>
  {/* etc */}
</div>
```

---

## 🎨 Typography Customization

**File**: `src/styles/theme.css`

Update base font styles if needed:

```css
h1, h2, h3 {
  /* Customize heading styles */
}

body {
  /* Customize body text */
}
```

---

## 🌈 Advanced: Custom Gradients

Create unique color combinations:

```tsx
// Two-color gradient
"bg-gradient-to-br from-purple-500 to-pink-500"

// Three-color gradient (via)
"bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500"

// Direction options
"bg-gradient-to-r"   // left to right
"bg-gradient-to-br"  // top-left to bottom-right
"bg-gradient-to-b"   // top to bottom
"bg-gradient-to-tr"  // bottom-left to top-right
```

---

## 💡 Tips

1. **Test on mobile** after making changes
2. **Keep colors consistent** within each zone
3. **Use 5-7 tags max** per project for readability
4. **Keep descriptions concise** but informative
5. **Maintain visual hierarchy** with font sizes
6. **Use animation sparingly** to avoid overwhelming users
7. **Test hover states** on both desktop and mobile

---

## 🐛 Troubleshooting

### Layout Issues
- Check Tailwind class spelling
- Verify responsive breakpoints (sm, md, lg)
- Inspect browser dev tools for CSS conflicts

### Animation Problems
- Ensure Motion is imported: `import { motion } from "motion/react"`
- Check transition properties for typos
- Test with reduced animation complexity first

### Component Not Showing
- Verify import path is correct
- Check component is exported with `export function`
- Ensure component is actually rendered in JSX

---

## 📚 Reference Links

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Motion**: https://motion.dev/docs
- **Lucide Icons**: https://lucide.dev
- **React Docs**: https://react.dev

---

## 🎉 Final Checklist

Before deploying:

- [ ] Updated all personal information (name, bio, etc.)
- [ ] Added your real projects with accurate descriptions
- [ ] Replaced placeholder links with real URLs
- [ ] Tested on mobile, tablet, and desktop
- [ ] Checked all animations work smoothly
- [ ] Verified all external links open correctly
- [ ] Proofread all text content
- [ ] Ensured images load properly (if added)
- [ ] Tested in multiple browsers
- [ ] Optimized performance (check console for errors)

---

**Happy customizing! 🎨**
