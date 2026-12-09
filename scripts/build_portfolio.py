"""Build static case studies and homepage links. Python standard library only."""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://hafizsarwary.github.io/Portfolio_Website/'
PROJECTS = json.loads((ROOT / 'assets/portfolio/projects.json').read_text(encoding='utf-8'))
# Homepage curation is independent of the complete technical project directory.
FEATURED = [
    {**next(p for p in PROJECTS if p['id'] == project_id), 'cardTitle': title, 'title': title}
    for project_id, title in [('arno', 'Arno flood'), ('daqiq', 'DAQIQ'),
                             ('afghanistan', 'Drought & displacement')]
]
FEATURED.append({
    'id': 'entrepreneurship', 'title': 'Entrepreneurship',
    'imageClass': 'business-card',
    'destination': 'entrepreneurship/', 'cardType': 'Business stories',
    'thumbnailPath': 'assets/entrepreneurship/ghazni-chief-after.webp',
    'background': 'afghanistan.webp',
    'credit': 'Southern Afghanistan, 17 August 2004 · NASA Terra / MODIS',
    'focus': 'The stories behind Sawda.af and Ghazni Chief: building businesses with limited resources.'
})
e = html.escape


def site_header(active, prefix='../'):
    items = [('home', 'Home', ''), ('projects', 'Projects', 'projects/'),
             ('entrepreneurship', 'Entrepreneurship', 'entrepreneurship/'),
             ('about', 'About', 'about/'), ('contact', 'Contact', 'contact/')]
    links = ''.join(f'<a href="{prefix + destination if destination else prefix or "./"}"' + (' aria-current="page"' if key == active else '') + f'>{label}</a>' for key, label, destination in items)
    return f'''<header class="site-header"><div class="header-inner">
<a class="identity" href="{prefix or './'}" aria-label="Hafizullah Sarwary, home"><img src="{prefix}favicon.svg?v=hs1" width="44" height="44" alt=""><span><strong>Hafizullah Sarwary</strong><small>Geoinformatics engineer</small></span></a>
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation">Menu<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
<nav class="site-nav" id="main-navigation" aria-label="Main navigation">{links}</nav>
</div></header><script src="{prefix}assets/portfolio/navigation.js" defer></script>'''


def metadata(title, description, path=''):
    url = BASE + path
    image = BASE + 'assets/portfolio/share-preview.png'
    values = [('name', 'description', description), ('property', 'og:type', 'website'),
              ('property', 'og:site_name', 'Hafizullah Sarwary'), ('property', 'og:title', title),
              ('property', 'og:description', description), ('property', 'og:url', url),
              ('property', 'og:locale', 'en_GB'), ('property', 'og:image', image),
              ('property', 'og:image:secure_url', image), ('property', 'og:image:type', 'image/png'),
              ('property', 'og:image:width', '1200'), ('property', 'og:image:height', '630'),
              ('property', 'og:image:alt', 'Hafizullah Sarwary — Geospatial Intelligence, Earth Observation and AI. Project map previews.'),
              ('name', 'twitter:card', 'summary_large_image'), ('name', 'twitter:title', title),
              ('name', 'twitter:description', description), ('name', 'twitter:image', image),
              ('name', 'twitter:image:alt', 'Hafizullah Sarwary — geoinformatics project portfolio')]
    return f'<title>{e(title)}</title>\n<link rel="canonical" href="{url}">\n' + '\n'.join(
        f'<meta {attr}="{key}" content="{e(value, quote=True)}">' for attr, key, value in values)


