# Agencja Promocyjna Kaczki Katastrofy

A playful, modern promotional website for Katarzyna Domańska's book promotion agency specializing in children's books.

## Project Overview

This website features a whimsical "paper-stack" design with playful paper sheet elements, a duck mascot throughout, and a delightful post-it note contact form. The site is fully bilingual (Polish and English) with mobile-optimized navigation and smooth animations.

## Features

### Design & UX
- **Playful Paper-Stack Design**: Paper sheet elements with subtle rotations and shadows
- **Duck Mascot**: "Kaczka Katastrofa" mascot appears throughout the site
- **Post-it Note Contact Form**: Styled like a yellow sticky note with validation
- **Smooth Animations**: Logo spins on click, paper sheets lift on hover
- **Mobile-Optimized**: Auto-hide header on mobile when scrolling down
- **Responsive**: Perfect experience on all devices (desktop, tablet, mobile)

### Technical Features
- **Fully Bilingual**: Polish (PL) and English (EN) versions
- **SEO Optimized**: Comprehensive meta tags, structured data, sitemap, and robots.txt
- **Local Fonts**: No external dependencies - all fonts hosted locally
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Contact Form Validation**: Real-time email validation with error messages
- **Performance**: Hardware-accelerated animations, lazy loading, optimized assets

## File Structure

```text
/
├── index.html              # Polish version (main)
├── en/
│   ├── index.html          # English version
│   └── src/
│       └── js/
│           └── script.js   # English JS
├── src/                    # Source code directory
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   └── js/
│       └── script.js       # Main JavaScript
├── assets/                  # Website assets
│   ├── logos/              # Company logos
│   ├── images/             # Site images
│   ├── icons/              # Service & social icons
│   ├── events/             # Event carousel SVGs
│   ├── fonts/              # Local font files
│   │   ├── CrimsonText/    # Serif font (headings)
│   └── source-sans-pro/    # Sans-serif font (body)
├── design/                 # Design resources
│   ├── logos/              # Logo design variations
│   ├── source-images/      # Original artwork
│   └── notes/              # Design brief screenshots
├── robots.txt              # Search engine rules
├── sitemap.xml             # SEO sitemap
└── README.md               # This file
```

## Setup and Customization

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/herdir/kaczki-katastrofy.git
   cd kaczki-katastrofy
   ```

2. **Open in browser**:
   - Simply open `index.html` in your browser for Polish version
   - Or open `en/index.html` for English version
   - No build step required!

3. **Customize**:
   - Edit `index.html` and `en/index.html` for content
   - Modify `src/css/style.css` for styling
   - Update `src/js/script.js` for functionality

### Design System

**Colors**:
- Primary: `#FFD43B` (Bright Yellow)
- Secondary: `#FF8C00` (Dark Orange)
- Accent: `#FFA500` (Orange)
- Text: `#2C2C2C` (Dark Gray)
- Background: `#FFFEF7` (Cream White)

**Typography**:
- Georgia (Heading, Body, Accent)
- All fonts loaded locally in `assets/fonts/`

### Key Files

- `index.html` - Main Polish page
- `en/index.html` - English version
- `src/css/style.css` - All styling
- `src/js/script.js` - Interactive features

## Browser Compatibility

✅ **Modern Browsers**:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## Performance

- **Local Fonts**: No Google Fonts or external dependencies
- **Optimized**: Minimal CSS/JS footprint
- **Fast Loading**: Hardware-accelerated animations
- **Lazy Loading**: Images load on demand
- **Mobile-First**: Responsive design optimized for all devices

## SEO & Accessibility

- **SEO Optimized**: Meta tags, structured data, sitemap.xml
- **Multilingual**: Proper hreflang tags for PL/EN
- **Accessibility**: ARIA labels, semantic HTML
- **Spam Protection**: Email obfuscation, robots.txt

## Recent Updates

### 2025-01-27
- 🎨 Complete playful redesign with paper-stack theme
- 🌍 Full bilingual support (Polish/English)
- 📱 Mobile header auto-hide behavior
- 📧 Working contact form with validation
- ✅ SEO optimization (robots.txt, sitemap.xml)
- 🎯 Local fonts implementation (no external deps)

## Contributing

This is a private project for Kaczki Katastrofy promotion agency.

## License

This project uses only open-source components and techniques.

---

**Agencja Promocyjna Kaczki Katastrofy** - Katarzyna Domańska  
Created: August 31, 2025 | Last Updated: January 27, 2025
