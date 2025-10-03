# Imarticus MyCaptain Clone - Frontend

A **pixel-perfect** clone of the top 50% of the Imarticus MyCaptain Digital Marketing Program page, built with Vite + React + Bootstrap 5.

## 🚀 Technologies Used

- **Vite** - Fast React development
- **React 18+** - Functional components with hooks
- **Bootstrap 5.3** - CSS framework
- **React Bootstrap** - Bootstrap components for React
- **React Icons** - Icon library
- **Poppins Font** - Google Fonts

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Navigate to the project directory:**

   ```bash
   cd Frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
Frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.css
│   │   ├── KeyHighlights/
│   │   │   ├── KeyHighlights.jsx
│   │   │   ├── HighlightCard.jsx
│   │   │   └── KeyHighlights.css
│   │   ├── Collaboration/
│   │   │   ├── Collaboration.jsx
│   │   │   └── Collaboration.css
│   │   ├── HiringPartners/
│   │   │   ├── HiringPartners.jsx
│   │   │   └── HiringPartners.css
│   │   └── Curriculum/
│   │       ├── Curriculum.jsx
│   │       └── Curriculum.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Sections Implemented

### ✅ 1. Navigation Header

- Sticky navigation with logo
- Responsive hamburger menu
- Smooth animations

### ✅ 2. Hero Section

- Two-column layout
- Program information
- Info cards (Next Batch, Available Seats, Experts)
- Rating and learner count

### ✅ 3. Key Highlights

- 4-card grid layout
- Statistics cards with hover effects
- Fully responsive

### ✅ 4. Collaboration Section

- Company logos
- Grayscale hover effects
- Responsive grid

### ✅ 5. Hiring Partners

- 12-logo grid (6x2)
- Hover animations
- Responsive on all devices

### ✅ 6. Program Curriculum

- Bootstrap Accordion
- 4 modules with detailed topics
- Custom styling with active states

## 🎯 Features

- ✅ Pixel-perfect design matching original site
- ✅ 100% responsive on all devices
- ✅ Smooth animations and transitions
- ✅ Optimized performance
- ✅ Clean component architecture
- ✅ Bootstrap 5 integration
- ✅ Custom CSS variables for theming
- ✅ Accessible design

## 📱 Responsive Breakpoints

- **xs**: < 576px (Mobile phones)
- **sm**: ≥ 576px (Large phones)
- **md**: ≥ 768px (Tablets)
- **lg**: ≥ 992px (Desktops)
- **xl**: ≥ 1200px (Large desktops)
- **xxl**: ≥ 1400px (Extra large)

## 🎨 Color Palette

```css
/* Primary Colors */
--primary-blue: #4A90E2
--primary-dark: #1a1a1a
--primary-white: #FFFFFF

/* Text Colors */
--text-dark: #333333
--text-medium: #666666
--text-light: #999999

/* Background Colors */
--bg-white: #FFFFFF
--bg-light-gray: #F8F9FA
```

## 🏗️ Build Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Production Build
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

## 🔍 Testing Checklist

- [x] Desktop responsiveness (1920px)
- [x] Tablet responsiveness (768px)
- [x] Mobile responsiveness (375px)
- [x] All hover effects working
- [x] Smooth animations
- [x] No console errors
- [x] Proper image loading
- [x] Accordion functionality
- [x] Navigation menu working

## 📝 Notes

- All images are loaded from the original Imarticus CDN
- Font family: Poppins (Google Fonts)
- All spacing and typography match the original design
- Hover effects replicated exactly
- Mobile-first responsive approach

## 👨‍💻 Author

Built with ❤️ using Vite + React + Bootstrap

## 📄 License

This is a learning project for educational purposes.

---

**Original Website**: https://imarticus.org/mycaptain-digital-marketing-program/