def start(title, description, path):
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
{metadata(title, description, path)}
<meta name="theme-color" content="#10211d">
<link rel="icon" href="../favicon.svg?v=hs1" type="image/svg+xml">
<link rel="icon" href="../favicon.png?v=hs1" type="image/png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png?v=hs1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&amp;family=Manrope:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/portfolio/case-studies.css"><link rel="stylesheet" href="../assets/portfolio/site.css"></head><body><div class="site-shell">
<a class="skip-link" href="#content">Skip to content</a>
{site_header('projects')}'''


END = '''<footer class="case-footer"><a href="../">Back to the portfolio</a><p>Geospatial Intelligence. Earth Observation. AI</p></footer></div></body></html>'''


def external(label, url, cls=''):
    # Same-tab links keep navigation predictable and need no JavaScript.
    return f'<a class="{cls}" href="{e(url, quote=True)}">{e(label)}</a>'


def statistics(p):
    if not p['stats']:
        return ''
    stats = ''.join(f'<div><dt>{e(value)}</dt><dd>{e(label)}</dd></div>' for value, label in p['stats'])
    note = f'<p class="metric-note">{e(p["metricNote"])}</p>' if p.get('metricNote') else ''
    return f'<dl class="case-stats">{stats}</dl>{note}'


def readme_body(filename):
    """Render the plain headings, lists and paragraphs used by project READMEs."""
    def inline(value):
        value = e(value).replace('\\\n', '<br>\n')
        value = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', value)
        return re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)', r'<a href="\2">\1</a>', value)

    blocks = []
    for block in (ROOT / filename).read_text(encoding='utf-8').strip().split('\n\n'):
        if block.startswith('# '):
            blocks.append(f'<h1>{inline(block[2:])}</h1>')
        elif block.startswith('### '):
            blocks.append(f'<p class="case-meta">{inline(block[4:])}</p>')
        elif block.startswith('## '):
            blocks.append(f'<h2>{inline(block[3:])}</h2>')
        elif block.startswith('- '):
            blocks.append('<ul>' + ''.join(f'<li>{inline(line[2:])}</li>' for line in block.splitlines()) + '</ul>')
        else:
            blocks.append(f'<p>{inline(block)}</p>')
    return '\n'.join(blocks)


for p in PROJECTS:
    if p.get('readme'):
        markup = start(p['title'] + ' | Hafizullah Sarwary', p['focus'], f"projects/{p['id']}.html") + f'''
<main id="content" class="case-layout"><article class="case-paper">
<p class="eyebrow">Creative geography experiment</p>
<div class="resource-links"><a class="resource-link" href="{e(p['url'], quote=True)}">Launch ChronoTerra</a><a class="resource-link" href="chronoterra/README.md">Read README</a><a class="resource-link" href="https://github.com/hafizsarwary/Portfolio_Website/tree/main/projects/chronoterra">View source</a></div>
<div class="project-readme">{readme_body(p['readme'])}</div>
</article><aside class="case-aside"><figure><a href="{e(p['url'], quote=True)}"><img src="../assets/portfolio/{p['thumbnail']}" alt="ChronoTerra interactive world-map clock with marble country textures" width="1440" height="900"></a><figcaption>ChronoTerra: the interactive world-map clock.</figcaption></figure><p class="aside-label">Try it yourself</p><p>{e(p['summary'])}</p><a class="resource-link" href="{e(p['url'], quote=True)}">Explore the map</a><p><a class="back-link" href="index.html">Browse all projects</a></p></aside></main>''' + END
        (ROOT / f"projects/{p['id']}.html").write_text(markup + '\n', encoding='utf-8')
        continue
    contribution_label = 'My contribution · shared work' if p.get('collaborative', True) else 'My contribution'
    sections = [('Research question / problem', 'focus'), ('Data and methodology', 'data'),
                (contribution_label, 'contribution'), ('Results and outcomes', 'results'),
                ('Limitations and future improvements', 'limits')]
    text = ''.join(f'<section class="case-section" aria-labelledby="{key}"><h2 id="{key}">{label}</h2><p>{e(p[key])}</p></section>' for label, key in sections)
    links = ([('Live demonstration', p['url'])] if p.get('url') else []) + [('Code and documentation', f"https://github.com/hafizsarwary/{p['repo']}")] + p['extraLinks']
    sources = ' · '.join(external(label, url) for label, url in p['sources'])
    caption = 'Project preview. Original figures and data are available through the project links.'
    if p['id'] == 'arno':
        caption = 'Terrain render from the project materials. This preview is separate from the reported flood-depth simulations.'
    if p['id'] == 'evspot':
        caption = 'EVspot dashboard screenshot supplied by Hafizullah Sarwary. Counts reflect this snapshot and can change with the data and settings.'
    if p['id'] == 'floodlens':
        caption = 'FloodLens dashboard screenshot supplied by Hafizullah Sarwary. Exposure summaries are preliminary and still need independent checks.'
    if p['id'] == 'daqiq':
        caption = 'DAQIQ WebGIS screenshot supplied by Hafizullah Sarwary, showing the suitability map and local SHAP contributions for the selected cell.'
    project_details = e(p.get('projectType', ''))
    if p.get('role'):
        project_details += ' · ' + e(p['role'])
    if p.get('status'):
        project_details += ' · ' + e(p['status'])
    thesis = p.get('thesis')
    thesis_details = (f'<div class="thesis-record"><p><strong>Master’s thesis:</strong> <cite>{e(thesis["title"])}</cite></p>'
                      f'<p>{e(thesis["university"])} · {e(thesis["year"])} · Supervisor: {e(thesis["supervisor"])}</p></div>') if thesis else ''
    markup = start(p['title'] + ' | Hafizullah Sarwary', p['focus'], f"projects/{p['id']}.html") + f'''
