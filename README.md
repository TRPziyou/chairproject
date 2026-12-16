# AR Chair Project

Marker-based AR: point your phone camera at the **Hiro marker** and the chair appears on it.

Live link: `https://YOUR-USERNAME.github.io/ar-chair-project/`
Backup 3D viewer: `.../viewer.html`

## Folder structure
| Path | What goes there |
|---|---|
| `index.html` | Main AR page (A-Frame + AR.js) |
| `css/style.css` | Styles |
| `js/app.js` | Auto-scales the chair onto the marker |
| `models/chair.glb` | The 3D chair |
| `markers/` | Custom marker files (`.patt`) from the Marker teammate |
| `images/` | Photos, logo, etc. |

Use lowercase names with no spaces. GitHub Pages is case-sensitive.

## Test locally
    python3 -m http.server 8000
Open http://localhost:8000 (camera works on localhost). For phone testing use the GitHub Pages link (HTTPS is required).

## Use a custom marker
1. Teammate makes a `.patt` file at https://jeromeetienne.github.io/AR.js/three.js/examples/marker-training/examples/generator.html
2. Put it in `markers/` (e.g. `markers/chair.patt`).
3. In `index.html` change
   `<a-marker preset="hiro" id="marker">` to
   `<a-marker type="pattern" url="markers/chair.patt" id="marker">`

## Chair too big/small?
Change `targetSize` in `index.html` (`fit-to-marker="targetSize: 1.2"`).
