const hero = document.getElementById('hero');
const bgDay = document.getElementById('bgDay');
const calendarSplit = document.getElementById('calendarSplit');
const leftHalf = document.getElementById('leftHalf');
const rightHalf = document.getElementById('rightHalf');
const bottomDots = document.getElementById('bottomDots');
const navCalendar = document.getElementById('navCalendar');
const targetLogo = document.getElementById('targetLogo');
const introOverlay = document.getElementById('introOverlay');
const welcomeLine = document.getElementById('welcomeLine');
const brandFlyer = document.getElementById('brandFlyer');
const introSub = document.getElementById('introSub');
const startBtn = document.getElementById('startBtn');

const riddleTrigger = document.getElementById('riddleTrigger');
const riddleCard = document.getElementById('riddleCard');
const riddleDayLabel = document.getElementById('riddleDayLabel');
const riddleText = document.getElementById('riddleText');
const riddleTimerFill = document.getElementById('riddleTimerFill');

const lostBanner = document.getElementById('lostBanner');
const lostBannerSub = document.getElementById('lostBannerSub');

const lockBackdrop = document.getElementById('lockBackdrop');
const lockCard = document.getElementById('lockCard');
const lockTitle = document.getElementById('lockTitle');
const lockInput = document.getElementById('lockInput');
const lockError = document.getElementById('lockError');
const lockCancel = document.getElementById('lockCancel');
const lockSubmit = document.getElementById('lockSubmit');

const progressDoneNum = document.getElementById('progressDoneNum');

const DAY_PASSWORDS = {
  1: 'frost1', 2: 'ice2', 3: 'snow3', 4: 'chill4', 5: 'glacier5', 6: 'flurry6',
  7: 'north7', 8: 'arctic8', 9: 'crystal9', 10: 'pine10', 11: 'ember11', 12: 'depth12',
  13: 'tide13', 14: 'breeze14', 15: 'winter15', 16: 'frost16', 17: 'polar17', 18: 'solstice18',
  19: 'hoarfrost19', 20: 'icicle20', 21: 'starlight21', 22: 'aurora22', 23: 'jingle23', 24: 'eve24'
};

const DAY_RIDDLES = {
  1: 'I pinch your nose,\nfreeze the dew, and\npaint your window\nin icy hue.',
  2: 'A crystal block\nupon a lake,\na freezing cold that\nbones will ache.',
  3: 'I fall from heaven,\nsoft and white,\na silent blanket\nin the night.',
  4: 'A biting touch that\nmakes you shiver,\na breath of frost\nupon the river.',
  5: 'A massive, ancient\nriver of ice,\nmoving so slow it\nfreezes twice.',
  6: 'A sudden flurry\nof swirling snow,\na brief white dance\nbefore I go.',
  7: 'A needle points to\nmy frozen domain,\nwhere icy starlight\nand shadows reign.',
  8: 'High at the crown\nof the spinning Earth,\na world of ice that\ngave me birth.',
  9: 'Clear as a gem,\nI am born of the cold,\na fractal of water\nfor winter to hold.',
  10: 'Evergreen needles\nin snowy grace,\nI keep my scent in\na freezing place.',
  11: 'A glowing spark in\nthe hearth so deep,\nthat keeps the winter\nmemories asleep.',
  12: 'What lies far below\nwhere the cold is profound,\na dark, freezing\ndistance in ocean or sky?',
  13: 'Rising and falling with\nthe pale moon\'s hand,\nI crash frozen waves\non icy sand.',
  14: 'A gentle wind,\na freezing sigh,\nthat stirs the bare\nbranches under the sky.',
  15: 'The darkest season,\nthe coldest reign,\nwhere shadows and\nblizzards come again.',
  16: 'Crystalized moisture\non grass and tree,\nwhat morning chill\ncreates for you to see?',
  17: 'I belong to the\nfrozen, faraway ends,\nwhere the icy gale\nnever bends.',
  18: 'The turning of year,\nthe longest of nights,\na standstill of sun\nbeneath winter\'s lights.',
  19: 'Like frozen feathers\non twig and bough,\nI am the ancient,\nfuzzy frost of now.',
  20: 'A spear of frozen\ntears that grows,\nhanging from eaves\nas the cold wind blows.',
  21: 'A distant, glittering\nnight-sky guide,\nshining forever while\nshadows hide.',
  22: 'I dance in the heavens,\ngreen, violet and bright,\npainting the cold of the\nnorthern night.',
  23: 'A festive ring of a\ntiny bell, a song in\nthe snow that horses\nknow well.',
  24: 'The shadowy time of\nanticipation and grace,\njust before the dawn\nor a feast takes place.'
};