<main id="content" class="case-layout"><article class="case-paper">
<p class="eyebrow">Project case study</p><h1>{e(p['title'])}</h1><p class="case-meta">{e(p.get('caseLocation', p['location']))}</p><p class="project-ownership">{project_details}</p>
{statistics(p)}{text}
<section class="case-section" id="resources" aria-labelledby="resources-title"><h2 id="resources-title">Code, report and demonstration</h2>{thesis_details}<div class="resource-links">{''.join(external(label, url, 'resource-link') for label, url in links)}</div></section>
<div class="source-note"><p>{e(p['creditLine'])}</p><p>Sources: {sources}</p></div>
</article><aside class="case-aside"><figure><img src="../assets/portfolio/{p['thumbnail']}" alt="{e(p['title'])}: project preview" width="600" height="450"><figcaption>{caption}</figcaption></figure><p class="aside-label">At a glance</p><p>{e(p['summary'])}</p><a class="back-link" href="index.html">Browse all projects</a></aside></main>''' + END
    (ROOT / f"projects/{p['id']}.html").write_text(markup + '\n', encoding='utf-8')

cards = ''.join(f'''<article class="directory-card"><a class="directory-image" href="{p['id']}.html"><img src="../assets/portfolio/{p['thumbnail']}" alt="" width="480" height="320" loading="lazy"></a><div><p class="eyebrow">{e(p['location'])}</p><h2><a href="{p['id']}.html">{e(p['title'])}</a></h2><p>{e(p['focus'])}</p><a class="read-link" href="{p['id']}.html">{'Explore project' if p.get('readme') else 'Read case study'}<span class="sr-only">: {e(p['title'])}</span></a></div></article>''' for p in PROJECTS)
directory = start('Project case studies | Hafizullah Sarwary', 'Geoinformatics research, maps, tools and creative experiments by Hafizullah Sarwary.', 'projects/') + f'''<main class="directory" id="content"><p class="eyebrow">Selected work</p><h1>Research, maps &amp; tools.</h1><p class="directory-intro">Explore geoinformatics research, maps, tools and creative experiments, with project stories and links to try the work.</p><div class="directory-grid">{cards}</div></main>''' + END
(ROOT / 'projects/index.html').write_text(directory + '\n', encoding='utf-8')

home = (ROOT / 'index.html').read_text(encoding='utf-8')
meta = metadata('Hafizullah Sarwary | Geospatial Intelligence, Earth Observation & AI', 'Geoinformatics engineer exploring the Earth through data. Research case studies in spatial AI, hydrology, Earth observation and environmental analysis.')
home = re.sub(r'<!-- sharing:start -->.*?<!-- sharing:end -->', '<!-- sharing:start -->\n' + meta + '\n<!-- sharing:end -->', home, flags=re.S)
segments = ''.join(f'<button class="project-segment" type="button" aria-label="Show featured item {i + 1} of {len(FEATURED)}: {e(p["title"])}" aria-pressed="{str(i == 0).lower()}"></button>' for i, p in enumerate(FEATURED))
navigation = f'''<div class="gallery-pagination" role="group" aria-label="Featured work navigation">
  <p class="gallery-position" aria-label="Featured item 1 of {len(FEATURED)}"><span id="current-project">01</span><span class="position-total">/ <span id="project-total">{len(FEATURED):02d}</span></span></p>
  <div class="project-segments" role="group" aria-label="Choose featured work">{segments}</div>
  <div class="direction-buttons">
    <button class="round-button" id="previous-project" aria-label="Previous featured item" aria-controls="project-rail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-5-5 5 5 5"/></svg></button>
    <button class="round-button next-project" id="next-project" aria-label="Next featured item" aria-controls="project-rail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5"/></svg></button>
  </div>
