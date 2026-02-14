# Tech Land - Cinematic SaaS Website

A premium, animation-driven SaaS startup website built with Next.js, featuring scroll-based storytelling and stunning visual effects.

## 🌟 Features

- **Cinematic Storytelling**: Each section tells a story through scroll-driven animations
- **Particle System**: Interactive particle network in the hero section
- **Terminal Animation**: Realistic terminal typing effect in the origin story
- **Scroll-Triggered Animations**: GSAP ScrollTrigger for smooth, performance-optimized animations
- **Counter Animations**: Auto-counting statistics with Framer Motion
- **Horizontal Scroll**: Timeline section with horizontal scroll parallax
- **Ripple Effects**: Interactive button hover effects
- **Responsive Design**: Mobile-first approach with full responsive support
- **Performance Optimized**: Dynamic imports and code splitting for fast load times

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - React animation library
- **GSAP** - Professional-grade animation engine
- **ScrollTrigger** - Scroll-based animation plugin

### Design
- **Orbitron** - Display font for futuristic headings
- **Inter** - Body text for readability
- **Custom color palette** - Tech-themed blue/purple gradient scheme

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub repository
2. Import project in Vercel
3. Deploy with one click

```bash
npm run build
npm start
```

### Build for Production

```bash
npm run build
```

The optimized production build will be in `.next/` directory.

## 📁 Project Structure

```
tech-land-website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page orchestrating all sections
│   └── globals.css         # Global styles and animations
├── components/
│   ├── HeroSection.tsx           # Particle animation intro
│   ├── BirthOfTechLand.tsx       # Terminal animation & logo
│   ├── ProjectsSection.tsx       # Story-mode project showcases
│   ├── TechStackSection.tsx      # Layered tech stack reveal
│   ├── BuildTimelineSection.tsx  # Horizontal scroll timeline
│   └── FinalCTASection.tsx       # CTA with ripple effects
├── public/                 # Static assets
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── next.config.js        # Next.js configuration
```

## 🎨 Animation Details

### Hero Section (Particle System)
- Canvas-based particle network
- Dynamic connections between particles
- Smooth fade-in text sequence
- Responsive to viewport size

### Terminal Animation
- Sequential line typing effect
- Blinking cursor
- Code background overlay
- Logo particle formation

### Projects Section
- Full-screen story cards
- Animated counters
- Slide-in mockups
- Progress bar animations
- Simulated API call visualizations

### Tech Stack
- Layer-by-layer reveal
- Directional slide animations (left, right, top, bottom)
- Hover tooltips
- Pulsing glow effects
- Central connection hub

### Timeline
- Horizontal scroll parallax
- Pin effect for extended scrolling
- Sequential card reveals
- Arrow connectors

### Final CTA
- Ripple effect on hover
- Particle burst animation
- Gradient button glow
- Floating stats

## 🎯 Performance Optimizations

1. **Dynamic Imports**: Heavy animation components are lazy-loaded
2. **Code Splitting**: Each section is a separate chunk
3. **SSR Disabled**: Client-only components marked with `'use client'`
4. **Scroll Optimization**: IntersectionObserver for efficient visibility detection
5. **Animation Cleanup**: Proper cleanup of GSAP and animation frames

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  'tech-dark': '#0a0a0f',      // Main background
  'tech-darker': '#050508',    // Darker background
  'tech-blue': '#00d4ff',      // Primary accent
  'tech-purple': '#7c3aed',    // Secondary accent
  'tech-pink': '#ec4899',      // Tertiary accent
}
```

### Fonts
Update in `app/layout.tsx` and `tailwind.config.js`

### Animation Timing
Adjust durations in component files:
- Framer Motion: `duration` prop
- GSAP: `duration` parameter

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Animation Performance
- Reduce particle count in HeroSection
- Increase animation durations for slower devices
- Disable some effects on mobile

### GSAP ScrollTrigger Issues
- Ensure `gsap.registerPlugin(ScrollTrigger)` is wrapped in client-side check
- Clean up ScrollTrigger instances in useEffect cleanup

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback:
- Email: hello@techland.dev
- Website: [techland.dev](https://techland.dev)

---

Built with ❤️ by Tech Land
