# Urologie Wolfratshausen Landing Page

An Astro + Tailwind CSS landing page recreation of www.urologie-wor.de

## Project Structure

```
urologie-landing/
├── src/
│   └── pages/
│       └── index.astro         # Main landing page
├── public/                     # Static assets
├── astro.config.mjs           # Astro configuration
├── tailwind.config.mjs        # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:4321`

### Build for Production

Build the static site:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Features

This landing page includes:

- ✅ Responsive design with Tailwind CSS
- ✅ Sticky navigation header
- ✅ Hero section with doctor introduction
- ✅ Three-column information section
- ✅ Services overview grid (8 service cards)
- ✅ Special topics section with cards
- ✅ Practice hygiene information
- ✅ Comprehensive footer with contact info and office hours
- ✅ Fixed "Online Reception" call-to-action button
- ✅ Back-to-top button
- ✅ Custom color scheme matching the original site

## Customization

### Colors

The color scheme is defined in `tailwind.config.mjs`:

- **Primary (Blue)**: `#7EC4DB`
- **Accent (Orange)**: `#F7931E`

You can modify these colors to match your needs.

### Content

All content is in `src/pages/index.astro`. Simply edit the HTML to update text, add images, or modify sections.

### Images

To add actual images:

1. Place images in the `public/` folder
2. Reference them in the HTML like: `<img src="/image-name.jpg" alt="Description">`

## Technologies Used

- [Astro](https://astro.build/) - Modern static site builder
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- TypeScript - Type safety

## License

This is a recreation for demonstration purposes.
