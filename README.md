# Hafizullah Sarwary — geoinformatics portfolio

A portfolio for my geospatial intelligence, Earth observation and AI projects. The layout pairs a large background with a short project introduction and a horizontal row of project cards.

[Open the portfolio](https://hafizsarwary.github.io/Portfolio_Website/)

## Use the page

Each project card first opens a case study covering the question, data and methods, contribution, results, limitations and source links. The small eye button previews that project on the page. A numbered control bar below the cards shows the selected project, nine clickable segments and previous/next arrows. Select a segment or use the arrows to preview a project. Nothing advances automatically. Home keeps the project-card view. Projects opens the full case-study list. About presents my career story, timeline, current research and contact links on its own page.

On mobile, the introduction sits above a horizontally scrollable card row. Keyboard controls, native dialogs, focus styles and reduced-motion preferences are supported. Swipe to browse the cards, or use the numbered segments, arrows and keyboard controls to select a project. The featured project changes only after you select an eye button, segment or arrow.

## Run locally

There is no build step or package installation.

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. GitHub Pages serves the main branch's root folder.

## Edit

- `index.html`: homepage, static project cards and image-credits dialog.
- `about/index.html`: existing career story, statistics, timeline and research note.
- `assets/portfolio/site.css`: shared sticky header, navigation, typography and dark green/gold theme.
- `projects/`: nine standalone case studies and a project directory; readable without JavaScript.
- `assets/portfolio/projects.json`: project copy, source references and preview settings.
- `scripts/build_portfolio.py`: rebuilds the case studies and homepage project links using Python’s standard library.
- `assets/portfolio/case-studies.css`: shared case-study and project-directory styling.
- `assets/portfolio/showcase.css`: layout, typography, transitions and mobile styles.
- `assets/portfolio/showcase.js`: manual gallery navigation and dialog behaviour.
- `assets/portfolio/`: compressed background images, project previews and the personal monogram.

Edit `assets/portfolio/projects.json`, then run `python scripts/build_portfolio.py`. The generated HTML is committed, so GitHub Pages needs no build step. Project descriptions and links work with JavaScript disabled. The gallery adds manual previews to those static links. Backgrounds are credited geographical context; project screenshots and original figures provide the card previews. Figures were resized for web delivery without redrawing or recolouring. DAQIQ, EVspot and FloodLens use the supplied dashboard screenshots, saved as lossless WebP without changing their pixels. Displayed counts belong to those snapshots.

Backgrounds and project previews are compressed for web delivery. The social-sharing image is loaded separately by sharing platforms. Google Fonts supplies Manrope and Barlow Condensed, with system fallbacks.

## Project authorship

The case studies distinguish independent projects from collaborative work. Arno, DAQIQ and Soil Indicators describe shared research contributions. GeoCleanr records my role as team leader and contributor; AirView records my role as project initiator and team contributor. Landslide Susceptibility, Afghanistan Drought & Displacement, EVspot and FloodLens are described as independent work.

DAQIQ includes a [Read Master's Thesis](https://hdl.handle.net/10589/258137) button linking to Politecnico di Milano’s official thesis record, alongside the live demonstration, code and processing notebooks.

About contains my career story and a compact timeline, plus The Winter Gap as an independent research project marked Coming soon. The existing homepage composition and nine-project gallery are retained.

## Image credits

Background imagery is from NASA Earth Observatory:

- [Florence, Italy](https://science.nasa.gov/earth/earth-observatory/florence-italy-45734/), EO-1 / ALI, 30 July 2010.
- [Mont Blanc](https://science.nasa.gov/earth/earth-observatory/mt-blanc-3620/), Landsat 7 / ETM+, 30 July 2001.
- [Central Iran](https://science.nasa.gov/earth/earth-observatory/arid-iran-in-false-color-87640/), natural-colour Landsat 8 / OLI, 3 October 2015.
- [Southern Afghanistan](https://science.nasa.gov/earth/earth-observatory/dust-storm-over-afghanistan-13709/), Terra / MODIS, 17 August 2004. Image courtesy Jacques Descloitres, NASA GSFC.
- [Milan](https://science.nasa.gov/earth/earth-observatory/milano-cortina-2026/), Landsat 8 / OLI. Image by Lauren Dauphin, NASA Earth Observatory, using USGS data.

These scenes are visual context, separate from the project datasets and results. The Forlì background and the DAQIQ, Afghanistan, LSM, AirView, EVspot and FloodLens previews are captures of the actual project maps. SHUD's terrain preview, the soil chart and package logos come from their existing project materials. Original source figures remain in the project repositories.

NASA imagery use follows its [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). The design takes layout inspiration from the supplied reference, with original content and branding.

Contact: sarwary.hafiz@gmail.com · [GitHub](https://github.com/hafizsarwary) · [LinkedIn](https://www.linkedin.com/in/hafizsarwary/)

AirView now links to its read-only GitHub Pages explorer. Project map previews include OpenStreetMap basemaps and the projects’ own overlays; attribution is available in the image credits.

## Sharing

The homepage, project directory and each case study include canonical URLs, Open Graph metadata and large-image social cards. `assets/portfolio/share-preview.png` is a 1200 × 630 preview using the personal monogram and real project map captures. Platforms may cache an older preview after publication.

Metrics are copied from the linked project sources and labelled with their evaluation context. Projects without documented quantitative results describe their outputs rather than claiming measured performance. DAQIQ’s source notebook uses spatially grouped cross-validation with partial spatial separation. Arno remains a preliminary simulation study.

## Repository scope

Only the current homepage, case studies, their assets, favicons, project data and the content-generation script are kept. Unused template pages, libraries, fonts, images, draft text files and the old CV PDF have been removed.

## Entrepreneurship

[Entrepreneurship](https://hafizsarwary.github.io/Portfolio_Website/entrepreneurship/) presents Sawda.af and Ghazni Chief using the supplied business stories and eight original package images. Historical founder-reported figures remain separate from Ghazni Chief’s reported performance after my 2023 exit. The page uses the existing dark green and gold identity and shares the portfolio’s fonts, favicon and social preview.

`entrepreneurship/index.html` contains the standalone page and optional click-to-load YouTube player. Its direct video link also works without JavaScript. Images are in `assets/entrepreneurship/`. The homepage links to it immediately after About; technical projects remain in their existing gallery.

The original report link returned 404 and has been replaced with the publisher’s working PDF URL. The YouTube embed was tested with actual playback. Google’s short link resolves to Ghazni Chief; automated browsers may see a verification challenge. The supplied Facebook photo links are retained and can show login prompts, so full-size menu images are also linked locally. No accounts are required to read the business stories or view the supplied images.

`scripts/build_portfolio.py` maintains `sitemap.xml`, including Entrepreneurship and the existing case-study URLs. `robots.txt` points to the sitemap.

## Contact

Contact links open a standalone page with a visible email address, a copy button, Gmail compose and an optional email-app link. Opening Contact works without configuring a desktop mail handler. The address and links remain available without JavaScript; if clipboard access is blocked, the copy button selects the address for manual copying.

## Shared navigation and appearance

Every page uses the same sticky navigation: Home, Projects, Entrepreneurship, About, Contact. The navigation markup is generated by `site_header()` in `scripts/build_portfolio.py`; shared appearance lives in `assets/portfolio/site.css`. Active links identify the current section. LinkedIn remains in page content and is no longer in the top navigation.

About’s original information has been moved from the homepage dialog to `about/`. Its entrepreneurship paragraph and timeline link to the business page. Home’s project cards, manual controls, project order and case-study information are preserved. Projects, case studies and About now use the same dark panels and gold accents as Entrepreneurship and Contact.

## ChronoTerra

[ChronoTerra](https://hafizsarwary.github.io/Portfolio_Website/projects/chronoterra.html) is listed in Projects as an independent geography, time and art experiment. Its project page renders the supplied [README](projects/chronoterra/README.md); the unchanged application is hosted at [`projects/chronoterra/`](https://hafizsarwary.github.io/Portfolio_Website/projects/chronoterra/). Edit the project README, then run `python scripts/build_portfolio.py` to update the page. The preview image is an actual application screenshot. Detailed boundaries and polygon timezone lookup depend on external data; the app labels its fallback estimates.
