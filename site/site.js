const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// --- Live plate -----------------------------------------------------------
const FRAME_MS = 66;
const SECONDS_PER_CYCLE = 16;
const canvas = $('#plate');
const ctx = canvas.getContext('bitmaprenderer');
const deck = $('.deck');
const plateKeys = $$('[data-plate]');
const playButton = $('#play');
const worker = new Worker('./plate-worker.js');

let kind = 'coast';
let t = 0.12;
let playing = !reducedMotion.matches;
let visible = true;
let busy = false;
let stale = true;
let lastFrame = 0;

function requestFrame() {
  if (busy) return;
  const running = playing && visible && !document.hidden;
  if (!running && !stale) return;
  const now = performance.now();
  if (running && !stale) t += Math.min(now - lastFrame, 200) / 1000 / SECONDS_PER_CYCLE;
  lastFrame = now;
  stale = false;
  busy = true;
  worker.postMessage({ kind, width: canvas.width, height: canvas.height, t });
}

worker.onmessage = ({ data }) => {
  busy = false;
  if (data.kind === kind) ctx.transferFromImageBitmap(data.bitmap);
  setTimeout(requestFrame, stale ? 0 : Math.max(0, FRAME_MS - (performance.now() - lastFrame)));
};

function setPlaying(next) {
  playing = next;
  deck.classList.toggle('is-paused', !playing);
  playButton.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
  lastFrame = performance.now();
  requestFrame();
}

for (const key of plateKeys) {
  key.addEventListener('click', () => {
    kind = key.dataset.plate;
    for (const other of plateKeys) other.setAttribute('aria-pressed', String(other === key));
    canvas.setAttribute('aria-label', `Live procedural plate: ${kind}`);
    stale = true;
    requestFrame();
  });
}
playButton.addEventListener('click', () => setPlaying(!playing));
document.addEventListener('visibilitychange', requestFrame);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  requestFrame();
}).observe(canvas);
setPlaying(playing);

// --- Copy -----------------------------------------------------------------
const toast = $('#toast');
let toastTimer;
function say(message) {
  toast.textContent = message;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1800);
}
document.addEventListener('click', async (event) => {
  const source = event.target.closest('[data-copy]');
  if (!source) return;
  const text = source.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    say(text.includes('\n') || text.length > 60 ? 'Code copied' : `Copied ${text}`);
  } catch {
    say('The browser blocked copying. Select the text instead.');
  }
});