const DAY_CONTENT = {
  1: { title: 'First Frost', message: 'The winter sea freezes over, and the first cube cracks open to reveal a narrow fissure in the ice.', note: 'Sleepy sleepy bear, in his hat sometimes hes there' },
  2: { title: 'Thin Ice', message: 'Pale blue ice shelves groan under pressure as you step onto the frozen edge of the crack.', note: 'Above the cage bays the red tree lies, where the tree stays below secret waits.' },
  3: { title: 'Drifting Snow', message: 'Wind-driven flurries sweep across the bay, half-hiding the dark split leading downward.', note: 'Where she lays at night, there she dreams every time, up on a time theres a green pipe in the sky, where dreams wait for her every time.' },
  4: { title: 'North Wind Chill', message: 'Sharp cold stings the air as you lower yourself past jagged walls of sea ice.', note: 'The game of life, the move of night, but in every dark theres some light' },
  5: { title: 'Glacier Shelf', message: 'Thick cobalt ledges step down into quiet shadow where surface wind fades.', note: 'December 5 · Upper Ledge' },
  6: { title: 'Winter Flurry', message: 'Loose ice crystals sift down through the narrow gap like slow underwater snow.', note: 'December 6 · Falling Rime' },
  7: { title: 'Northern Drift', message: 'Deep currents hum beneath the ice floor as the crack narrows and twists.', note: 'December 7 · Sub-Ice Current' },
  8: { title: 'Arctic Mirror', message: 'Smooth walls of black-blue ice reflect faint shafts of cold light from above.', note: 'December 8 · Ice Corridor' },
  9: { title: 'Crystal Lattice', message: 'Geometric frost clusters catch the dim glow along the cavern walls.', note: 'December 9 · Frost Vault' },
  10: { title: 'Frostbitten Pine', message: 'Frozen driftwood and brash ice wedged in the trench creak softly in the dark.', note: 'December 10 · Deep Trench' },
  11: { title: 'Winter Ember', message: 'A faint cyan pulse flickers ahead in the gloom, closer to the bottom of the crack.', note: 'December 11 · Faint Glow' },
  12: { title: 'Frost Shark Egg', message: 'Deep inside the crack sits a small blue glowing egg—and stirring inside is a mini frost shark.', note: 'December 12 · Mini Frost Shark' },
  13: { title: 'Frozen Tide', message: 'With the mini frost shark beside you, cold water surges gently along the lower ice floor.', note: 'December 13 · Hatchling Bond' },
  14: { title: 'Icy Breeze', message: 'A draft from higher up signals an opening—time to trace the crack back toward the surface.', note: 'December 14 · Upward Draft' },
  15: { title: 'Deep Winter', message: 'The mini frost shark darts ahead through icy arches as you climb out of the deep trench.', note: 'December 15 · Rising Path' },
  16: { title: 'Silver Frost', message: 'Brighter ice walls glimmer around you as you ascend past the mid-depth ledges.', note: 'December 16 · Silver Ascent' },
  17: { title: 'Polar Horizon', message: 'Through a break in the ice wall, a pale winter horizon comes back into view.', note: 'December 17 · Edge of Light' },
  18: { title: 'Solstice Approach', message: 'You clear the mouth of the crack as long twilight settles over the frozen sea.', note: 'December 18 · Out of the Crack' },
  19: { title: 'Hoarfrost Veil', message: 'Feathery frost coats the outer ice field while your frost shark circles steadily in the shallows.', note: 'December 19 · Open Ice' },
  20: { title: 'Glass Icicles', message: 'Clear icicles chime softly above the bay as the frost shark noticeably grows longer.', note: 'December 20 · Early Growth' },
  21: { title: 'Winter Starlight', message: 'Sharp stars pierce the dark sky, bathing the growing frost shark in silver light.', note: 'December 21 · Starlit Bay' },
  22: { title: 'Aurora Ribbons', message: 'Green and gold northern glow ribbons ripple overhead, feeding energy into the frozen sea.', note: 'December 22 · Northern Glow' },
  23: { title: 'Final Countdown', message: 'Under swirling aurora arcs, your frost shark surges in size with sleek, glowing fins.', note: 'December 23 · Rising Tide' },
  24: { title: 'Frost Shark Ascendant', message: 'Beneath the full northern glow on Christmas Eve, your frost shark reaches its full, mighty size across the frozen sea.', note: 'December 24 · Christmas Eve' }
};

const SPECIAL_DAYS = new Set([1, 12, 24]);
const SPECIAL_LABELS = {
  1: 'First Frost',
  12: 'Midwinter Depth',
  24: 'Christmas Eve'
};

const STAGE_MS = 24 * 60 * 60 * 1000;
const STORAGE_KEY = 'frostocean_calendar_v3';

function defaultDayRecord() {
  return {
    status: 'locked',
    cooldownUntil: null,
    windowDeadline: null
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const map = {};
      for (let d = 1; d <= 24; d++) {
        map[d] = { ...defaultDayRecord(), ...(parsed[d] || {}) };
      }
      return map;
    }
  } catch (_) {}

  const fresh = {};
  for (let d = 1; d <= 24; d++) fresh[d] = defaultDayRecord();
  return fresh;
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dayStates));
  } catch (_) {}
}

