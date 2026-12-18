// Renders the blog post's diagrams (scripts/blog/ajk-diagrams.jsx) to static
// SVG files and builds the post's 1200x630 social preview image.
// Usage: npm run blog:diagrams
import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";

const outDir = "public/images/blog/ajk-shutdown";
const tmp = "node_modules/.cache/blog-diagrams.mjs";

await build({
  entryPoints: ["scripts/blog/ajk-diagrams.jsx"],
  bundle: true,
  format: "esm",
  platform: "node",
  jsx: "automatic",
  external: ["react", "react/jsx-runtime"],
  outfile: tmp,
  logLevel: "error",
});
const diagrams = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);

await mkdir(outDir, { recursive: true });
const files = {
  "blackout-edge-map.svg": diagrams.BlackoutMap,
  "mobile-core-cut-points.svg": diagrams.MobileCore,
  "home-routed-roaming.svg": diagrams.RoamingPath,
  "murree-line-of-sight.svg": diagrams.TerrainProfile,
};
for (const [name, Component] of Object.entries(files)) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n${renderToStaticMarkup(createElement(Component))}\n`;
  await writeFile(`${outDir}/${name}`, svg);
  console.log(`wrote ${outDir}/${name} (${(svg.length / 1024).toFixed(1)} KB)`);
}

// Social preview card, 1200x630.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#2c6a3d" stroke-opacity="0.07" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#2c6a3d" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#2c6a3d" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#f1f2ec"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="40" y="40" width="1120" height="550" rx="20" fill="none" stroke="#2c6a3d" stroke-opacity="0.25" stroke-width="2"/>
  <g transform="translate(980 172)" fill="none" stroke="#2c6a3d" stroke-width="5" stroke-linecap="round">
    <path d="M0 -60L-36 70M0 -60L36 70M-25 30H25M-14 -12H14M-25 30L14 -12M25 30L-14 -12"/>
    <circle cx="0" cy="-70" r="8" fill="#2c6a3d"/>
    <path d="M-26 -94A36 36 0 0 1 26 -94M-46 -112A62 62 0 0 1 46 -112" stroke-width="4"/>
    <circle cx="62" cy="40" r="26" fill="#b42335" fill-opacity="0.15" stroke="#b42335"/>
    <path d="M50 28L74 52M74 28L50 52" stroke="#b42335"/>
  </g>
  <text x="96" y="140" font-family="DejaVu Sans Mono, monospace" font-size="22" letter-spacing="4" fill="#545e57">RESEARCH  ·  MOBILE NETWORK SECURITY</text>
  <text x="96" y="262" font-family="Instrument Sans, Segoe UI, DejaVu Sans, sans-serif" font-size="92" font-weight="700" fill="#18211b">Calls On, Data Off</text>
  <text x="96" y="340" font-family="Instrument Sans, Segoe UI, DejaVu Sans, sans-serif" font-size="36" fill="#3a443d">How Azad Kashmir's mobile data shutdown works,</text>
  <text x="96" y="388" font-family="Instrument Sans, Segoe UI, DejaVu Sans, sans-serif" font-size="36" fill="#3a443d">and the gaps that let data slip past it</text>
  <rect x="96" y="440" width="96" height="4" fill="#2c6a3d"/>
  <text x="96" y="520" font-family="Instrument Sans, Segoe UI, DejaVu Sans, sans-serif" font-size="30" font-weight="600" fill="#18211b">Saim Zaib<tspan fill="#2c6a3d">.</tspan></text>
  <text x="96" y="556" font-family="DejaVu Sans Mono, monospace" font-size="22" fill="#545e57">saimzaib.tech/blog</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(`${outDir}/og-calls-on-data-off.png`);
console.log(`wrote ${outDir}/og-calls-on-data-off.png`);
