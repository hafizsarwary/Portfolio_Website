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
  let opener = null;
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
    document.querySelector('.gallery-position').setAttribute('aria-label', `Project ${active + 1} of ${projects.length}`);
    document.querySelectorAll('.project-segment').forEach((segment, j) => segment.setAttribute('aria-pressed', String(j === active)));
    const selected = rail.children[active];
    const inset = parseFloat(window.getComputedStyle(rail).paddingLeft);
    rail.scrollTo({left:Math.max(0, selected.offsetLeft - rail.offsetLeft - inset), behavior:reducedMotion.matches || immediate ? 'instant' : 'smooth'});
    changeBackground(project, requestId);
    if (manual) {
      document.getElementById('slide-announcement').textContent = `Featured project ${active + 1} of ${projects.length}: ${project.title}.`;
      window.history.replaceState(null, '', '#' + project.id);
    }
  }

  document.getElementById('previous-project').addEventListener('click', () => showProject(active - 1, true));
  document.getElementById('next-project').addEventListener('click', () => showProject(active + 1, true));
  const segments = [...document.querySelectorAll('.project-segment')];
  segments.forEach((segment, i) => {
    segment.addEventListener('click', () => showProject(i, true));
    segment.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (i + 1) % projects.length;
      if (event.key === 'ArrowLeft') target = (i - 1 + projects.length) % projects.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = projects.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      showProject(target, true);
      segments[target].focus({preventScroll:true});
    });
  });
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      showProject(active + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });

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
    dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  });
  const linkedProject = projects.findIndex(project => '#' + project.id === location.hash);
  if (linkedProject >= 0) showProject(linkedProject, false, true);
})();
