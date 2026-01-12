# Hari Mohan - Software Company Website

A modern, responsive website showcasing Hari Mohan's software engineering services, specializing in Frontend, Backend, and AI/ML solutions.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Built with Next.js 14 and TypeScript
- 🚀 Performance optimized with code-splitting and lazy loading
- 📱 Mobile-first responsive design
- 🎭 Smooth animations and transitions
- ♿ Accessibility focused (WCAG compliant)

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Services.tsx    # Services section
│   ├── Experience.tsx  # Experience section
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer component
└── public/             # Static assets
```

## Sections

1. **Hero**: Introduction and main CTA
2. **About**: Personal background and values
3. **Services**: Frontend, Backend, and AI/ML services
4. **Experience**: Professional work history
5. **Contact**: Contact information and social links

## Customization

Update the following files to customize content:
- `components/Hero.tsx` - Hero section content
- `components/About.tsx` - About section content
- `components/Services.tsx` - Services offered
- `components/Experience.tsx` - Work experience
- `components/Contact.tsx` - Contact information

## Deployment

This site can be deployed on:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## License

All rights reserved © 2024 Hari Mohan
