# Agencja Promocyjna Kaczki Katastrofy

A one-page responsive website for Katarzyna Domańska's book promotion agency specializing in children's books.

## Project Overview

This website is designed as a scrollable one-pager with internal navigation links that jump to different sections. Each section is styled as a CSS block. The background resembles lined pages of a book with a parallax scrolling effect.

## Features

- Responsive design that works across all devices and browsers
- Internal navigation with smooth scrolling
- Parallax scrolling effect
- Book page-like design with lined paper background
- SEO optimized with proper meta tags and structured data
- Accessibility compliant
- Spam protection for contact information
- Language toggle (PL | EN)
- Flexbox layout for service cards and contact boxes
- Hardware-accelerated animations for smooth performance

## File Structure

```text
/
├── index.html          # Main HTML file
├── src/                # Source code directory
│   ├── css/            # CSS styles
│   │   └── style.css   # Main stylesheet
│   └── js/             # JavaScript files
│       └── script.js   # Main JavaScript functionality
├── assets/             # Directory for website assets
│   ├── logo.svg        # Company logo
│   ├── header-bg.png   # Header background image
│   ├── favicon.ico     # Site favicon
│   ├── og-image.jpg    # Open Graph image
│   ├── about-duck.png  # About section image
│   ├── service-icon*.png # Service icons
│   ├── social-icon.png # Social media icon
│   └── events/         # Event carousel images
│       └── event*.svg  # Event images
├── design/             # Design assets and resources
│   ├── logos/          # Logo variations and designs
│   ├── source-images/  # Original source images
│   └── notes/          # Design notes and screenshots
├── robots.txt          # Rules for web crawlers
└── README.md           # Project documentation
```

## Setup and Customization

### How to Use

1. Replace placeholder files in the `assets` directory with actual files:
   - `logo.svg`: Your company logo
   - `background-lines.png`: Background texture for the page
   - `favicon.ico`: Website favicon
   - `og-image.jpg`: Image for social media sharing

2. Customize colors and fonts in `style.css`:
   - Update the CSS variables in the `:root` selector to match your brand colors
   - Replace font definitions as needed

3. Update content in `index.html`:
   - Replace placeholder text with your actual content
   - Update SEO meta tags and structured data with your information
   - Add your social media links in the footer section

### Squarespace Integration

This website is designed to be easily imported into Squarespace:

1. Download all files from this repository
2. Go to your Squarespace dashboard
3. Navigate to Design > Custom CSS
4. Copy the contents of `style.css` into the Custom CSS editor
5. For HTML/JavaScript sections, create Code Blocks in Squarespace and paste the relevant content

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## Performance Optimization

- Minimal external dependencies
- Optimized images (replace placeholders with optimized versions)
- Lazy loading for images
- CSS and JavaScript structured for performance

## Security Features

- Contact information obfuscation to reduce spam
- Robots.txt configured to block spam bots
- No external dependencies that could introduce vulnerabilities

## License

This project uses only open-source components and techniques.

---

Created on August 31, 2025