// --- Install tabs ---------------------------------------------------------
const tabs = $$('[role="tab"]');
function selectTab(tab) {
  for (const other of tabs) {
    const active = other === tab;
    other.setAttribute('aria-selected', String(active));
    other.tabIndex = active ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !active;
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', ({ key }) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// --- Component demos ------------------------------------------------------
for (const keycap of $$('.demo .launch-keycap')) {
  keycap.addEventListener('click', () => {
    const pressed = String(keycap.dataset.pressed !== 'true');
    keycap.dataset.pressed = pressed;
    keycap.setAttribute('aria-pressed', pressed);
  });
}
for (const form of $$('.controls')) {
  const article = form.closest('.component');
  const stage = article.querySelector('.stage');
  const variants = JSON.parse(form.nextElementSibling.textContent);
  const range = form.querySelector('[type="range"]');
  form.addEventListener('input', ({ target }) => {
    const key = [...form.querySelectorAll(':checked')].map((input) => input.value).join(' ');
    const variant = variants.find((candidate) => candidate.key === key);
    let { source } = variant;
    if (target !== range) stage.innerHTML = variant.html;
    if (range) {
      const { prop, variable, unit } = range.dataset;
      stage.querySelector(`[style*="${variable}"]`).style.setProperty(variable, range.value + unit);
      source = source.replace(new RegExp(`${prop}=\\{[^}]*\\}`), `${prop}={${range.value}}`);
      range.nextElementSibling.value = range.value;
    }
    article.querySelector('.code code').textContent = source;
    article.querySelector('.copy').dataset.copy = source;
  });
}

// --- Motion ---------------------------------------------------------------
const runner = $('#runner');
let atEnd = false;
$('#replay').addEventListener('click', () => {
  const distance = runner.parentElement.clientWidth - runner.offsetWidth - 36;
  const from = getComputedStyle(runner).transform;
  atEnd = !atEnd;
  runner.animate([{ transform: from }, { transform: `translateX(${atEnd ? distance : 0}px)` }], {
    duration: reducedMotion.matches ? 0 : 520,
    easing: getComputedStyle(document.documentElement).getPropertyValue('--bay-ease-snap').trim(),
    fill: 'forwards',
  });
});

// --- Variable filter ------------------------------------------------------
const rows = [...$('#variable-rows').rows];
$('#filter').addEventListener('input', ({ target }) => {
  const query = target.value.trim().toLowerCase();
  let count = 0;
  for (const row of rows) {
    row.hidden = !row.dataset.search.includes(query);
    if (!row.hidden) count += 1;
  }
  $('#filter-count').value = `${count} ${count === 1 ? 'variable' : 'variables'}`;
  $('#filter-empty').hidden = count > 0;
});

// --- Current section in the top bar ---------------------------------------
const links = new Map($$('.topbar nav a').map((link) => [link.hash.slice(1), link]));
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = links.get(target.id);
      if (isIntersecting) link?.setAttribute('aria-current', 'true');
      else link?.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-40% 0px -59% 0px' },
);
for (const section of $$('main > section')) sectionObserver.observe(section);

// --- Jump dialog ----------------------------------------------------------
const jump = $('#jump');
const jumpInput = $('#jump-input');
const jumpList = $('#jump-list');
const goTo = (id) => () => {
  location.hash = id;
};
const destinations = [
  ...$$('main > section[id]:not(#top)').map(({ id }) => ({ label: $(`#${id} h2`).textContent, kind: 'Section', run: goTo(id) })),
  ...$$('.component').map(({ id }) => ({ label: $(`#${id} h3`).textContent, kind: 'Component', run: goTo(id) })),
  ...plateKeys.map((key) => ({
    label: key.dataset.plate,
    kind: 'Canvas plate',
    run: () => {
      goTo('top')();
      key.click();
    },
  })),
  ...$$('#variable-rows [data-copy]').map((button) => ({ label: button.textContent, kind: 'Copy variable', run: () => button.click() })),
];
destinations.forEach((item, i) => {
  item.option = document.createElement('li');
  item.option.id = `jump-${i}`;
  item.option.setAttribute('role', 'option');
  const label = document.createElement('span');
  const kindLabel = document.createElement('small');
  label.textContent = item.label;
  kindLabel.textContent = item.kind;
  item.option.append(label, kindLabel);
  item.option.addEventListener('click', () => choose(item));
});
let matches = [];
let active = 0;

function setActive(index) {
  matches[active]?.option.removeAttribute('aria-selected');
  active = index;
  const option = matches[active]?.option;
  option?.setAttribute('aria-selected', 'true');
  option?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  jumpInput.setAttribute('aria-activedescendant', option?.id ?? '');
}
function search() {
  const query = jumpInput.value.trim().toLowerCase();
  matches[active]?.option.removeAttribute('aria-selected');
  matches = destinations.filter(({ label, kind: type }) => `${label} ${type}`.toLowerCase().includes(query));
  jumpList.replaceChildren(...matches.map(({ option }) => option));
  $('#jump-empty').hidden = matches.length > 0;
  setActive(0);
}
function choose(item) {
  jump.close();
  item.run();
}
function openJump() {
  jumpInput.value = '';
  jump.showModal();
  search();
}
const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
$('#jump-open kbd').textContent = isApple ? '⌘K' : 'Ctrl K';
$('#jump-open').addEventListener('click', openJump);
document.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() !== 'k' || !(isApple ? event.metaKey : event.ctrlKey)) return;
  event.preventDefault();
  if (jump.open) jump.close();
  else openJump();
});
jumpInput.addEventListener('input', search);
jumpInput.addEventListener('keydown', (event) => {
  if (event.isComposing || !matches.length) return;
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step) setActive((active + step + matches.length) % matches.length);
  else if (event.key === 'Enter') choose(matches[active]);
  else return;
  event.preventDefault();
});
jump.addEventListener('click', ({ target }) => {
  if (target === jump) jump.close();
});
