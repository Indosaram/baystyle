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
$('[data-marker-progress]').addEventListener('input', ({ target }) => {
  target.closest('.demo').querySelector('.launch-marker__stroke').style.setProperty('--marker-progress', target.value);
  target.nextElementSibling.value = Number(target.value).toFixed(2);
});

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
