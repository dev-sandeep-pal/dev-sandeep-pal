# Sandeep Pal — Developer Portfolio

A single-page portfolio for Sandeep Pal, Lead Software Engineer, built with vanilla HTML/CSS/JS and Tailwind CSS via CDN. No build step, no framework — deploys as static files.

## Structure

```
index.html      Semantic layout and content (hero, skills, experience, projects, contact)
style.css       Theme variables, animations, glassmorphism/glow effects, layout
script.js       Interactivity: typewriter, nav scroll state, mobile menu, skills filter,
                timeline accordion, cursor-tracking card shadow, scroll reveal, contact form
profile.jpeg    Hero avatar photo
```

## Features

- Dark, neon-accented theme (violet / cyan / emerald) with a subtle hex-pattern background texture
- Typewriter hero subheading and animated metric badges
- Filterable skills grid (GenAI, Backend, Frontend & Cloud, Databases, Messaging & Integration, Security)
- Expandable experience timeline (accordion)
- Cursor-tracking shadow effect on card surfaces (project cards, code card, contact panel)
- Scroll-reveal animations, dynamic navbar opacity, responsive mobile nav
- Placeholder contact form (client-side only — no backend wired up)

## Running locally

No build step required. Open `index.html` directly in a browser, or serve the folder with any static server, e.g.:

```
npx serve .
```

## Deployment (Vercel)

This folder deploys as-is with zero configuration:

```
vercel
```

or drag-and-drop the folder into the Vercel dashboard. `index.html` is served as the site root.

## Customization

- **Colors / fonts**: edit the `tailwind.config` block in `index.html` and the CSS custom properties at the top of `style.css`.
- **Content**: hero copy, skills, experience entries, and project cards are plain markup in `index.html` — update text/links directly.
- **Contact links**: update the email, LinkedIn, and GitHub anchors in the footer section of `index.html`.
