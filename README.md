# 14-2 Media - Creative Production & Visual Storytelling

A premium, cinematic website for 14-2 Media built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- ⚡ **Fast & Performant** - Built with Vite for instant HMR
- 🎨 **Beautiful Design** - Apple-inspired, minimal black and white aesthetic
- 🎬 **Smooth Animations** - Framer Motion animations and scroll-triggered effects
- 📱 **Fully Responsive** - Mobile-first design for all devices
- ♿ **Accessible** - WCAG compliant markup and interactions
- 🔒 **Environment Variables** - Secure configuration management
- 📊 **SEO Optimized** - Meta tags and semantic HTML

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing

## Project Structure

```
src/
├── components/        # Reusable components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── FeaturedWork.jsx
│   ├── CreativeProcess.jsx
│   ├── Testimonials.jsx
│   └── ContactCTA.jsx
├── pages/            # Page components
│   └── HomePage.jsx
├── hooks/            # Custom React hooks
│   └── useIntersectionObserver.js
├── config/           # Configuration files
│   └── env.js
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Environment Variables

Create a `.env` file with the following variables:

```
VITE_SITE_NAME=14-2 Media
VITE_CONTACT_EMAIL=contact@142media.com
VITE_PHONE=+21600000000
VITE_INSTAGRAM=https://instagram.com/142media
VITE_BEHANCE=https://behance.net/142media
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Build & Deployment

Build for production:
```bash
npm run build
```

The `dist/` folder will contain your production-ready build.

## Customization

### Colors & Styles
Edit `tailwind.config.js` to customize colors, fonts, and other design tokens.

### Content
Update component files in `src/components/` to change text, images, and structure.

### Animations
Modify Framer Motion configurations in component files to adjust animation timings and effects.

## License

All rights reserved © 2024 14-2 Media