</div>'''
home = re.sub(r'<!-- project-navigation:start -->.*?<!-- project-navigation:end -->', lambda m: '<!-- project-navigation:start -->\n' + navigation + '\n<!-- project-navigation:end -->', home, flags=re.S)
rail = []
eye = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>'
for i, p in enumerate(FEATURED):
    destination = p.get('destination', f"projects/{p['id']}.html")
    thumbnail = p.get('thumbnailPath') or f"assets/portfolio/{p['thumbnail']}"
    card_type = p.get('cardType', 'Case study')
    rail.append(f'''<li class="project-card {p.get('imageClass', '')}{' is-selected' if i == 0 else ''}" data-index="{i}"><a class="card-destination" href="{destination}" aria-label="{e(p['title'])}: {'read business stories' if p['id'] == 'entrepreneurship' else 'read case study'}"><img class="card-image" src="{thumbnail}" alt="" loading="eager" decoding="async"><span class="card-shade"></span><div class="card-copy"><span class="card-type">{card_type}</span><h3>{e(p.get('cardTitle', p['title']))}</h3></div></a><button type="button" class="preview-button" aria-label="Preview background for {e(p['title'])}" aria-pressed="{str(i == 0).lower()}">{eye}</button></li>''')
home = re.sub(r'(<ul class="project-rail" id="project-rail"[^>]*>).*?(</ul>)', lambda m: m[1] + '\n' + '\n'.join(rail) + '\n' + m[2], home, flags=re.S)
index_cards = ''.join(f'<article class="index-card"><h3>{e(p["title"])}</h3><p>{e(p["focus"])}</p><a href="projects/{p["id"]}.html">Read case study</a></article>' for p in PROJECTS)
home = re.sub(r'(<div class="project-index" id="project-index">).*?(</div>\s*</dialog>)', lambda m: m[1] + index_cards + m[2], home, flags=re.S)
fallback_articles = []
for p in FEATURED:
    destination = p.get('destination', f"projects/{p['id']}.html")
    fallback_articles.append(f'<article><h3><a href="{destination}">{e(p["title"])}</a></h3><p>{e(p["focus"])}</p></article>')
fallback = '<noscript><section class="no-script"><h2>Featured work</h2><p>Read the selected case studies and business stories. These pages work without JavaScript.</p>' + ''.join(fallback_articles) + '<p><a href="projects/">View all projects</a></p></section></noscript>'
home = re.sub(r'<noscript>.*?</noscript>', lambda m: fallback, home, flags=re.S)
data = json.dumps([{key: p[key] for key in ('id', 'title', 'background', 'credit')} for p in FEATURED], ensure_ascii=False).replace('</', '<\\/')
home = re.sub(r'<!-- project-data:start -->.*?<!-- project-data:end -->', lambda m: '<!-- project-data:start -->\n<script id="project-data" type="application/json">' + data + '</script>\n<!-- project-data:end -->', home, flags=re.S)
(ROOT / 'index.html').write_text(home, encoding='utf-8')
# Every standalone page and Home share the same header and link order.
for filename, active, prefix in [('index.html', 'home', ''),
                                  ('entrepreneurship/index.html', 'entrepreneurship', '../'),
                                  ('about/index.html', 'about', '../'),
                                  ('contact/index.html', 'contact', '../')]:
    page_path = ROOT / filename
    page = page_path.read_text(encoding='utf-8')
    page = re.sub(r'<!-- site-header:start -->.*?<!-- site-header:end -->', lambda m: '<!-- site-header:start -->\n' + site_header(active, prefix) + '\n<!-- site-header:end -->', page, flags=re.S)
    if active == 'about':
        about_meta = metadata('About | Hafizullah Sarwary', 'Hafizullah Sarwary’s career journey, experience, education and research interests.', 'about/')
        page = re.sub(r'<!-- sharing:start -->.*?<!-- sharing:end -->', lambda m: '<!-- sharing:start -->\n' + about_meta + '\n<!-- sharing:end -->', page, flags=re.S)
    page_path.write_text(page, encoding='utf-8')
# Keep the standalone pages discoverable in the sitemap.
urls = [BASE, BASE + 'projects/'] + [BASE + f'projects/{p["id"]}.html' for p in PROJECTS]
urls += [BASE + 'projects/' + p['url'] for p in PROJECTS if p.get('readme')]
if (ROOT / 'entrepreneurship/index.html').is_file():
    urls.append(BASE + 'entrepreneurship/')
if (ROOT / 'about/index.html').is_file():
    urls.append(BASE + 'about/')
contact_path = ROOT / 'contact/index.html'
if contact_path.is_file():
    urls.append(BASE + 'contact/')
    contact = contact_path.read_text(encoding='utf-8')
    contact_meta = metadata('Contact | Hafizullah Sarwary', 'Contact Hafizullah Sarwary for research, engineering and project enquiries. Email, Gmail and professional profile links.', 'contact/')
    contact = re.sub(r'<!-- sharing:start -->.*?<!-- sharing:end -->', lambda m: '<!-- sharing:start -->\n' + contact_meta + '\n<!-- sharing:end -->', contact, flags=re.S)
    contact_path.write_text(contact, encoding='utf-8')
sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{e(url)}</loc></url>\n' for url in urls) + '</urlset>\n'
(ROOT / 'sitemap.xml').write_text(sitemap, encoding='utf-8')
print(f'Built {len(PROJECTS)} static case studies, project directory and {len(FEATURED)} homepage features.')