function getDayEntry(day) {
  return DAY_CONTENT[day] || {
    title: `Day ${day}`,
    message: '',
    note: `December ${day}`
  };
}

function renderDayContentHtml(day) {
  const entry = getDayEntry(day);
  return `
    <div class="day-custom-title">${entry.title}</div>
    <div class="day-custom-message">${entry.message}</div>
    ${entry.note ? `<div class="day-custom-note">${entry.note}</div>` : ''}
  `;
}

const dayStates = loadProgress();
const cubeElements = {};
const dotElements = {};
const timerElements = {};

let pendingLockDay = null;
let pendingLockCube = null;
let currentState = null;
let isTransitioning = false;
let lostBannerTimer = null;
let riddleHideTimer = null;
let riddleCleanupTimer = null;
let hasPlayedEntryFlyer = false;

function getActiveYellowDays() {
  const yellow = [];
  for (let day = 1; day <= 24; day++) {
    const rec = dayStates[day];
    if (rec.status === 'locked' && rec.windowDeadline) {
      yellow.push(day);
    }
  }
  return yellow;
}

function hideRiddleNow() {
  if (riddleHideTimer) clearTimeout(riddleHideTimer);
  if (riddleCleanupTimer) clearTimeout(riddleCleanupTimer);
  riddleCard.classList.remove('show');
  riddleCard.classList.add('fading');
  riddleTimerFill.classList.remove('running');
  riddleCleanupTimer = setTimeout(() => {
    riddleCard.classList.remove('fading');
  }, 760);
}

function showRiddleForDay(day) {
  const riddle = DAY_RIDDLES[day] || 'A quiet frost lingers over the sea.';
  riddleDayLabel.textContent = `DECEMBER ${day}`;
  riddleText.textContent = riddle;

  if (riddleHideTimer) clearTimeout(riddleHideTimer);
  if (riddleCleanupTimer) clearTimeout(riddleCleanupTimer);

  riddleCard.classList.remove('fading');
  riddleCard.classList.remove('show');
  riddleTimerFill.classList.remove('running');
  riddleTimerFill.style.transform = 'scaleX(1)';
  riddleCard.getBoundingClientRect();

  riddleCard.classList.add('show');
  requestAnimationFrame(() => {
    riddleTimerFill.classList.add('running');
  });

  riddleHideTimer = setTimeout(() => {
    hideRiddleNow();
  }, 5000);
}

function launchMysteriousFlyerToCorner() {
  if (getActiveYellowDays().length === 0) return;

  const triggerRect = riddleTrigger.getBoundingClientRect();
  const targetX = triggerRect.width ? Math.round(triggerRect.left + triggerRect.width / 2 - 14) : Math.round(window.innerWidth - 58);
  const targetY = triggerRect.height ? Math.round(triggerRect.top + triggerRect.height / 2 - 14) : Math.round(window.innerHeight - 48);

  const flyer = document.createElement('div');
  flyer.className = 'mysterious-flyer';
  flyer.style.setProperty('--fly-target-x', `${targetX}px`);
  flyer.style.setProperty('--fly-target-y', `${targetY}px`);
  flyer.innerHTML = `
    <div class="mysterious-flyer-tail"></div>
    <div class="mysterious-flyer-core"></div>
  `;
  document.body.appendChild(flyer);

  requestAnimationFrame(() => {
    flyer.classList.add('active');
    requestAnimationFrame(() => {
      flyer.classList.add('arrived');
    });
  });

  setTimeout(() => {
    riddleTrigger.classList.remove('landed');
    riddleTrigger.getBoundingClientRect();
    riddleTrigger.classList.add('landed');
    flyer.remove();
  }, 1580);
}

function syncRiddleTriggerVisibility() {
  const yellowDays = getActiveYellowDays();
  if (yellowDays.length > 0) {
    riddleTrigger.classList.add('visible');
  } else {
    riddleTrigger.classList.remove('visible', 'landed');
    hideRiddleNow();
  }
}

riddleTrigger.addEventListener('click', () => {
  const yellowDays = getActiveYellowDays();
  if (yellowDays.length === 0) return;
  showRiddleForDay(yellowDays[0]);
});

riddleCard.addEventListener('click', () => {
  hideRiddleNow();
});

function updateSplitDistance() {
  if (window.innerWidth <= 900) {
    document.documentElement.style.setProperty('--split-x', '0px');
    return;
  }

  const halfRect = leftHalf.getBoundingClientRect();
  const gap = 20;
  const centerToOuterEdge = halfRect.width + gap / 2;
  const maxAllowedShift = Math.max(0, window.innerWidth / 2 - centerToOuterEdge - 92);
  document.documentElement.style.setProperty('--split-x', `${Math.round(maxAllowedShift)}px`);
}

// Snow / frost background canvas
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let flakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  updateSplitDistance();
}

