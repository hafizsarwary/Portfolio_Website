(() => {
  'use strict';
  const asset = 'assets/portfolio/';
  const repository = name => `https://github.com/hafizsarwary/${name}`;
  const projects = [
    {id:'arno', title:'Arno flood assessment', lines:['Arno flood','assessment'], location:'Florence, Italy · Team course project', summary:'SHUD hydrological modelling and spatial inputs for the March 2025 Florence flood. My contribution was preparing spatial and satellite data and writing documentation.', method:'Physics-based modelling · Preliminary validation', type:'Live project', thumbnail:'arno-card.webp', imageClass:'terrain', background:'florence.webp', credit:'Florence, 30 July 2010 · NASA EO-1', url:'https://hafizsarwary.github.io/SHUD-EO-flood-assessment-Arno/', repo:'SHUD-EO-flood-assessment-Arno', note:'Team of five students, Politecnico di Milano. Simulated flood conditions; validation was preliminary.'},
    {id:'daqiq', title:'DAQIQ', lines:['Explainable','spatial AI'], location:'Milan, Italy · Collaborative thesis project', summary:'A café-site study comparing expert-weighted AHP scores with Random Forest predictions. SHAP helps examine the factors behind the model’s choices.', method:'AHP · Random Forest · SHAP · H3', type:'Live WebGIS', thumbnail:'daqiq-card.webp', background:'milan.webp', credit:'Milan · NASA / USGS Landsat 8', url:'https://hafizsarwary.github.io/DAQIQ/', repo:'DAQIQ', note:'With Miguel Angel Avila Santos. Shared analysis and implementation; I helped coordinate the work.'},
    {id:'soil', title:'Soil indicators', lines:['Reading','the soil'], location:'Semnan Province, Iran · Team coursework', summary:'An exploratory comparison of Sentinel-2 and Landsat-9 features for binary clay and sand indicators. Code, reference tables and evaluation notes are available in the repository.', method:'Remote sensing · Random Forest · SVM', type:'Code & methods', thumbnail:'soil-card.webp', imageClass:'contain', background:'iran.webp', credit:'Central Iran, 3 October 2015 · NASA / USGS Landsat 8', repo:'SoilTexture-Classification', note:'With Ali Moeinkhah. Shared work, supervised by Prof. Fugini and Prof. Venuti. Evaluation remains exploratory.'},
    {id:'lsm', title:'Landslide susceptibility', lines:['Terrain &','susceptibility'], location:'Ticino · Group 20, Politecnico di Milano', summary:'A course project presenting landslide susceptibility rasters, terrain factors and population exposure. The WebGIS lets you explore the original analytical layers.', method:'QGIS · Dzetsaka · OpenLayers', type:'Live WebGIS', thumbnail:'lsm-card.webp', background:'alps.webp', credit:'Mont Blanc, 30 July 2001 · NASA / USGS Landsat 7', url:'https://hafizsarwary.github.io/LSM/', repo:'LSM', note:'Shared analysis and implementation. Population exposure describes people in susceptibility classes, rather than expected loss.'},
    {id:'afghanistan', title:'Vegetation & displacement', lines:['Land &','displacement'], location:'Afghanistan · 2020–2022', summary:'A provincial map comparing MODIS vegetation anomalies with recorded IDP arrivals. It explores the observations while keeping missing data and limits on interpretation visible.', method:'Google Earth Engine · MODIS · Leaflet', type:'Interactive map', thumbnail:'afghanistan-card.webp', background:'afghanistan.webp', credit:'Southern Afghanistan, 17 August 2004 · NASA Terra / MODIS', url:'https://hafizsarwary.github.io/afghanistan-drought-displacement-map/', repo:'afghanistan-drought-displacement-map', note:'The comparison does not establish drought as a cause of displacement. Source coverage and arrival-count definitions matter.'},
    {id:'geocleanr', title:'GeoCleanr', lines:['Start with','clean data'], location:'Python · Coordinate data quality', summary:'A small educational package for checking latitude and longitude columns. It reports coordinate issues, preserves uncertain values and exports changes for review.', method:'Python package · CLI · Automated tests', type:'Python repository', thumbnail:'geocleanr-card.webp', imageClass:'contain', background:'alps.webp', credit:'Mont Blanc, 30 July 2001 · NASA / USGS Landsat 7', repo:'GeoCleanr', note:'Coordinate-pair validation and explicit repair options. The package does not infer a CRS or repair polygon geometry.'},
    {id:'evspot', title:'EVspot Milan', lines:['Urban','suitability'], location:'Milan, Italy · Exploratory application', summary:'An interactive charging-site suitability map combining retail proximity and distance from mapped charging sites. Change the weights to examine how the relative scores shift.', method:'OpenStreetMap · GeoPandas · Streamlit', type:'Live application', thumbnail:'evspot-card.svg', background:'milan.webp', credit:'Milan · NASA / USGS Landsat 8', url:'https://evspot-milan.streamlit.app/', repo:'EVspot', note:'Straight-line distance proxies, without independent site-selection evaluation. The Streamlit service may need waking after inactivity.'},
    {id:'airview', title:'AirView Lombardia', lines:['Air quality','in view'], location:'Lombardy, Italy · Team course project', summary:'A read-only explorer for archived nitrogen dioxide observations, with station maps, date filters, charts and source-data downloads. The original Python application remains in the repository.', method:'Leaflet · Chart.js · Archived observations', type:'Live data demo', thumbnail:'airview-card.webp', url:'https://hafizsarwary.github.io/AirView/', background:'milan.webp', credit:'Milan · NASA / USGS Landsat 8', repo:'AirView', note:'Shared team development and coordination. The live demo uses a partial historical snapshot and does not provide a current regional feed.'},
    {id:'floodlens', title:'FloodLens Italy', lines:['Flood','exposure'], location:'Forlì, Italy · Work in progress', summary:'A preliminary map of assets intersecting the medium-probability flood-hazard area. Explore the supplied QGIS layers for roads, schools and hospitals.', method:'QGIS · ISPRA hazard data · Leaflet', type:'WebGIS prototype', thumbnail:'floodlens-card.webp', background:'floodlens-card.webp', credit:'Forlì · FloodLens project map preview', url:'https://hafizsarwary.github.io/floodlens-italy/', repo:'floodlens-italy', note:'Exposure means intersection with a hazard zone. The Python analysis workflow is unfinished and the counts need further checks.'}
  ];
  const rail = document.getElementById('project-rail');
  const index = document.getElementById('project-index');
  const stage = document.getElementById('showcase');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const landscapeLayers = [document.getElementById('landscape-a'), document.getElementById('landscape-b')];
  let active = 0;
  let visibleLayer = 0;
  let transitionId = 0;
  let copyTimer;
  let autoplay = !reducedMotion.matches;
  let hovering = false;
  let focused = false;
  let elapsed = 0;
  let lastFrame = 0;
  let opener = null;
  const interval = 11000;
  const escape = value => value.replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const eye = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';

  projects.forEach((project, i) => {
    const destination = project.url || repository(project.repo);
    const card = document.createElement('li');
    card.className = `project-card ${project.imageClass || ''}${i === 0 ? ' is-selected' : ''}`;
    card.dataset.index = i;
    card.innerHTML = `<a class="card-destination" href="${destination}" target="_blank" rel="noopener noreferrer" aria-label="${escape(project.title)}: open ${project.url ? 'live project' : 'repository'} in a new tab"><img class="card-image" src="${asset + project.thumbnail}" alt="" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async"><span class="card-shade"></span><div class="card-copy"><span class="card-type">${project.type}</span><h3>${escape(project.title)}</h3></div></a><button type="button" class="preview-button" aria-label="Preview ${escape(project.title)}" aria-pressed="${i === 0}">${eye}</button>`;
    card.querySelector('.preview-button').addEventListener('click', () => showProject(i, true));
    card.querySelector('.preview-button').title = `Preview ${project.title}`;
    rail.append(card);

    const entry = document.createElement('article');
    entry.className = 'index-card';
    entry.innerHTML = `<h3>${escape(project.title)}</h3><p>${escape(project.note)}</p><div class="index-links"><a href="${destination}" target="_blank" rel="noopener noreferrer">${project.url ? 'Open project' : 'Open repository'}</a><button class="index-preview" type="button">Preview here</button></div>`;
    entry.querySelector('button').addEventListener('click', () => {
      document.getElementById('projects-dialog').close();
      showProject(i, true);
      document.getElementById('project-title').focus({preventScroll:true});
    });
    index.append(entry);
  });

  async function changeBackground(project, requestId) {
    const source = asset + project.background;
    const next = new Image();
    next.src = source;
    try { await next.decode(); } catch { return; }
    if (requestId !== transitionId) return;
    const previousLayer = landscapeLayers[visibleLayer];
    visibleLayer = 1 - visibleLayer;
    const nextLayer = landscapeLayers[visibleLayer];
    nextLayer.style.backgroundImage = `url("${source}")`;
    nextLayer.classList.add('is-visible');
    previousLayer.classList.remove('is-visible');
    document.getElementById('image-credit').textContent = project.credit;
  }

  function showProject(i, manual = false, immediate = false) {
    active = (i + projects.length) % projects.length;
    const project = projects[active];
    stage.dataset.project = project.id;
    elapsed = 0;
    const requestId = ++transitionId;
    const copy = document.getElementById('story-copy');
    window.clearTimeout(copyTimer);
    const updateCopy = () => {
      document.getElementById('project-location').textContent = project.location;
      document.getElementById('project-title').replaceChildren(...project.lines.map(line => {
        const span = document.createElement('span'); span.textContent = line; return span;
      }));
      document.getElementById('project-summary').textContent = project.summary;
      document.getElementById('project-method').textContent = project.method;
      document.getElementById('project-link').href = project.url || repository(project.repo);
      document.getElementById('project-link-label').textContent = project.url ? 'Explore project' : 'Explore repository';
      document.getElementById('repository-link').href = repository(project.repo);
      document.getElementById('repository-link').hidden = !project.url;
      copy.classList.remove('is-changing');
    };
    if (immediate || reducedMotion.matches) updateCopy();
    else { copy.classList.add('is-changing'); copyTimer = window.setTimeout(updateCopy, 180); }
    rail.querySelectorAll('.project-card').forEach((card, j) => {
      card.classList.toggle('is-selected', j === active);
      card.querySelector('button').setAttribute('aria-pressed', String(j === active));
    });
    document.getElementById('current-project').textContent = String(active + 1).padStart(2, '0');
    const selected = rail.children[active];
    rail.scrollTo({left:Math.max(0, selected.offsetLeft - rail.offsetLeft - 3), behavior:reducedMotion.matches || immediate ? 'instant' : 'smooth'});
    changeBackground(project, requestId);
    if (manual) {
      document.getElementById('slide-announcement').textContent = `Featured project ${active + 1} of ${projects.length}: ${project.title}.`;
      window.history.replaceState(null, '', '#' + project.id);
    }
  }

  document.getElementById('previous-project').addEventListener('click', () => showProject(active - 1, true));
  document.getElementById('next-project').addEventListener('click', () => showProject(active + 1, true));
  const autoplayButton = document.getElementById('autoplay-button');
  function updateAutoplayButton() {
    autoplayButton.setAttribute('aria-label', autoplay ? 'Pause automatic project previews' : 'Play automatic project previews');
    autoplayButton.setAttribute('aria-pressed', String(!autoplay));
    document.getElementById('autoplay-icon').innerHTML = autoplay ? '<path d="M9 6v12M15 6v12"/>' : '<path d="m9 5 10 7-10 7Z"/>';
  }
  autoplayButton.addEventListener('click', () => {autoplay = !autoplay; elapsed = 0; updateAutoplayButton();});
  reducedMotion.addEventListener('change', () => {if (reducedMotion.matches) autoplay = false; updateAutoplayButton();});
  const gallery = document.querySelector('.project-gallery');
  gallery.addEventListener('pointerenter', event => {if(event.pointerType === 'mouse') hovering = true;});
  gallery.addEventListener('pointerleave', () => {hovering = false;});
  stage.addEventListener('focusin', () => {focused = true;});
  stage.addEventListener('focusout', event => {focused = stage.contains(event.relatedTarget);});

  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
    opener = button;
    document.getElementById(button.dataset.open).showModal();
  }));
  document.querySelectorAll('.site-dialog').forEach(dialog => {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const bounds = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {elapsed = 0; opener?.focus({preventScroll:true});});
  });
  document.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if ((event.target === document.body || event.target.closest('.project-gallery')) && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault(); showProject(active + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });
  document.addEventListener('visibilitychange', () => {lastFrame = 0;});
  function frame(timestamp) {
    const delta = lastFrame ? Math.min(timestamp - lastFrame, 100) : 0;
    lastFrame = timestamp;
    const paused = !autoplay || hovering || focused || document.hidden || document.querySelector('dialog[open]');
    if (!paused) elapsed += delta;
    document.getElementById('progress-fill').style.transform = `scaleX(${elapsed / interval})`;
    if (elapsed >= interval) showProject(active + 1);
    window.requestAnimationFrame(frame);
  }
  const linkedProject = projects.findIndex(project => '#' + project.id === location.hash);
  if (linkedProject >= 0) showProject(linkedProject, false, true);
  updateAutoplayButton();
  window.requestAnimationFrame(frame);
  window.addEventListener('load', () => {
    [...new Set(projects.map(project => project.background))].forEach(background => {const image = new Image(); image.src = asset + background;});
  }, {once:true});
})();
