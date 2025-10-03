# 🚀 QUICK START GUIDE - Imarticus Clone

## Step-by-Step Setup Instructions

### 1️⃣ Install Dependencies

Open your terminal in the `Frontend` folder and run:

```bash
npm install
```

This will install:

- React 18.2.0
- React DOM 18.2.0
- Bootstrap 5.3.2
- React Bootstrap 2.9.1
- React Icons 4.12.0
- React Router DOM 6.20.0
- Vite 5.0.8

### 2️⃣ Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

### 3️⃣ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### 4️⃣ Preview Production Build

```bash
npm run preview
```

---

## 📋 What's Included

✅ **6 Main Sections:**

1. **Navbar** - Sticky navigation with responsive menu
2. **Hero** - Main banner with program info cards
3. **Key Highlights** - 4 statistics cards
4. **Collaboration** - Partner company logos
5. **Hiring Partners** - 12-logo grid
6. **Curriculum** - Accordion with 4 modules

✅ **Features:**

- Pixel-perfect design
- 100% responsive
- Smooth animations
- Bootstrap 5 components
- Custom CSS styling
- Optimized performance

---

## 🎨 Design Specifications

### Colors Used:

- Primary Blue: `#4A90E2`
- Primary Dark: `#1a1a1a`
- Text Dark: `#333333`
- Text Medium: `#666666`
- Background Light: `#F8F9FA`

### Typography:

- Font: **Poppins** (Google Fonts)
- H1: 52px / 700 weight
- H2: 36px / 700 weight
- Body: 16px / 400 weight

### Responsive Breakpoints:

- Mobile: < 576px
- Tablet: 768px - 991px
- Desktop: > 992px

---

## 🐛 Troubleshooting

### Issue: Port already in use

**Solution:** Change the port in `vite.config.js` or kill the process using port 5173

### Issue: Module not found

**Solution:** Run `npm install` again

### Issue: Images not loading

**Solution:** Check internet connection (images load from Imarticus CDN)

---

## 📱 Testing on Different Devices

### Desktop Testing (Chrome DevTools):

1. Press F12
2. Click device toolbar icon
3. Select "Responsive"
4. Test at: 1920px, 1366px, 1024px

### Mobile Testing:

1. Press F12
2. Select device: iPhone 12 Pro (390px)
3. Test scrolling and interactions

### Tablet Testing:

1. Select device: iPad (768px)
2. Verify 2-column layouts

---

## 🚀 Deployment Options

### Vercel (Recommended):

```bash
npm install -g vercel
vercel
```

### Netlify:

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages:

1. Add to `vite.config.js`:
   ```js
   base: "/repository-name/";
   ```
2. Build: `npm run build`
3. Deploy `dist` folder

---

## 📊 Performance Checklist

- [x] Lazy loading ready
- [x] Optimized images (WebP format)
- [x] Minified CSS/JS in production
- [x] Fast initial load time
- [x] Smooth 60fps animations
- [x] No memory leaks

---

## 🎯 Next Steps (Optional Enhancements)

1. Add form validation
2. Implement dark mode
3. Add loading states
4. Add testimonials section
5. Create footer component
6. Add contact form
7. Implement analytics
8. Add SEO meta tags

---

## 📞 Support

If you encounter any issues:

1. Check the README.md
2. Verify all dependencies are installed
3. Clear node_modules and reinstall
4. Check browser console for errors

---

**Happy Coding! 🎉**