function createFlakes() {
  const count = Math.min(95, Math.floor(window.innerWidth / 18));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.0 + 0.6,
    vy: Math.random() * 0.55 + 0.2,
    vx: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.48 + 0.16,
    drift: Math.random() * Math.PI * 2
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    f.drift += 0.012;
    f.x += f.vx + Math.sin(f.drift) * 0.18;
    f.y += f.vy;

    if (f.y > canvas.height + 6) f.y = -6;
    if (f.x > canvas.width + 6) f.x = -6;
    if (f.x < -6) f.x = canvas.width + 6;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220, 244, 255, ${f.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawSnow);
}

function shatterCube(day) {
  const cube = cubeElements[day];
  if (!cube) return;
  const rect = cube.getBoundingClientRect();
  const cols = 3;
  const rows = 3;
  const pw = rect.width / cols;
  const ph = rect.height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const piece = document.createElement('div');
      piece.className = 'shard-piece';
      piece.style.width = `${pw}px`;
      piece.style.height = `${ph}px`;
      piece.style.left = `${rect.left + c * pw}px`;
      piece.style.top = `${rect.top + r * ph}px`;
      piece.style.borderRadius = '4px';
      document.body.appendChild(piece);

      const dx = (c - 1) * 82 + (Math.random() - 0.5) * 48;
      const dy = (r - 1) * 82 + 44 + Math.random() * 48;
      const rot = (Math.random() - 0.5) * 165;

      requestAnimationFrame(() => {
        piece.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(0.52)`;
        piece.style.opacity = '0';
      });

      setTimeout(() => piece.remove(), 1120);
    }
  }
}

function showLostDayFeedback(day) {
  shatterCube(day);
  lostBannerSub.textContent = `DECEMBER ${day}`;
  lostBanner.classList.remove('show');
  lostBanner.getBoundingClientRect();
  lostBanner.classList.add('show');

  if (lostBannerTimer) clearTimeout(lostBannerTimer);
  lostBannerTimer = setTimeout(() => {
    lostBanner.classList.remove('show');
  }, 1750);
}

function formatRemaining(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function scheduleNextDayCycle(previousDay, baseTime = Date.now()) {
  const nextDay = previousDay + 1;
  if (
    nextDay <= 24 &&
    dayStates[nextDay].status === 'locked' &&
    !dayStates[nextDay].cooldownUntil &&
    !dayStates[nextDay].windowDeadline
  ) {
    dayStates[nextDay].cooldownUntil = baseTime + STAGE_MS;
  }
}

function syncVisualStates(now = Date.now(), animateMiss = false) {
  let changed = false;

  for (let day = 1; day <= 24; day++) {
    const rec = dayStates[day];
    if (rec.status !== 'locked') continue;

    if (rec.cooldownUntil && now >= rec.cooldownUntil) {
      const finishedAt = rec.cooldownUntil;
      rec.cooldownUntil = null;
      rec.windowDeadline = finishedAt + STAGE_MS;
      changed = true;
    }

    if (rec.windowDeadline && now >= rec.windowDeadline) {
      const expiredAt = rec.windowDeadline;
      rec.status = 'missed';
      rec.windowDeadline = null;
      changed = true;
      if (animateMiss) shatterCube(day);
      scheduleNextDayCycle(day, expiredAt);
    }
  }

  if (changed) saveProgress();

  let doneCount = 0;
  let missedCount = 0;

  for (let day = 1; day <= 24; day++) {
    const rec = dayStates[day];
    const cube = cubeElements[day];
    const dot = dotElements[day];
    const timerEl = timerElements[day];
    const isSpecial = SPECIAL_DAYS.has(day);

    cube.classList.remove('locked', 'unlocked', 'broken', 'cooling-down', 'window-active', 'special-1', 'special-12', 'special-24');
    dot.classList.remove('status-green', 'status-yellow', 'status-red');

    if (rec.status === 'unlocked') {
      doneCount++;
      cube.classList.add('unlocked');
      if (isSpecial) cube.classList.add(`special-${day}`);
      dot.classList.add('status-green');
      timerEl.textContent = '';
    } else if (rec.status === 'missed') {
      missedCount++;
      cube.classList.add('broken');
      dot.classList.add('status-red');
      timerEl.textContent = '';
    } else {
      cube.classList.add('locked');
      if (rec.windowDeadline) {
        cube.classList.add('window-active');
        dot.classList.add('status-yellow');
        timerEl.textContent = `OPEN ${formatRemaining(rec.windowDeadline - now)}`;
      } else if (rec.cooldownUntil) {
        cube.classList.add('cooling-down');
        timerEl.textContent = `WAIT ${formatRemaining(rec.cooldownUntil - now)}`;
      } else {
        timerEl.textContent = '';
      }
    }
  }

  document.documentElement.style.setProperty('--progress-ratio', String(doneCount / 24));
  document.documentElement.style.setProperty('--missed-ratio', String(missedCount / 24));
  progressDoneNum.textContent = String(doneCount).padStart(2, '0');
  syncRiddleTriggerVisibility();
}

// Build 24 cubes & 24 bottom dots
for (let day = 1; day <= 24; day++) {
  const cube = document.createElement('div');
  const isSpecial = SPECIAL_DAYS.has(day);
  cube.className = 'cube locked';
  cube.dataset.day = day;
  cube.innerHTML = `
    ${isSpecial ? '<span class="cube-special-icon" aria-hidden="true"></span>' : ''}
    <span class="cube-lock">🔒</span>
    <span class="month">Dec</span>
    <span class="day">${day}</span>
    <span class="cube-timer"></span>
  `;

  timerElements[day] = cube.querySelector('.cube-timer');
  cubeElements[day] = cube;

  cube.addEventListener('mousemove', (e) => {
    const rect = cube.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const maxTilt = 12;
    cube.style.setProperty('--rx', `${(-ny * maxTilt).toFixed(2)}deg`);
    cube.style.setProperty('--ry', `${(nx * maxTilt).toFixed(2)}deg`);
    cube.classList.add('tilting');
  });

  cube.addEventListener('mouseleave', () => {
    cube.classList.remove('tilting');
    cube.style.setProperty('--rx', '0deg');
    cube.style.setProperty('--ry', '0deg');
  });

  cube.addEventListener('click', () => handleDateClick(cube, day));

  if (day <= 12) {
    leftHalf.appendChild(cube);
  } else {
    rightHalf.appendChild(cube);
  }

  const dot = document.createElement('span');
  dot.className = 'dot';
  dot.title = `Day ${day}`;
  dot.addEventListener('click', () => handleDateClick(cubeElements[day], day));
  dotElements[day] = dot;
  bottomDots.appendChild(dot);
}

syncVisualStates(Date.now(), false);
setInterval(() => syncVisualStates(Date.now(), true), 1000);

resizeCanvas();
createFlakes();
drawSnow();
window.addEventListener('resize', () => {
  resizeCanvas();
  createFlakes();
});

// Intro sequence
requestAnimationFrame(() => {
  setTimeout(() => { welcomeLine.classList.add('show'); }, 220);
  setTimeout(() => { introSub.classList.add('show'); }, 1050);
});

startBtn.addEventListener('click', () => {
  if (introOverlay.classList.contains('starting')) return;

  const startRect = brandFlyer.getBoundingClientRect();
  const targetRect = targetLogo.getBoundingClientRect();
  const computedStart = window.getComputedStyle(brandFlyer);

  brandFlyer.style.top = `${startRect.top}px`;
  brandFlyer.style.left = `${startRect.left}px`;
  brandFlyer.style.fontSize = computedStart.fontSize;
  brandFlyer.style.letterSpacing = computedStart.letterSpacing;

  document.body.appendChild(brandFlyer);
  brandFlyer.classList.add('flying');
  brandFlyer.getBoundingClientRect();

  introOverlay.classList.add('starting');

  brandFlyer.style.top = `${targetRect.top}px`;
  brandFlyer.style.left = `${targetRect.left}px`;
  brandFlyer.style.fontSize = '13px';
  brandFlyer.style.letterSpacing = '2.5px';

  hero.classList.remove('blurred');

  if (!hasPlayedEntryFlyer) {
    hasPlayedEntryFlyer = true;
    setTimeout(() => {
      launchMysteriousFlyerToCorner();
    }, 380);
  }

  setTimeout(() => {
    targetLogo.classList.remove('logo-hidden');
    brandFlyer.remove();
    introOverlay.classList.add('done');
    introOverlay.remove();
  }, 2050);
});

// Password modal controls
function openLockPrompt(cube, day) {
  pendingLockDay = day;
  pendingLockCube = cube;
  lockTitle.textContent = `DAY ${day}`;
  lockInput.value = '';
  lockInput.classList.remove('error');
  lockError.textContent = '';
  lockCard.classList.remove('shake');
  lockBackdrop.classList.add('open');
  setTimeout(() => lockInput.focus(), 40);
}

function closeLockPrompt() {
  pendingLockDay = null;
  pendingLockCube = null;
  lockBackdrop.classList.remove('open');
}

function completeUnlock(cube, day, shouldOpenView = true) {
  const now = Date.now();
  dayStates[day].status = 'unlocked';
  dayStates[day].cooldownUntil = null;
  dayStates[day].windowDeadline = null;
  scheduleNextDayCycle(day, now);
  saveProgress();

  cube.classList.add('frost-breaking');
  syncVisualStates(Date.now(), false);
  setTimeout(() => cube.classList.remove('frost-breaking'), 420);

  if (!shouldOpenView) return;

  if (currentState) {
    isTransitioning = true;
    closeCurrentDate(() => {
      isTransitioning = false;
      openDate(cube, day);
    });
  } else {
    openDate(cube, day);
  }
}

function submitPassword() {
  if (pendingLockDay === null || !pendingLockCube) return;
  const day = pendingLockDay;
  const cube = pendingLockCube;
  const rec = dayStates[day];
  const now = Date.now();

  if (rec.status === 'locked' && rec.cooldownUntil && now < rec.cooldownUntil) {
    lockError.textContent = `Cooldown active (${formatRemaining(rec.cooldownUntil - now)})`;
    lockInput.classList.add('error');
    lockCard.classList.remove('shake');
    lockCard.getBoundingClientRect();
    lockCard.classList.add('shake');
    return;
  }

  if (lockInput.value.trim() === DAY_PASSWORDS[day]) {
    closeLockPrompt();
    completeUnlock(cube, day, true);
  } else {
    lockError.textContent = 'Incorrect password';
    lockInput.classList.add('error');
    lockCard.classList.remove('shake');
    lockCard.getBoundingClientRect();
    lockCard.classList.add('shake');
    lockInput.select();
  }
}

lockSubmit.addEventListener('click', submitPassword);
lockCancel.addEventListener('click', closeLockPrompt);
lockInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitPassword();
  if (e.key === 'Escape') closeLockPrompt();
});
lockBackdrop.addEventListener('click', (e) => {
  if (e.target === lockBackdrop) closeLockPrompt();
});

// Special animations for Days 1, 12, and 24
function launchSpecialFx(day, originX, originY, timers) {
  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'fx-canvas';
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
  const fxCtx = fxCanvas.getContext('2d');
  document.body.appendChild(fxCanvas);

  const stage = document.createElement('div');
  stage.className = 'shape-stage';

  if (day === 1) {
    stage.innerHTML = `
      <div class="d1-ring"></div>
      <div class="d1-ring secondary"></div>
      <div class="d1-diamond tl"></div>
      <div class="d1-diamond tr"></div>
      <div class="d1-diamond bl"></div>
      <div class="d1-diamond br"></div>
    `;
  } else if (day === 12) {
    stage.innerHTML = `
      <div class="d12-vortex-glow"></div>
      <div class="d12-frame outer"></div>
      <div class="d12-frame inner"></div>
      <div class="d12-cross-line diag-a"></div>
      <div class="d12-cross-line diag-b"></div>
    `;
  } else if (day === 24) {
    stage.innerHTML = `
      <div class="d24-aurora"></div>
      <div class="d24-ring r1"></div>
      <div class="d24-ring r2"></div>
      <div class="d24-ring r3"></div>
      <div class="d24-star-square"></div>
      <div class="d24-star-square alt"></div>
    `;
  }

  document.body.appendChild(stage);
  requestAnimationFrame(() => stage.classList.add('visible'));

  const persistEl = document.createElement('div');
  persistEl.className = `special-persist day-${day}`;
  persistEl.innerHTML = `
    <div class="persist-aura"></div>
    <div class="persist-corner tl"></div>
    <div class="persist-corner tr"></div>
    <div class="persist-corner bl"></div>
    <div class="persist-corner br"></div>
    <div class="persist-badge">
      <div class="persist-emblem"></div>
      <div class="persist-tag">${SPECIAL_LABELS[day]}</div>
    </div>
  `;
  document.body.appendChild(persistEl);

  const count = day === 24 ? 145 : day === 12 ? 95 : 68;
  const duration = day === 24 ? 3500 : day === 12 ? 2700 : 2250;
  const startTime = performance.now();

  const particles = Array.from({ length: count }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.35;
    const speed = day === 12
      ? Math.random() * 4.2 + 2.2
      : day === 24
        ? Math.random() * 5.2 + 1.8
        : Math.random() * 3.6 + 1.5;

    let color = 'rgba(185, 236, 255, 0.9)';
    if (day === 12) {
      color = idx % 3 === 0 ? 'rgba(85, 215, 255, 0.95)' : idx % 3 === 1 ? 'rgba(215, 248, 255, 0.9)' : 'rgba(54, 152, 240, 0.85)';
    } else if (day === 24) {
      color = idx % 3 === 0 ? 'rgba(255, 226, 148, 0.96)' : idx % 3 === 1 ? 'rgba(145, 248, 224, 0.9)' : 'rgba(225, 246, 255, 0.92)';
    }

    return {
      x: originX + (Math.random() - 0.5) * 26,
      y: originY + (Math.random() - 0.5) * 26,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (day === 24 ? 1.1 : 0.2),
      size: Math.random() * (day === 24 ? 3.8 : 3.0) + 1.1,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.14,
      shape: idx % 4 === 0 ? 'diamond' : idx % 5 === 0 ? 'triangle' : 'circle',
      color
    };
  });

  let rafId = null;
  let stopped = false;

  function renderParticles(now) {
    if (stopped) return;
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const fade = progress > 0.7 ? 1 - (progress - 0.7) / 0.3 : 1;

    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxCtx.save();
    fxCtx.globalAlpha = Math.max(0, fade);

    for (const p of particles) {
      if (day === 12) {
        const dx = p.x - originX;
        const dy = p.y - originY;
        const swirlForce = progress < 0.35 ? 0.045 : 0.015;
        p.vx += -dy * swirlForce * 0.04;
        p.vy += dx * swirlForce * 0.04;
      } else if (day === 24) {
        p.vy -= 0.015;
        p.vx += Math.sin(elapsed * 0.005 + p.angle) * 0.04;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.986;
      p.vy *= 0.986;
      p.angle += p.spin;

      fxCtx.save();
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.angle);
      fxCtx.fillStyle = p.color;
      fxCtx.shadowColor = p.color;
      fxCtx.shadowBlur = day === 24 ? 12 : 8;

      if (p.shape === 'diamond') {
        fxCtx.beginPath();
        fxCtx.moveTo(0, -p.size * 1.5);
        fxCtx.lineTo(p.size * 1.2, 0);
        fxCtx.lineTo(0, p.size * 1.5);
        fxCtx.lineTo(-p.size * 1.2, 0);
        fxCtx.closePath();
        fxCtx.fill();
      } else if (p.shape === 'triangle') {
        fxCtx.beginPath();
        fxCtx.moveTo(0, -p.size * 1.4);
        fxCtx.lineTo(p.size * 1.3, p.size * 1.1);
        fxCtx.lineTo(-p.size * 1.3, p.size * 1.1);
        fxCtx.closePath();
        fxCtx.fill();
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    fxCtx.restore();
    if (progress < 1) rafId = requestAnimationFrame(renderParticles);
  }

  rafId = requestAnimationFrame(renderParticles);

  timers.push(setTimeout(() => {
    stage.classList.add('fade-out');
    persistEl.classList.add('visible');
  }, duration - 850));

  timers.push(setTimeout(() => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    fxCanvas.remove();
    stage.remove();
  }, duration + 150));

  return {
    cleanup: () => {
      stopped = true;
      if (rafId) cancelAnimationFrame(rafId);
      fxCanvas.remove();
      stage.remove();
      persistEl.classList.add('hiding');
      setTimeout(() => persistEl.remove(), 460);
    }
  };
}

function clearTimers(state) {
  if (!state || !state.timers) return;
  state.timers.forEach((id) => clearTimeout(id));
  state.timers = [];
}

function handleDateClick(cube, day) {
  if (isTransitioning) return;
  syncVisualStates(Date.now(), true);

  if (dayStates[day].status === 'missed') {
    showLostDayFeedback(day);
    return;
  }

  if (dayStates[day].status === 'locked') {
    openLockPrompt(cube, day);
    return;
  }

  if (currentState) {
    if (currentState.day === day) return;
    isTransitioning = true;
    closeCurrentDate(() => {
      isTransitioning = false;
      openDate(cube, day);
    });
    return;
  }

  openDate(cube, day);
}

function openDate(cube, day) {
  updateSplitDistance();
  cube.classList.remove('tilting');
  cube.style.setProperty('--rx', '0deg');
  cube.style.setProperty('--ry', '0deg');

  const rect = cube.getBoundingClientRect();
  const timers = [];
  const isSpecial = SPECIAL_DAYS.has(day);

  bgDay.style.backgroundImage = `
    radial-gradient(circle at 50% 42%, rgba(165, 215, 245, 0.12) 0%, rgba(8, 14, 22, 0.65) 65%, rgba(4, 7, 12, 0.92) 100%),
    url('Dec${day}.jpg')
  `;
  hero.classList.add('day-open');
  cube.classList.add('picked-hidden');

  calendarSplit.classList.remove('split-slow-1', 'split-slow-12', 'split-slow-24');
  if (isSpecial) calendarSplit.classList.add(`split-slow-${day}`);

  const fxHandle = isSpecial
    ? launchSpecialFx(day, rect.left + rect.width / 2, rect.top + rect.height / 2, timers)
    : null;

  const overlay = document.createElement('div');
  overlay.className = isSpecial ? 'active-cube slow-1-5x' : 'active-cube';
  overlay.style.top = `${rect.top}px`;
  overlay.style.left = `${rect.left}px`;
  overlay.style.width = `${rect.width}px`;
  overlay.style.height = `${rect.height}px`;

  const headerEl = document.createElement('div');
  headerEl.className = isSpecial ? `active-date-header header-day-${day}` : 'active-date-header';
  headerEl.style.top = `${rect.top + rect.height / 2}px`;
  headerEl.style.left = `${rect.left + rect.width / 2}px`;
  headerEl.innerHTML = `
    <div class="month-morph">
      <span>DEC</span><span class="month-rest">EMBER</span>
    </div>
    <div class="active-day-num">${day}</div>
  `;

  const contentEl = document.createElement('div');
  contentEl.className = 'day-center-content';
  contentEl.innerHTML = renderDayContentHtml(day);

  document.body.appendChild(overlay);
  document.body.appendChild(headerEl);
  document.body.appendChild(contentEl);

  overlay.getBoundingClientRect();
  headerEl.getBoundingClientRect();
  contentEl.getBoundingClientRect();

  overlay.classList.add('fullscreen');
  headerEl.classList.add('top-center');
  leftHalf.classList.add('split-out');
  rightHalf.classList.add('split-out');

  const fadeDelay = day === 24 ? 1680 : isSpecial ? 1140 : 760;
  timers.push(setTimeout(() => {
    overlay.classList.add('transparent-done');
    contentEl.classList.add('visible');
  }, fadeDelay));

  currentState = { day, cube, overlay, headerEl, contentEl, fxHandle, timers };
}

function closeCurrentDate(onComplete) {
  if (!currentState) {
    if (onComplete) onComplete();
    return;
  }

  const { day, cube, overlay, headerEl, contentEl, fxHandle } = currentState;
  clearTimers(currentState);
  if (fxHandle) fxHandle.cleanup();
  if (contentEl) {
    contentEl.classList.remove('visible');
    contentEl.classList.add('closing');
  }
  currentState = null;

  const isSpecial = SPECIAL_DAYS.has(day);
  hero.classList.remove('day-open');
  leftHalf.classList.remove('split-out');
  rightHalf.classList.remove('split-out');

  const closeDuration = day === 24 ? 1830 : isSpecial ? 1290 : 860;

  setTimeout(() => {
    const rect = cube.getBoundingClientRect();
    overlay.classList.remove('transparent-done');
    overlay.classList.remove('fullscreen');
    overlay.style.top = `${rect.top}px`;
    overlay.style.left = `${rect.left}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height}px`;

    headerEl.classList.remove('top-center');
    headerEl.style.top = `${rect.top + rect.height / 2}px`;
    headerEl.style.left = `${rect.left + rect.width / 2}px`;
  }, 80);

  setTimeout(() => {
    cube.classList.remove('picked-hidden');
    calendarSplit.classList.remove('split-slow-1', 'split-slow-12', 'split-slow-24');
    overlay.remove();
    headerEl.remove();
    if (contentEl) contentEl.remove();
    if (onComplete) onComplete();
  }, closeDuration);
}

function resetCalendarView(e) {
  e.preventDefault();
  if (isTransitioning || !currentState) return;
  isTransitioning = true;
  closeCurrentDate(() => {
    isTransitioning = false;
  });
}

navCalendar.addEventListener('click', resetCalendarView);
targetLogo.addEventListener('click', resetCalendarView);

window.frostDev = {
  passwords: DAY_PASSWORDS,
  content: DAY_CONTENT,
  riddles: DAY_RIDDLES,
  triggerFlyer: launchMysteriousFlyerToCorner,
  showRiddle: showRiddleForDay,
  setDayContent(day, patch) {
    DAY_CONTENT[day] = { ...getDayEntry(day), ...patch };
    if (currentState && currentState.day === day && currentState.contentEl) {
      currentState.contentEl.innerHTML = renderDayContentHtml(day);
    }
  },
  unlockDay(day) {
    if (!DAY_PASSWORDS[day]) return;
    completeUnlock(cubeElements[day], day, true);
  },
  openDay(day) {
    if (!DAY_PASSWORDS[day]) return;
    if (dayStates[day].status !== 'unlocked') {
      completeUnlock(cubeElements[day], day, true);
      return;
    }
    handleDateClick(cubeElements[day], day);
  },
  openAllDays() {
    for (let day = 1; day <= 24; day++) {
      dayStates[day].status = 'unlocked';
      dayStates[day].cooldownUntil = null;
      dayStates[day].windowDeadline = null;
    }
    saveProgress();
    syncVisualStates(Date.now(), false);
  },
  lockDay(day) {
    if (!DAY_PASSWORDS[day]) return;
    dayStates[day] = defaultDayRecord();
    saveProgress();
    syncVisualStates(Date.now(), false);
  },
  lockAllDays() {
    for (let day = 1; day <= 24; day++) {
      dayStates[day] = defaultDayRecord();
    }
    saveProgress();
    syncVisualStates(Date.now(), false);
  },
  missDay(day, animate = true) {
    if (!DAY_PASSWORDS[day]) return;
    dayStates[day].status = 'missed';
    dayStates[day].cooldownUntil = null;
    dayStates[day].windowDeadline = null;
    saveProgress();
    syncVisualStates(Date.now(), false);
    if (animate) shatterCube(day);
  },
  startCooldown(day, seconds = 15) {
    if (!DAY_PASSWORDS[day]) return;
    dayStates[day].status = 'locked';
    dayStates[day].windowDeadline = null;
    dayStates[day].cooldownUntil = Date.now() + seconds * 1000;
    saveProgress();
    syncVisualStates(Date.now(), false);
  },
  startYellowWindow(day, seconds = 15) {
    if (!DAY_PASSWORDS[day]) return;
    dayStates[day].status = 'locked';
    dayStates[day].cooldownUntil = null;
    dayStates[day].windowDeadline = Date.now() + seconds * 1000;
    saveProgress();
    syncVisualStates(Date.now(), false);
  },
  expireNow(day) {
    if (!DAY_PASSWORDS[day]) return;
    dayStates[day].status = 'locked';
    dayStates[day].cooldownUntil = null;
    dayStates[day].windowDeadline = Date.now() - 1000;
    saveProgress();
    syncVisualStates(Date.now(), true);
  },
  resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
};
