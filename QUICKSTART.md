# ⚡ Quick Start Guide - Tech Land Website

## Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd tech-land-website
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

---

## 🎬 What You'll See

1. **Hero Section** - Particle network animation with fade-in text
2. **Birth Story** - Terminal typing effect with logo formation
3. **Projects** - Full-screen project showcases with animated stats
4. **Tech Stack** - Layered technology reveal with hover effects
5. **Build Timeline** - Horizontal scroll process visualization
6. **Final CTA** - Interactive button with ripple effects

---

## 📦 Deploy to Vercel (1-Click)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Done! ✅

---

## 🎨 Quick Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
'tech-blue': '#00d4ff',    // Your primary color
'tech-purple': '#7c3aed',  // Your secondary color
```

### Change Company Name
Edit `components/` files and replace "Tech Land" with your brand

### Adjust Animation Speed
In component files, change:
```typescript
duration: 0.8  // Higher = slower, Lower = faster
```

---

## 📱 Mobile Responsive

All sections are fully responsive:
- Particle count reduces on mobile
- Text sizes adapt
- Grids stack vertically
- Horizontal scroll works with touch

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- -p 3001
```

**Build fails?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Animations not working?**
- Check browser console for errors
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Try hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

## 📚 Next Steps

- Read `README.md` for full documentation
- Check `IMPLEMENTATION_GUIDE.md` for deep dive into animations
- Customize colors, fonts, and content
- Add your own sections
- Deploy to production

---

**Need Help?**
- Check the documentation files
- All code is commented
- Each component is self-contained

Enjoy building with Tech Land! 🚀
