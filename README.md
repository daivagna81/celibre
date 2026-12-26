# CALIBRE — Carmine 38 & The Mechanical Collection

An independent luxury mechanical watchmaking experience built with semantic HTML, modern CSS, and vanilla JavaScript — zero frameworks, zero build step, and fully self-contained local assets.

**Live site:** https://daivagna81.github.io/celibre/

![CALIBRE Carmine 38 in Golden Hour light](art/golden.webp)

## Highlights

- **Real-Time Sweeping Hero & Interactive Lighting Study** — Continuous drag controller transitioning seamlessly across **Daylight**, **Golden Hour**, and **Midnight** (with glowing Super-LumiNova hands). All six collection models can be switched directly in the hero, each driving live 28,800 vph (8 beats/sec) mechanical hands synced to the visitor's IP country timezone (with automatic offline local fallback):
  - **Carmine 38** & **Vermeil 34** — Central sweeping seconds
  - **Nocturne 40** & **Aurelia 29** — Live 6 o'clock small-seconds subdial
  - **Meridian 41** — Live 24-hour UTC champagne-tipped GMT hand
  - **Soline 24** — Slender two-hand rectangular dress proportions
- **Unified Calibre Studio** — Toggle between an interactive **12-stratum 3D exploded watch assembly** (drag to orbit, scrub explosion depth, isolate individual components from sapphire crystal to exhibition caseback) and the **macro gear train study**, both linked to a live press-and-hold mainspring winding mechanism (mouse, touch, and keyboard).
- **Men's & Women's Collection** — Six distinct mechanical references across round dress, small seconds, dual-time GMT, petite rectangular, petite round, and petite cushion silhouettes with instant collection and case-shape filtering.
- **The Atelier** — Customise all **6 models × 36 independent Dial, Case & Strap combinations** using pixel-calibrated SVG clip masks, live INR pricing (`+₹4,800` Champagne/Rose PVD finish, `+₹4,999` custom engraving), and dual-zone personal engraving:
  - **Lower only**, **Upper only**, or **Both**
  - Curved rim plaque with level proportional lining date figures (`/` and `-`)
  - Straight horizontal multi-line italic serif dedication on the brushed gray metallic oscillating rotor (up to 5 lines / 100 characters, with space-responsive horizontal positioning)
- **Printable Specification Card ("Save my design")** — Watchmaker-styled ivory work order featuring front and caseback previews, selected materials, engraving, deterministic reference number, pricing breakdown, and a dedicated single-page `@media print` / PDF stylesheet.
- **Persistent Shopping Bag & Simulated Checkout** — Slide-in drawer backed by `localStorage` supporting quantity adjustments, re-editing saved configurations, item removal, and a complete simulated demo checkout (no payment collection or order submission).

## Project Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SVG material clip paths, hero live hand rig, atelier, specification card, and bag dialogs |
| `style.css` | Editorial palette, Cormorant Garamond + Manrope typography, seamless tonal section dissolves, responsive layouts (`360px`–`2560px`), and 1-page print styles |
| `calibre.js` | Collection catalogue, IP-country real-time watch engine, lighting interpolation, atelier layering, dual-zone engraving, specification card, and `localStorage` bag |
| `exploded.js` | Interactive 12-stratum 3D mechanical watch assembly with orbital drag, component isolation, and live mainspring power sync |
| `movement.js` | Illustrated mechanical gear train, interlocking tooth ratios, escapement motion, and shared mainspring winding physics |
| `art/` | Local studio photography and handless real-time hero WebP assets |
| `type/` | Local subsets of Cormorant Garamond (Regular & Italic) and Manrope (Regular & Bold) with SIL Open Font License texts |
| `mark.svg` | CALIBRE diamond emblem favicon |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages for instant static serving |
| `.github/workflows/pages.yml` | Automatic GitHub Pages deployment workflow on push to `main` |

## Run Locally

Open `index.html` directly in any modern browser, or start a local static server for full `localStorage` and IP timezone support:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080/`.

## Deploy to GitHub Pages

1. Create a new empty repository on GitHub (without initializing a README/license).
2. Connect and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. In your GitHub repository, open **Settings → Pages → Build and deployment**:
   - Select **Source: GitHub Actions** (uses `.github/workflows/pages.yml`), or **Deploy from a branch (`main` / `/ (root)`)**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.

## Portfolio Disclosure & Licenses

CALIBRE and all listed watch models, references, prices, and specifications are an independent fictional portfolio concept. No orders are placed, no payments are collected, and no personal data is transmitted.

Typography uses [Cormorant Garamond](type/cormorant-garamond-OFL.txt) and [Manrope](type/manrope-OFL.txt), both included locally under the SIL Open Font License 1.1.
