# Hafizullah Sarwary — geoinformatics portfolio

A one-page portfolio for my Earth observation, spatial analysis and environmental modelling projects. The layout pairs a large background with a short project introduction and a horizontal row of project cards.

[Open the portfolio](https://hafizsarwary.github.io/Portfolio_Website/)

## Use the page

Each project card opens its live website or GitHub repository. The small eye button previews that project on the page. Previous/next controls cycle through the projects; the pause button controls automatic previews. The Projects menu lists all nine projects, and About gives a short introduction and contact links.

On mobile, the introduction sits above a horizontally scrollable card row. Keyboard controls, native dialogs, focus styles and reduced-motion preferences are supported. Automatic previews pause while the cards are being used, while the page has keyboard focus or an open dialog, and when the browser tab is hidden.

## Run locally

There is no build step or package installation.

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. GitHub Pages serves the main branch's root folder.

## Edit

- `index.html`: page structure, introduction, dialogs and fallback links.
- `assets/portfolio/showcase.css`: layout, typography, transitions and mobile styles.
- `assets/portfolio/showcase.js`: project descriptions, links and carousel behaviour.
- `assets/portfolio/`: compressed background images, project previews and the original compass mark.

Project copy and URLs live in the `projects` array. Backgrounds are credited geographical context; project screenshots and original figures provide the card previews. Figures were resized for web delivery without redrawing or recolouring. The EVspot card uses a small original charging-station illustration.

The new page assets are approximately 4.3 MB, including all background scenes and project previews. Google Fonts supplies Manrope and Barlow Condensed, with system fallbacks. Older template assets remain in the repository but are not loaded by the current page.

## Team work

Coursework and research projects are described as shared work. I contribute across analysis and implementation and often help coordinate the team. My specific SHUD role was preparing spatial and satellite inputs and writing documentation. Detailed team credits, methods and limitations are in the linked repositories.

## Image credits

Background imagery is from NASA Earth Observatory:

- [Florence, Italy](https://science.nasa.gov/earth/earth-observatory/florence-italy-45734/), EO-1 / ALI, 30 July 2010.
- [Mont Blanc](https://science.nasa.gov/earth/earth-observatory/mt-blanc-3620/), Landsat 7 / ETM+, 30 July 2001.
- [Central Iran](https://science.nasa.gov/earth/earth-observatory/arid-iran-in-false-color-87640/), natural-colour Landsat 8 / OLI, 3 October 2015.
- [Southern Afghanistan](https://science.nasa.gov/earth/earth-observatory/dust-storm-over-afghanistan-13709/), Terra / MODIS, 17 August 2004. Image courtesy Jacques Descloitres, NASA GSFC.
- [Milan](https://science.nasa.gov/earth/earth-observatory/milano-cortina-2026/), Landsat 8 / OLI. Image by Lauren Dauphin, NASA Earth Observatory, using USGS data.

These scenes are visual context, separate from the project datasets and results. The Forlì background and the DAQIQ, Afghanistan, LSM, AirView and FloodLens previews are captures of the actual project maps. SHUD's terrain preview, the soil chart and package logos come from their existing project materials. Original source figures remain in the project repositories.

NASA imagery use follows its [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). The design takes layout inspiration from the supplied reference, with original content and branding.

Contact: sarwary.hafiz@gmail.com · [GitHub](https://github.com/hafizsarwary) · [LinkedIn](https://www.linkedin.com/in/hafizsarwary/)

AirView now links to its read-only GitHub Pages explorer. Project map previews include OpenStreetMap basemaps and the projects’ own overlays; attribution is available in the image credits.
