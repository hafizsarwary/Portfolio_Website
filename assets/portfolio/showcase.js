(() => {
  'use strict';
  const asset = 'assets/portfolio/';
  const projects = JSON.parse(document.getElementById('project-data').textContent);
  document.documentElement.classList.add('js');
  const rail = document.getElementById('project-rail');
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
  rail.querySelectorAll('.project-card').forEach((card, i) => {
    const button = card.querySelector('.preview-button');
    button.addEventListener('click', () => showProject(i, true));
    button.title = `Preview ${projects[i].title}`;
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
      document.getElementById('project-link').href = `projects/${project.id}.html`;
      document.getElementById('project-link-label').textContent = 'Read case study';
      document.getElementById('repository-link').href = `projects/${project.id}.html#resources`;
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

  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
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
