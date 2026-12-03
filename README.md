# Khin Soe Thwel — Glass portfolio

A single-page developer portfolio built with plain HTML, CSS and JavaScript, with GSAP 3.15.1 and ScrollTrigger. The light theme uses milky white, frosted glass, sage green and warm taupe; an optional dark glass theme is included.

## Project location

D:\Mine\khin-soe-thwel-portfolio

This redesign updates the existing portfolio folder. Its hosted version was not updated because the source-sync action was declined.

## Open the finished portfolio

Open **dist/index.html** in a modern browser. Everything needed to view it is already included in dist; installation and a build step are not required.

For a local HTTP preview, open a terminal in this project folder and run:

    npm start

Then visit http://127.0.0.1:4173.

## Files to edit

- dist/index.html — biography, section content, project previews, skills, contact fields.
- dist/styles.css — design tokens, glass surfaces, light/dark themes, layout and breakpoints.
- dist/script.js — theme persistence, navigation, filters, project dialogs, email drafts and motion.
- dist/assets/ — local font and optimized responsive artwork.
- dist/vendor/ — local GSAP/ScrollTrigger files and third-party notices.
- assets/glass-knot-sage.png — original transparent glass sculpture.
- prepare-assets.mjs — regenerates optimized artwork and copies installed font and animation files.

The static website is self-contained in **dist/**. The source artwork, tooling and node_modules are not needed for static hosting.

## Interactions

- Floating navigation with an animated active indicator and a keyboard-accessible mobile dropdown.
- Light/dark theme switching, saved locally in the visitor's browser. Light is the default.
- All work / Websites / Internal tools filters with animated layout transitions and an announced result.
- Native project dialogs with focus trapping, Escape-to-close and focus return.
- A validated contact form that prepares a mailto draft. The visitor must choose “Open email draft” and send it in their own email app. No message is sent automatically, and there is no contact backend.
- Cinematic entrance, scroll reveals, gentle parallax, floating artwork and technology tiles, magnetic buttons, pointer lighting, and card tilt on devices with a fine pointer.

There is no page loader or artificial loading delay. Contact draft preparation exposes busy/disabled states while preparing the local draft.

## Performance and accessibility

All font, artwork and animation files are served locally. The 640px WebP sculpture is approximately 64 KB; the 1000px version is approximately 134 KB. Both retain transparency. The original PNG is kept only as editable source.

Mobile screens use smaller artwork, lower backdrop blur, static ambient backgrounds and no pointer lighting or card tilt. Reduced-motion preferences disable GSAP movement and CSS motion. Unsupported backdrop filtering falls back to solid surfaces. Includes visible keyboard focus, a skip link, labeled fields, native validation, semantic sections and accessible dialog behavior.

Project information stays available as expandable details if JavaScript or native dialog support is unavailable. Without JavaScript, contact is available through the email links and a native email form fallback.

## Rebuild assets

If you change the source artwork or update dependencies:

    npm install
    npm run prepare:assets

Check JavaScript syntax with:

    npm run check

## Content accuracy

- Agency website: HTML, CSS, Bootstrap, JavaScript, MySQL.
- Admin panel: HTML, CSS, Bootstrap, JavaScript, PHP, MySQL.
- Fleet Management System: design maintenance and interface updates. No unconfirmed stack is assigned.
- University of the People computer science degree: in progress.
- B.Sc. in Chemistry: listed without invented dates or institution.

All three projects are professional work. The agency and admin interface previews are clearly labeled illustrative compositions. No confidential screens, fake metrics, unconfirmed features, dates, live demo URLs or repository links have been added.

## Artwork and libraries

The hero sculpture was generated with the built-in ImageGen tool from the glass portfolio concept. Production prompt: “Isolate the interlocking three-ring glass knot; preserve the soft sage green, warm taupe and milky-white refractions, rounded glass, camera angle and soft studio lighting; centered full object with breathing room; genuine transparent background; no UI, text, logos or extra objects.” Sharp only resizes and compresses the resulting artwork.

GSAP setup follows its [official installation documentation](https://gsap.com/docs/v3/Installation/) and [ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Responsive motion uses [gsap.matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/). Third-party notices and the font license are included in dist/vendor/.


The current palette uses milky white (#FAF9F6), cream (#F3F1EC), sage green (#526950), and warm taupe accents. The sculpture was recolored with the built-in ImageGen tool while preserving its shape, glass finish, and transparent background. The original photograph is unchanged.
