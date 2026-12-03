import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const at = relative => fileURLToPath(new URL(relative, import.meta.url));
await Promise.all(['./dist/assets/', './dist/vendor/'].map(relative => mkdir(at(relative), { recursive: true })));
await Promise.all([
  copyFile(at('./node_modules/gsap/dist/gsap.min.js'), at('./dist/vendor/gsap.min.js')),
  copyFile(at('./node_modules/gsap/dist/ScrollTrigger.min.js'), at('./dist/vendor/ScrollTrigger.min.js')),
  copyFile(at('./node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2'), at('./dist/assets/jakarta-latin.woff2')),
  copyFile(at('./node_modules/@fontsource-variable/plus-jakarta-sans/LICENSE'), at('./dist/vendor/PLUS-JAKARTA-LICENSE.txt')),
  ...[640, 1000].map(width => sharp(at('./assets/glass-knot-sage.png'))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(at(width === 640 ? './dist/assets/glass-knot-640.webp' : './dist/assets/glass-knot.webp')))
]);
console.log('Local animation libraries, font, and responsive glass artwork prepared.');
