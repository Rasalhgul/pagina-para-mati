// ============================================
// ESTADO GLOBAL DEL UNIVERSO DE MATI
// ============================================

const STORAGE_KEY = 'matiUniverseState_v1';

const defaultState = {
  entered: false,
  currentSection: 'universo',
  visitedSections: ['universo'],
  revealedStars: [],
  craftIngredients: [],
  craftNoteIndex: 0,
  brawlRewardIndex: 0,
  pettedKitties: [],
  purrCount: 0,
  pickedPizzaSlices: [],
  lastPizzaSlice: null,
  cupcake: {
    base: 'cacao',
    frosting: 'plata',
    topping: 'estrellas',
    bakedCount: 0
  },
  savedDreams: [],
  envelopeOpen: false,
  currentLetterIndex: 0,
  currentNoteIndex: 0
};

let state = loadState();

const audioRuntime = {
  objectUrl: null,
  fileName: null,
  ready: false
};

// ============================================
// INICIALIZACIÓN
// ============================================

let countdownTimerId = null;

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticText();
  initStarfield();
  bindGlobalEvents();
  initAudioElement();
  updateHeaderDaysPill();

  if (isUniverseLocked()) {
    startCountdownGate();
  } else {
    revealUnlockedEntry();
  }
});

function getUnlockTimestamp() {
  const cfg = matiUniverse.unlockConfig;
  if (!cfg || !cfg.enabled || !cfg.unlockAt) return 0;
  const ts = new Date(cfg.unlockAt).getTime();
  return Number.isFinite(ts) ? ts : 0;
}

function isLocalPreviewMode() {
  const host = window.location.hostname;
  const isLocal = host === 'localhost' || host === '127.0.0.1';
  if (!isLocal) return false;
  return new URLSearchParams(window.location.search).get('preview') === '1';
}

function isUniverseLocked() {
  if (isLocalPreviewMode()) return false;
  const unlockTs = getUnlockTimestamp();
  return unlockTs > 0 && Date.now() < unlockTs;
}

function startCountdownGate() {
  const cfg = matiUniverse.unlockConfig;
  const lockScreen = document.getElementById('countdownScreen');
  const welcome = document.getElementById('welcomeScreen');
  const main = document.getElementById('mainContainer');
  const finale = document.getElementById('finaleModal');

  if (welcome) welcome.hidden = true;
  if (main) main.hidden = true;
  if (finale) finale.hidden = true;
  if (!lockScreen) return;

  const eyebrowEl = document.getElementById('countdownEyebrow');
  const titleEl = document.getElementById('countdownTitle');
  const msgEl = document.getElementById('countdownMessage');
  const targetEl = document.getElementById('countdownTargetLabel');

  if (eyebrowEl && cfg.eyebrow) eyebrowEl.textContent = cfg.eyebrow;
  if (titleEl && cfg.title) titleEl.textContent = cfg.title;
  if (msgEl && cfg.message) msgEl.textContent = cfg.message;
  if (targetEl && cfg.targetLabel) targetEl.textContent = cfg.targetLabel;

  lockScreen.hidden = false;
  updateCountdownDigits();

  if (countdownTimerId) clearInterval(countdownTimerId);
  countdownTimerId = setInterval(() => {
    if (!isUniverseLocked()) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
      unlockAndRevealUniverse();
      return;
    }
    updateCountdownDigits();
  }, 500);
}

function updateCountdownDigits() {
  const unlockTs = getUnlockTimestamp();
  const remainingMs = Math.max(0, unlockTs - Date.now());
  const totalSeconds = Math.ceil(remainingMs / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMinutes');
  const sEl = document.getElementById('cdSeconds');

  if (hEl) hEl.textContent = String(hours).padStart(2, '0');
  if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
  if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
}

function unlockAndRevealUniverse() {
  const lockScreen = document.getElementById('countdownScreen');
  updateHeaderDaysPill();

  if (!lockScreen || lockScreen.hidden) {
    revealUnlockedEntry();
    return;
  }

  lockScreen.classList.add('is-leaving');
  setTimeout(() => {
    lockScreen.hidden = true;
    lockScreen.classList.remove('is-leaving');
    revealUnlockedEntry();
  }, 560);
}

function revealUnlockedEntry() {
  const lockScreen = document.getElementById('countdownScreen');
  const welcome = document.getElementById('welcomeScreen');
  if (lockScreen) lockScreen.hidden = true;

  if (state.entered) {
    showMainDirectly();
  } else if (welcome) {
    welcome.hidden = false;
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneSafe(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredCloneSafe(defaultState),
      ...parsed,
      cupcake: {
        ...defaultState.cupcake,
        ...(parsed.cupcake || {})
      }
    };
  } catch (err) {
    console.warn('No se pudo leer el estado guardado:', err);
    return structuredCloneSafe(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('No se pudo guardar el estado:', err);
  }
}

function structuredCloneSafe(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function hydrateStaticText() {
  const welcomePhrase = document.getElementById('welcomePhrase');
  const welcomeSpanish = document.getElementById('welcomeSpanishPhrase');
  const finalePhrase = document.getElementById('finalePhrase');
  const finaleSpanish = document.getElementById('finaleSpanishPhrase');

  if (welcomePhrase) welcomePhrase.textContent = matiUniverse.specialPhrase.english;
  if (welcomeSpanish) welcomeSpanish.textContent = matiUniverse.specialPhrase.spanishWelcome;
  if (finalePhrase) finalePhrase.textContent = matiUniverse.specialPhrase.english;
  if (finaleSpanish) finaleSpanish.textContent = matiUniverse.specialPhrase.spanishFinale;
}

function bindGlobalEvents() {
  const enterBtn = document.getElementById('enterUniverseBtn');
  const prevBtn = document.getElementById('prevSectionBtn');
  const nextBtn = document.getElementById('nextSectionBtn');
  const openFinaleBtn = document.getElementById('openFinaleBtn');
  const closeFinaleBtn = document.getElementById('closeFinaleBtn');
  const finaleBackdrop = document.getElementById('finaleBackdrop');
  const backToUniverseBtn = document.getElementById('backToUniverseBtn');
  const restartJourneyBtn = document.getElementById('restartJourneyBtn');

  if (enterBtn) {
    enterBtn.addEventListener('click', enterUniverse);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => stepSection(-1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const idx = getSectionIndex(state.currentSection);
      if (idx >= matiUniverse.sectionsOrder.length - 1) {
        openFinaleModal();
      } else {
        stepSection(1);
      }
    });
  }

  if (openFinaleBtn) openFinaleBtn.addEventListener('click', openFinaleModal);
  if (closeFinaleBtn) closeFinaleBtn.addEventListener('click', closeFinaleModal);
  if (finaleBackdrop) finaleBackdrop.addEventListener('click', closeFinaleModal);
  if (backToUniverseBtn) backToUniverseBtn.addEventListener('click', closeFinaleModal);
  if (restartJourneyBtn) restartJourneyBtn.addEventListener('click', restartToWelcome);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const modal = document.getElementById('finaleModal');
      if (modal && !modal.hidden) {
        closeFinaleModal();
      }
    }
  });
}

// ============================================
// CÁLCULO DE FECHAS REALES
// ============================================

function parseLocalDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function getDaysDifference(isoDate) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = parseLocalDate(isoDate);
  const diffMs = today.getTime() - target.getTime();
  return Math.round(diffMs / 86400000);
}

function formatDayMetric(isoDate) {
  const diff = getDaysDifference(isoDate);
  if (diff > 0) {
    return {
      value: `${diff} ${diff === 1 ? 'día' : 'días'}`,
      note: 'sumando recuerdos juntos'
    };
  }
  if (diff === 0) {
    return {
      value: 'Hoy',
      note: 'un día especial en nuestra historia'
    };
  }
  const remaining = Math.abs(diff);
  return {
    value: `En ${remaining} ${remaining === 1 ? 'día' : 'días'}`,
    note: 'marcado en nuestro calendario'
  };
}

function updateHeaderDaysPill() {
  const pill = document.getElementById('headerDaysPill');
  if (!pill) return;

  const diff = getDaysDifference(matiUniverse.dates.anniversary);
  if (diff > 0) {
    pill.textContent = `${diff} ${diff === 1 ? 'día' : 'días'} · 03/10/2026`;
  } else if (diff === 0) {
    pill.textContent = 'Hoy · 03/10/2026';
  } else {
    pill.textContent = 'Desde el 03/10/2026';
  }
}

// ============================================
// TRANSICIONES DE PANTALLA Y MODAL FINAL
// ============================================

function enterUniverse() {
  const welcome = document.getElementById('welcomeScreen');
  const main = document.getElementById('mainContainer');
  if (!welcome || !main) return;

  state.entered = true;
  saveState();

  welcome.classList.add('is-leaving');
  setTimeout(() => {
    welcome.hidden = true;
    welcome.classList.remove('is-leaving');
    main.hidden = false;
    renderNavigation();
    renderCurrentSection();
  }, 560);
}

function showMainDirectly() {
  const welcome = document.getElementById('welcomeScreen');
  const main = document.getElementById('mainContainer');
  if (welcome) welcome.hidden = true;
  if (main) main.hidden = false;
  renderNavigation();
  renderCurrentSection();
}

function restartToWelcome() {
  closeFinaleModal();
  const welcome = document.getElementById('welcomeScreen');
  const main = document.getElementById('mainContainer');

  state.entered = false;
  saveState();

  if (main) main.hidden = true;
  if (welcome) welcome.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openFinaleModal() {
  const modal = document.getElementById('finaleModal');
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeFinaleModal() {
  const modal = document.getElementById('finaleModal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

// ============================================
// NAVEGACIÓN PRINCIPAL
// ============================================

function getSectionIndex(sectionId) {
  const idx = matiUniverse.sectionsOrder.findIndex((item) => item.id === sectionId);
  return idx === -1 ? 0 : idx;
}

function selectSection(sectionId) {
  state.currentSection = sectionId;
  if (!state.visitedSections.includes(sectionId)) {
    state.visitedSections.push(sectionId);
  }
  saveState();
  renderNavigation();
  renderCurrentSection();

  const stage = document.getElementById('contentStage');
  if (stage && window.innerWidth < 780) {
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function stepSection(delta) {
  const currentIdx = getSectionIndex(state.currentSection);
  const nextIdx = Math.max(0, Math.min(matiUniverse.sectionsOrder.length - 1, currentIdx + delta));
  selectSection(matiUniverse.sectionsOrder[nextIdx].id);
}

function renderNavigation() {
  const nav = document.getElementById('mainMenu');
  const dots = document.getElementById('journeyDots');
  const prevBtn = document.getElementById('prevSectionBtn');
  const nextBtn = document.getElementById('nextSectionBtn');

  if (nav) {
    nav.innerHTML = matiUniverse.sectionsOrder
      .map((sec) => {
        const isActive = sec.id === state.currentSection;
        const isVisited = state.visitedSections.includes(sec.id);
        const classes = ['nav-pill', isActive ? 'active' : '', isVisited ? 'visited' : '']
          .filter(Boolean)
          .join(' ');
        return `
          <button class="${classes}" type="button" data-section="${sec.id}">
            <span aria-hidden="true">${sec.icon}</span>
            <span>${escapeHtml(sec.label)}</span>
          </button>
        `;
      })
      .join('');

    nav.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => selectSection(btn.dataset.section));
    });
  }

  const idx = getSectionIndex(state.currentSection);

  if (dots) {
    dots.innerHTML = matiUniverse.sectionsOrder
      .map((sec, i) => `<span class="journey-dot ${i === idx ? 'active' : ''}"></span>`)
      .join('');
  }

  if (prevBtn) {
    prevBtn.disabled = idx === 0;
  }

  if (nextBtn) {
    const isLast = idx === matiUniverse.sectionsOrder.length - 1;
    nextBtn.textContent = isLast ? 'Ver cierre ✦' : 'Siguiente ✦';
  }
}

function renderCurrentSection() {
  const area = document.getElementById('contentArea');
  if (!area) return;

  area.style.animation = 'none';
  void area.offsetWidth;
  area.style.animation = '';

  switch (state.currentSection) {
    case 'universo':
      renderUniverseSection(area);
      break;
    case 'videojuegos':
      renderGamesSection(area);
      break;
    case 'gatitos':
      renderKittiesSection(area);
      break;
    case 'antojos':
      renderCravingsSection(area);
      break;
    case 'futuro':
      renderFutureSection(area);
      break;
    case 'koalita':
      renderKoalitaSection(area);
      break;
    case 'cancion':
      renderSongSection(area);
      break;
    default:
      state.currentSection = 'universo';
      renderUniverseSection(area);
      break;
  }
}

// ============================================
// SECCIÓN 1: NUESTRO PEQUEÑO UNIVERSO
// ============================================

function renderUniverseSection(container) {
  const firstChatMetric = formatDayMetric(matiUniverse.dates.firstConversation);
  const anniversaryMetric = formatDayMetric(matiUniverse.dates.anniversary);

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO I · BIENVENIDO A NUESTRO CIELO</span>
      <h2 class="section-title">Nuestro pequeño universo</h2>
      <p class="section-subtitle">Un espacio oscuro, sereno y plateado donde cada detalle habla de ti, Mati.</p>
    </div>

    <div class="counters-grid">
      <div class="metric-card">
        <div class="metric-label">Primera conversación</div>
        <div class="metric-value">${escapeHtml(firstChatMetric.value)}</div>
        <div class="metric-date">${escapeHtml(matiUniverse.dates.firstConversationLabel)} · ${escapeHtml(firstChatMetric.note)}</div>
      </div>

      <div class="metric-card">
        <div class="metric-label">Aniversario oficial</div>
        <div class="metric-value">${escapeHtml(anniversaryMetric.value)}</div>
        <div class="metric-date">${escapeHtml(matiUniverse.dates.anniversaryLabel)} · ${escapeHtml(anniversaryMetric.note)}</div>
      </div>
    </div>

    <blockquote class="universe-quote">
      “${escapeHtml(matiUniverse.universe.introQuote)}”
    </blockquote>

    <div class="constellation-grid">
      ${matiUniverse.universe.constellations
        .map((star) => {
          const revealed = state.revealedStars.includes(star.id);
          return `
            <button class="star-card ${revealed ? 'revealed' : ''}" type="button" data-star-id="${star.id}">
              <div class="star-card-tag">${revealed ? '✦ ' : '✧ '}${escapeHtml(star.tag)}</div>
              <div class="star-card-title">${escapeHtml(star.title)}</div>
              <p class="star-card-text">${escapeHtml(star.text)}</p>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelectorAll('.star-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.starId;
      if (state.revealedStars.includes(id)) {
        state.revealedStars = state.revealedStars.filter((item) => item !== id);
      } else {
        state.revealedStars.push(id);
      }
      saveState();
      renderUniverseSection(container);
    });
  });
}

// ============================================
// SECCIÓN 2: NUESTRO MUNDO DE VIDEOJUEGOS
// ============================================

function renderGamesSection(container) {
  const mc = matiUniverse.games.minecraft;
  const brawl = matiUniverse.games.brawl;
  const allCrafted = mc.ingredients.every((ing) => state.craftIngredients.includes(ing.id));
  const currentReward = brawl.rewards[state.brawlRewardIndex % brawl.rewards.length];
  const currentMcNote = mc.extraNotes[state.craftNoteIndex % mc.extraNotes.length];

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO II · DETALLES QUE DISFRUTAS</span>
      <h2 class="section-title">Nuestro mundo de videojuegos</h2>
      <p class="section-subtitle">${escapeHtml(matiUniverse.games.subtitle)}</p>
    </div>

    <div class="games-grid">
      <section class="game-panel">
        <div class="game-panel-head">
          <h3 class="game-panel-title">${escapeHtml(mc.title)}</h3>
          <div class="pixel-hearts" aria-label="Vidas del refugio">
            <span>🖤</span><span>🤍</span><span>🖤</span>
          </div>
        </div>
        <p class="star-card-text">${escapeHtml(mc.description)}</p>

        <div class="craft-slots">
          ${mc.ingredients
            .map((ing) => {
              const active = state.craftIngredients.includes(ing.id);
              return `
                <button class="craft-slot ${active ? 'active' : ''}" type="button" data-ingredient="${ing.id}">
                  <span class="craft-symbol" aria-hidden="true">${ing.symbol}</span>
                  <span class="craft-label">${escapeHtml(ing.label)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="craft-result ${allCrafted ? 'lit' : ''}">
          ${
            allCrafted
              ? `
                <div class="reward-rarity">✦ ENCENDIDO EN NUESTRO MUNDO ✦</div>
                <div class="reward-title">${escapeHtml(mc.craftedTitle)}</div>
                <p class="reward-text">${escapeHtml(mc.craftedMessage)}</p>
                <p class="kitty-mood" style="margin-top:6px;margin-bottom:0;">“${escapeHtml(currentMcNote)}”</p>
                <div style="margin-top:8px;">
                  <button class="btn-ghost-silver" id="nextMcNoteBtn" type="button">Otra nota del refugio ✦</button>
                </div>
              `
              : `
                <div class="reward-rarity">${state.craftIngredients.length} / ${mc.ingredients.length} ELEMENTOS ACTIVOS</div>
                <p class="kitty-hint">Toca los tres bloques para encender la linterna plateada.</p>
              `
          }
        </div>
      </section>

      <section class="game-panel">
        <div class="game-panel-head">
          <h3 class="game-panel-title">${escapeHtml(brawl.title)}</h3>
          <span class="dream-tag">DÚO</span>
        </div>
        <p class="star-card-text">${escapeHtml(brawl.description)}</p>

        <div class="stardrop-stage">
          <button class="stardrop-btn" id="stardropBtn" type="button" aria-label="Abrir Star Drop plateado">
            <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M32 6L39.6 22.4L57.6 24.6L44.2 37L47.8 54.8L32 45.9L16.2 54.8L19.8 37L6.4 24.6L24.4 22.4L32 6Z"
                    fill="url(#silverStarGrad)" stroke="#F8FAFC" stroke-width="2" stroke-linejoin="round"/>
              <circle cx="26.5" cy="30.5" r="2.3" fill="#0B0C10"/>
              <circle cx="37.5" cy="30.5" r="2.3" fill="#0B0C10"/>
              <path d="M28.5 36.5C30.2 38.2 33.8 38.2 35.5 36.5" stroke="#0B0C10" stroke-width="2.2" stroke-linecap="round"/>
              <defs>
                <linearGradient id="silverStarGrad" x1="12" y1="8" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FFFFFF"/>
                  <stop offset="0.55" stop-color="#CBD5E1"/>
                  <stop offset="1" stop-color="#7C8798"/>
                </linearGradient>
              </defs>
            </svg>
          </button>

          <div class="reward-card">
            <div class="reward-rarity">${escapeHtml(currentReward.rarity)}</div>
            <div class="reward-title">${escapeHtml(currentReward.title)}</div>
            <p class="reward-text">${escapeHtml(currentReward.text)}</p>
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('.craft-slot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ingId = btn.dataset.ingredient;
      if (state.craftIngredients.includes(ingId)) {
        state.craftIngredients = state.craftIngredients.filter((id) => id !== ingId);
      } else {
        state.craftIngredients.push(ingId);
      }
      saveState();
      renderGamesSection(container);
    });
  });

  const nextMcNoteBtn = document.getElementById('nextMcNoteBtn');
  if (nextMcNoteBtn) {
    nextMcNoteBtn.addEventListener('click', () => {
      state.craftNoteIndex = (state.craftNoteIndex + 1) % mc.extraNotes.length;
      saveState();
      renderGamesSection(container);
    });
  }

  const stardropBtn = document.getElementById('stardropBtn');
  if (stardropBtn) {
    stardropBtn.addEventListener('click', () => {
      state.brawlRewardIndex = (state.brawlRewardIndex + 1) % brawl.rewards.length;
      saveState();
      renderGamesSection(container);
      const freshBtn = document.getElementById('stardropBtn');
      if (freshBtn) {
        freshBtn.classList.add('pop');
        setTimeout(() => freshBtn.classList.remove('pop'), 450);
      }
    });
  }
}

// ============================================
// SECCIÓN 3: UN RINCÓN PARA LOS GATITOS
// ============================================

function getKittySvg(pose) {
  switch (pose) {
    case 'sleeping':
      return `
        <svg viewBox="0 0 120 96" width="108" height="86" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="76" rx="40" ry="10" fill="rgba(255,255,255,0.06)"/>
          <path d="M26 65C26 45 43 36 62 36C80 36 92 48 92 64C92 71 84 74 60 74C38 74 26 72 26 65Z" fill="#1E212B" stroke="#D5DCE6" stroke-width="2"/>
          <path d="M32 45L28 28L42 37" fill="#1E212B" stroke="#D5DCE6" stroke-width="2" stroke-linejoin="round"/>
          <path d="M52 38L58 24L66 37" fill="#1E212B" stroke="#D5DCE6" stroke-width="2" stroke-linejoin="round"/>
          <path d="M38 54C40 56 44 56 46 54" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round"/>
          <path d="M52 54C54 56 58 56 60 54" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round"/>
          <circle cx="49" cy="59" r="1.8" fill="#CBD5E1"/>
          <path d="M88 64C99 63 103 55 96 49" stroke="#D5DCE6" stroke-width="2.2" stroke-linecap="round"/>
          <text x="78" y="28" fill="#CBD5E1" font-size="11" font-family="serif">z</text>
          <text x="88" y="20" fill="#F8FAFC" font-size="13" font-family="serif">z</text>
        </svg>
      `;
    case 'moon':
      return `
        <svg viewBox="0 0 120 96" width="108" height="86" fill="none" aria-hidden="true">
          <path d="M88 22A16 16 0 1 0 98 48A13 13 0 1 1 88 22Z" fill="#E2E8F0" opacity="0.8"/>
          <path d="M40 74C40 54 47 45 58 45C69 45 76 54 76 74Z" fill="#13151C" stroke="#E2E8F0" stroke-width="2"/>
          <circle cx="58" cy="36" r="14" fill="#13151C" stroke="#E2E8F0" stroke-width="2"/>
          <path d="M46 29L44 15L55 23" fill="#13151C" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <path d="M70 29L72 15L61 23" fill="#13151C" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="53" cy="36" r="2" fill="#F8FAFC"/>
          <circle cx="63" cy="36" r="2" fill="#F8FAFC"/>
          <path d="M56 41L58 43L60 41" stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M75 72C86 72 90 62 84 55" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
    case 'curious':
      return `
        <svg viewBox="0 0 120 96" width="108" height="86" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="78" rx="32" ry="8" fill="rgba(255,255,255,0.06)"/>
          <circle cx="60" cy="48" r="18" fill="#232734" stroke="#E2E8F0" stroke-width="2"/>
          <path d="M44 37L41 19L55 31" fill="#232734" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <path d="M76 37L79 19L65 31" fill="#232734" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="53" cy="46" r="2.4" fill="#F8FAFC"/>
          <circle cx="67" cy="46" r="2.4" fill="#F8FAFC"/>
          <path d="M57 52C58.5 54 61.5 54 63 52" stroke="#F3EDE2" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M38 48H47M38 52H47M73 48H82M73 52H82" stroke="#94A3B8" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M48 74C48 64 72 64 72 74" fill="#232734" stroke="#E2E8F0" stroke-width="2"/>
        </svg>
      `;
    case 'duo':
    default:
      return `
        <svg viewBox="0 0 120 96" width="108" height="86" fill="none" aria-hidden="true">
          <circle cx="44" cy="48" r="14" fill="#12141B" stroke="#E2E8F0" stroke-width="2"/>
          <path d="M33 38L31 24L41 34" fill="#12141B" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <path d="M55 38L57 24L47 34" fill="#12141B" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="76" cy="48" r="14" fill="#282C3A" stroke="#F8FAFC" stroke-width="2"/>
          <path d="M65 38L63 24L73 34" fill="#282C3A" stroke="#F8FAFC" stroke-width="2" stroke-linejoin="round"/>
          <path d="M87 38L89 24L79 34" fill="#282C3A" stroke="#F8FAFC" stroke-width="2" stroke-linejoin="round"/>
          <path d="M39 48C40 50 42 50 43 48M46 48C47 50 49 50 50 48" stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M71 48C72 50 74 50 75 48M78 48C79 50 81 50 82 48" stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M60 27C60 24.5 63.5 24 64.5 26.5C65.5 24 69 24.5 69 27C69 30 64.5 32.5 64.5 32.5C64.5 32.5 60 30 60 27Z" fill="#E2E8F0"/>
          <path d="M28 74C28 62 92 62 92 74" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
  }
}

function renderKittiesSection(container) {
  const kitties = matiUniverse.kitties.items;

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO III · TERNURA SILENCIOSA</span>
      <h2 class="section-title">Un rincón para los gatitos</h2>
      <p class="section-subtitle">${escapeHtml(matiUniverse.kitties.subtitle)}</p>
    </div>

    <div class="kitties-meta">
      <div class="purr-counter">
        🐾 ${state.pettedKitties.length} / ${kitties.length} descubiertos · Ronroneos: <strong id="purrCountVal">${state.purrCount}</strong>
      </div>
    </div>

    <div class="kitties-grid">
      ${kitties
        .map((kitty) => {
          const isPetted = state.pettedKitties.includes(kitty.id);
          return `
            <button class="kitty-card ${isPetted ? 'petted' : ''}" type="button" data-kitty-id="${kitty.id}">
              <div class="kitty-svg-wrap">${getKittySvg(kitty.pose)}</div>
              <div class="kitty-name">${escapeHtml(kitty.name)}</div>
              <div class="kitty-mood">${escapeHtml(kitty.mood)}</div>
              <div class="kitty-message">
                ${
                  isPetted
                    ? `<span>${escapeHtml(kitty.message)}</span>`
                    : `<span class="kitty-hint">Toca para acariciar y descubrir su mensaje ✦</span>`
                }
              </div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelectorAll('.kitty-card').forEach((card) => {
    card.addEventListener('click', () => {
      const kittyId = card.dataset.kittyId;
      if (!state.pettedKitties.includes(kittyId)) {
        state.pettedKitties.push(kittyId);
      }
      state.purrCount += 1;
      saveState();

      const wasPetted = card.classList.contains('petted');
      if (!wasPetted) {
        renderKittiesSection(container);
      } else {
        const purrVal = document.getElementById('purrCountVal');
        if (purrVal) purrVal.textContent = state.purrCount;
      }

      const activeCard = container.querySelector(`.kitty-card[data-kitty-id="${kittyId}"]`);
      if (activeCard) {
        activeCard.classList.remove('purring');
        void activeCard.offsetWidth;
        activeCard.classList.add('purring');

        const floatEl = document.createElement('span');
        floatEl.className = 'float-purr';
        floatEl.textContent = state.purrCount % 2 === 0 ? 'prrr ✦' : 'miau 🖤';
        activeCard.appendChild(floatEl);
        setTimeout(() => floatEl.remove(), 1100);
      }
    });
  });
}

// ============================================
// SECCIÓN 4: NUESTROS PEQUEÑOS ANTOJOS
// ============================================

function buildPizzaSvg(selectedSliceIndex) {
  const cx = 100;
  const cy = 100;
  const r = 84;
  const sliceCount = 6;
  let paths = '';

  for (let i = 0; i < sliceCount; i++) {
    const startAngle = (i * 60 - 90) * (Math.PI / 180);
    const endAngle = ((i + 1) * 60 - 90) * (Math.PI / 180);
    const midAngle = (startAngle + endAngle) / 2;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);

    const pepX = cx + r * 0.56 * Math.cos(midAngle);
    const pepY = cy + r * 0.56 * Math.sin(midAngle);
    const pep2X = cx + r * 0.34 * Math.cos(midAngle + 0.16);
    const pep2Y = cy + r * 0.34 * Math.sin(midAngle + 0.16);

    const isPicked = selectedSliceIndex === i;
    const isVisited = state.pickedPizzaSlices.includes(i);
    const fillCheese = isPicked ? '#F3EDE2' : isVisited ? '#D7CFC0' : '#B9B0A0';

    paths += `
      <g class="pizza-slice ${isPicked ? 'picked' : ''}" data-slice="${i}" role="button" tabindex="0" aria-label="Porción ${i + 1}">
        <path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"
              fill="${fillCheese}" stroke="#12141B" stroke-width="3"/>
        <path d="M ${(cx + (r - 10) * Math.cos(startAngle)).toFixed(2)} ${(cy + (r - 10) * Math.sin(startAngle)).toFixed(2)}
                 A ${r - 10} ${r - 10} 0 0 1 ${(cx + (r - 10) * Math.cos(endAngle)).toFixed(2)} ${(cy + (r - 10) * Math.sin(endAngle)).toFixed(2)}"
              fill="none" stroke="#6E5A47" stroke-width="8" stroke-linecap="butt"/>
        <circle cx="${pepX.toFixed(1)}" cy="${pepY.toFixed(1)}" r="7" fill="#4B2228"/>
        <circle cx="${pep2X.toFixed(1)}" cy="${pep2Y.toFixed(1)}" r="4.5" fill="#4B2228"/>
      </g>
    `;
  }

  return `
    <svg class="pizza-svg" viewBox="0 0 200 200" aria-label="Pizza nocturna interactiva">
      <circle cx="100" cy="100" r="90" fill="#181A22" stroke="rgba(226,232,240,0.22)" stroke-width="1.5"/>
      ${paths}
    </svg>
  `;
}

function buildCupcakeSvg(cupcakeState) {
  const baseColors = {
    cacao: '#231D1F',
    vainilla: '#C8BDA8',
    marmol: '#453F48'
  };
  const frostingColors = {
    plata: '#E7ECF4',
    chocolate: '#1B191D',
    frutos: '#B89CA8'
  };

  const baseFill = baseColors[cupcakeState.base] || baseColors.cacao;
  const frostingFill = frostingColors[cupcakeState.frosting] || frostingColors.plata;

  let toppingSvg = '';
  if (cupcakeState.topping === 'estrellas') {
    toppingSvg = `
      <text x="62" y="54" fill="#FFFFFF" font-size="11">✦</text>
      <text x="80" y="45" fill="#CBD5E1" font-size="10">✧</text>
      <text x="50" y="62" fill="#E2E8F0" font-size="9">✦</text>
    `;
  } else if (cupcakeState.topping === 'corazon') {
    toppingSvg = `
      <path d="M68 27C68 23.5 72.5 23 74 26C75.5 23 80 23.5 80 27C80 31 74 34.5 74 34.5C74 34.5 68 31 68 27Z"
            fill="#0F1117" stroke="#E2E8F0" stroke-width="1.4"/>
    `;
  } else {
    toppingSvg = `
      <circle cx="74" cy="28" r="7" fill="#2B2F3C" stroke="#E2E8F0" stroke-width="1.4"/>
      <circle cx="67" cy="24" r="3.4" fill="#2B2F3C" stroke="#E2E8F0" stroke-width="1.2"/>
      <circle cx="81" cy="24" r="3.4" fill="#2B2F3C" stroke="#E2E8F0" stroke-width="1.2"/>
    `;
  }

  return `
    <svg class="cupcake-svg" viewBox="0 0 148 148" fill="none" aria-label="Pastelito personalizado">
      <ellipse cx="74" cy="128" rx="42" ry="7" fill="rgba(255,255,255,0.08)"/>
      <path d="M40 82L49 122C50 125 53 127 57 127H91C95 127 98 125 99 122L108 82H40Z"
            fill="${baseFill}" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M55 84L59 125M74 84V125M93 84L89 125" stroke="rgba(226,232,240,0.22)" stroke-width="1.5"/>
      <path d="M35 80C32 70 40 60 50 60C52 46 62 36 74 36C86 36 96 46 98 60C108 60 116 70 113 80C106 86 98 85 90 83C82 86 78 86 74 83C70 86 66 86 58 83C50 85 42 86 35 80Z"
            fill="${frostingFill}" stroke="#94A3B8" stroke-width="1.8"/>
      ${toppingSvg}
    </svg>
  `;
}

function renderCravingsSection(container) {
  const cravings = matiUniverse.cravings;
  const bakery = cravings.bakery;
  const selectedSlice = state.lastPizzaSlice;
  const pizzaNoteText =
    selectedSlice !== null
      ? cravings.pizzaSlices[selectedSlice]
      : cravings.pizzaNote;

  const baseLabel = bakery.bases.find((b) => b.id === state.cupcake.base)?.label || '';
  const frostingLabel = bakery.frostings.find((f) => f.id === state.cupcake.frosting)?.label || '';
  const toppingLabel = bakery.toppings.find((t) => t.id === state.cupcake.topping)?.label || '';
  const bakedMsg =
    bakery.bakedMessages[(Math.max(0, state.cupcake.bakedCount - 1)) % bakery.bakedMessages.length];

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO IV · ANTOJOS COMPARTIDOS</span>
      <h2 class="section-title">Nuestros pequeños antojos</h2>
      <p class="section-subtitle">${escapeHtml(cravings.subtitle)}</p>
    </div>

    <div class="cravings-grid">
      <section class="craving-panel">
        <div class="game-panel-head">
          <h3 class="game-panel-title">Pizza Nocturna</h3>
          <span class="dream-tag">${state.pickedPizzaSlices.length} / ${cravings.pizzaSlices.length}</span>
        </div>

        <div class="pizza-stage">
          ${buildPizzaSvg(selectedSlice)}
          <div class="craving-note-box">
            ${escapeHtml(pizzaNoteText)}
          </div>
        </div>
      </section>

      <section class="craving-panel">
        <div class="game-panel-head">
          <h3 class="game-panel-title">${escapeHtml(bakery.title)}</h3>
          <span class="dream-tag">PASTELITOS</span>
        </div>
        <p class="star-card-text">${escapeHtml(bakery.description)}</p>

        <div class="bakery-preview">
          ${buildCupcakeSvg(state.cupcake)}
        </div>

        <div class="bakery-controls">
          <div>
            <div class="control-group-label">Base</div>
            <div class="chip-row">
              ${bakery.bases
                .map(
                  (item) => `
                  <button class="choice-chip ${state.cupcake.base === item.id ? 'active' : ''}"
                          type="button" data-cupcake-part="base" data-value="${item.id}">
                    ${escapeHtml(item.label)}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div>
            <div class="control-group-label">Cobertura</div>
            <div class="chip-row">
              ${bakery.frostings
                .map(
                  (item) => `
                  <button class="choice-chip ${state.cupcake.frosting === item.id ? 'active' : ''}"
                          type="button" data-cupcake-part="frosting" data-value="${item.id}">
                    ${escapeHtml(item.label)}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div>
            <div class="control-group-label">Detalle final</div>
            <div class="chip-row">
              ${bakery.toppings
                .map(
                  (item) => `
                  <button class="choice-chip ${state.cupcake.topping === item.id ? 'active' : ''}"
                          type="button" data-cupcake-part="topping" data-value="${item.id}">
                    ${escapeHtml(item.label)}
                  </button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <button class="btn-ghost-silver" id="bakeCupcakeBtn" type="button">
          Hornear pastelito para Mati ✦
        </button>

        <div class="craving-note-box">
          ${
            state.cupcake.bakedCount > 0
              ? `<div><strong>${escapeHtml(baseLabel)} · ${escapeHtml(frostingLabel)} · ${escapeHtml(toppingLabel)}</strong><br>${escapeHtml(bakedMsg)}</div>`
              : `<span>Elige tu combinación favorita y hornea un pastelito nocturno.</span>`
          }
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('.pizza-slice').forEach((slice) => {
    const pickSlice = () => {
      const idx = Number(slice.dataset.slice);
      state.lastPizzaSlice = idx;
      if (!state.pickedPizzaSlices.includes(idx)) {
        state.pickedPizzaSlices.push(idx);
      }
      saveState();
      renderCravingsSection(container);
    };

    slice.addEventListener('click', pickSlice);
    slice.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pickSlice();
      }
    });
  });

  container.querySelectorAll('[data-cupcake-part]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const part = chip.dataset.cupcakePart;
      const val = chip.dataset.value;
      state.cupcake[part] = val;
      saveState();
      renderCravingsSection(container);
    });
  });

  const bakeBtn = document.getElementById('bakeCupcakeBtn');
  if (bakeBtn) {
    bakeBtn.addEventListener('click', () => {
      state.cupcake.bakedCount += 1;
      saveState();
      renderCravingsSection(container);
    });
  }
}

// ============================================
// SECCIÓN 5: ALGÚN DÍA JUNTITOS
// ============================================

function renderFutureSection(container) {
  const dreams = matiUniverse.futureDreams.dreams;

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO V · LO COTIDIANO CONTIGO</span>
      <h2 class="section-title">Algún día juntitos</h2>
      <p class="section-subtitle">${escapeHtml(matiUniverse.futureDreams.subtitle)}</p>
    </div>

    <div class="kitties-meta">
      <div class="purr-counter">
        🌙 ${state.savedDreams.length} / ${dreams.length} momentos guardados en nuestra lista
      </div>
    </div>

    <div class="dreams-grid">
      ${dreams
        .map((dream) => {
          const saved = state.savedDreams.includes(dream.id);
          return `
            <button class="dream-card ${saved ? 'saved' : ''}" type="button" data-dream-id="${dream.id}">
              <div>
                <div class="dream-top">
                  <span class="dream-tag">${escapeHtml(dream.tag)}</span>
                  <span class="dream-status">${saved ? '✦ Guardado' : '○ Marcar'}</span>
                </div>
                <div class="dream-title" style="margin-top:10px;">${escapeHtml(dream.title)}</div>
                <p class="dream-desc">${escapeHtml(dream.description)}</p>
              </div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelectorAll('.dream-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.dreamId;
      if (state.savedDreams.includes(id)) {
        state.savedDreams = state.savedDreams.filter((item) => item !== id);
      } else {
        state.savedDreams.push(id);
      }
      saveState();
      renderFutureSection(container);
    });
  });
}

// ============================================
// SECCIÓN 6: PARA MI KOALITA
// ============================================

function renderKoalitaSection(container) {
  const letters = matiUniverse.koalita.letters;
  const notes = matiUniverse.koalita.notes;
  const currentLetter = letters[state.currentLetterIndex % letters.length];
  const currentNote = notes[state.currentNoteIndex % notes.length];

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO VI · PALABRAS SINCERAS</span>
      <h2 class="section-title">Para mi koalita</h2>
      <p class="section-subtitle">${escapeHtml(matiUniverse.koalita.subtitle)}</p>
    </div>

    <div class="koalita-layout">
      <section class="envelope-card">
        ${
          !state.envelopeOpen
            ? `
              <button class="sealed-envelope" id="openEnvelopeBtn" type="button" style="width:100%;">
                <div class="wax-seal" aria-hidden="true">🖤</div>
                <h3 class="letter-heading" style="margin-bottom:8px;">Sobre sellado para Mati</h3>
                <p class="star-card-text">Toca el sello plateado para abrir nuestras tres cartas.</p>
              </button>
            `
            : `
              <div class="letter-tabs">
                ${letters
                  .map(
                    (letter, idx) => `
                    <button class="choice-chip ${idx === state.currentLetterIndex ? 'active' : ''}"
                            type="button" data-letter-idx="${idx}">
                      Carta ${idx + 1}
                    </button>`
                  )
                  .join('')}
              </div>

              <article class="letter-paper">
                <h3 class="letter-heading">${escapeHtml(currentLetter.title)}</h3>
                <div class="letter-body">${escapeHtml(currentLetter.body)}</div>
              </article>
            `
        }
      </section>

      <aside class="notes-card">
        <div class="game-panel-head">
          <h3 class="game-panel-title">Mensajes para ti</h3>
          <span class="dream-tag">KOALITA</span>
        </div>

        <div class="note-display">
          “${escapeHtml(currentNote)}”
        </div>

        <div class="notes-actions">
          <button class="btn-ghost-silver" id="prevNoteBtn" type="button">← Anterior</button>
          <span class="note-index">${state.currentNoteIndex + 1} / ${notes.length}</span>
          <button class="btn-ghost-silver" id="nextNoteBtn" type="button">Siguiente →</button>
        </div>
      </aside>
    </div>
  `;

  const openEnvBtn = document.getElementById('openEnvelopeBtn');
  if (openEnvBtn) {
    openEnvBtn.addEventListener('click', () => {
      state.envelopeOpen = true;
      saveState();
      renderKoalitaSection(container);
    });
  }

  container.querySelectorAll('[data-letter-idx]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.currentLetterIndex = Number(tab.dataset.letterIdx);
      saveState();
      renderKoalitaSection(container);
    });
  });

  const prevNoteBtn = document.getElementById('prevNoteBtn');
  const nextNoteBtn = document.getElementById('nextNoteBtn');

  if (prevNoteBtn) {
    prevNoteBtn.addEventListener('click', () => {
      state.currentNoteIndex = (state.currentNoteIndex - 1 + notes.length) % notes.length;
      saveState();
      renderKoalitaSection(container);
    });
  }

  if (nextNoteBtn) {
    nextNoteBtn.addEventListener('click', () => {
      state.currentNoteIndex = (state.currentNoteIndex + 1) % notes.length;
      saveState();
      renderKoalitaSection(container);
    });
  }
}

// ============================================
// SECCIÓN 7: NUESTRA CANCIÓN
// ============================================

function initAudioElement() {
  const audio = document.getElementById('songAudio');
  if (!audio) return;

  if (matiUniverse.songConfig.audioPath) {
    audio.src = matiUniverse.songConfig.audioPath;
    audioRuntime.ready = true;
    audioRuntime.fileName = matiUniverse.songConfig.trackLabel || 'Audio configurado';
  }

  audio.addEventListener('timeupdate', syncAudioPlayerUI);
  audio.addEventListener('loadedmetadata', syncAudioPlayerUI);
  audio.addEventListener('play', syncAudioPlayerUI);
  audio.addEventListener('pause', syncAudioPlayerUI);
  audio.addEventListener('ended', syncAudioPlayerUI);
  audio.addEventListener('error', () => {
    if (!audio.getAttribute('src')) return;
    audioRuntime.ready = false;
    syncAudioPlayerUI();
    const statusEl = document.getElementById('songStatusText');
    if (statusEl) {
      statusEl.textContent = 'No se pudo cargar el audio configurado.';
    }
  });
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function syncAudioPlayerUI() {
  const audio = document.getElementById('songAudio');
  const playBtn = document.getElementById('songPlayBtn');
  const slider = document.getElementById('songSeekSlider');
  const currentTimeEl = document.getElementById('songCurrentTime');
  const durationEl = document.getElementById('songDurationTime');
  const soundwave = document.getElementById('songSoundwave');
  const statusEl = document.getElementById('songStatusText');

  if (!audio || !playBtn || !slider) return;

  const hasAudio = audioRuntime.ready && Boolean(audio.src);
  playBtn.disabled = !hasAudio;
  slider.disabled = !hasAudio;

  if (hasAudio) {
    const isPlaying = !audio.paused && !audio.ended;
    playBtn.textContent = isPlaying ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', isPlaying ? 'Pausar' : 'Reproducir');
    if (soundwave) soundwave.classList.toggle('playing', isPlaying);

    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    slider.max = duration || 100;
    slider.value = duration ? audio.currentTime : 0;

    if (currentTimeEl) currentTimeEl.textContent = formatAudioTime(audio.currentTime);
    if (durationEl) durationEl.textContent = formatAudioTime(duration);
    if (statusEl && audioRuntime.fileName) {
      statusEl.textContent = isPlaying
        ? `Reproduciendo: ${audioRuntime.fileName}`
        : `Audio listo: ${audioRuntime.fileName}`;
    }
  } else {
    playBtn.textContent = '▶';
    if (soundwave) soundwave.classList.remove('playing');
    slider.value = 0;
    if (currentTimeEl) currentTimeEl.textContent = '0:00';
    if (durationEl) durationEl.textContent = '0:00';
    if (statusEl) statusEl.textContent = matiUniverse.songConfig.caption;
  }
}

function renderSongSection(container) {
  const waveBars = Array.from({ length: 18 }, () => '<span class="wave-bar"></span>').join('');

  container.innerHTML = `
    <div class="section-header">
      <span class="section-kicker">CAPÍTULO VII · NUESTRO LUGAR SEGURO</span>
      <h2 class="section-title">Nuestra canción</h2>
      <p class="section-subtitle">Un rincón dedicado a nuestra frase especial y preparado para sonar cuando tú quieras.</p>
    </div>

    <div class="song-sanctuary">
      <div class="song-phrase-banner">
        <span class="phrase-sparkle" aria-hidden="true">✦</span>
        <h3 class="special-phrase-stage">${escapeHtml(matiUniverse.specialPhrase.english)}</h3>
        <div class="phrase-divider" aria-hidden="true"></div>
        <p class="song-spanish">${escapeHtml(matiUniverse.specialPhrase.spanishSong)}</p>
      </div>

      <div class="player-card">
        <div class="soundwave" id="songSoundwave" aria-hidden="true">
          ${waveBars}
        </div>

        <div class="player-controls-row">
          <button class="play-circle" id="songPlayBtn" type="button" aria-label="Reproducir" disabled>▶</button>

          <div class="progress-wrap">
            <input class="seek-slider" id="songSeekSlider" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progreso del audio" disabled>
            <div class="time-row">
              <span id="songCurrentTime">0:00</span>
              <span id="songDurationTime">0:00</span>
            </div>
          </div>
        </div>

        <p class="player-status" id="songStatusText">${escapeHtml(matiUniverse.songConfig.caption)}</p>

        <div class="audio-upload-row">
          <label class="file-label-btn">
            <span>♫ Cargar audio desde este dispositivo</span>
            <input type="file" id="songFileInput" accept="audio/*" hidden>
          </label>
          ${
            audioRuntime.objectUrl
              ? `<button class="btn-ghost-silver" id="clearLocalAudioBtn" type="button">Quitar audio</button>`
              : ''
          }
        </div>
      </div>

      <div class="finale-trigger-box">
        <button class="btn-primary-silver" id="sectionFinaleBtn" type="button">
          <span>Ver cierre especial</span>
          <span aria-hidden="true">✦</span>
        </button>
      </div>
    </div>
  `;

  const audio = document.getElementById('songAudio');
  const playBtn = document.getElementById('songPlayBtn');
  const slider = document.getElementById('songSeekSlider');
  const fileInput = document.getElementById('songFileInput');
  const clearBtn = document.getElementById('clearLocalAudioBtn');
  const finaleBtn = document.getElementById('sectionFinaleBtn');

  if (playBtn && audio) {
    playBtn.addEventListener('click', () => {
      if (!audioRuntime.ready || !audio.src) return;
      if (audio.paused) {
        audio.play().catch((err) => console.warn('No se pudo reproducir el audio:', err));
      } else {
        audio.pause();
      }
    });
  }

  if (slider && audio) {
    slider.addEventListener('input', () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Number(slider.value);
      }
    });
  }

  if (fileInput && audio) {
    fileInput.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (audioRuntime.objectUrl) {
        URL.revokeObjectURL(audioRuntime.objectUrl);
      }

      audioRuntime.objectUrl = URL.createObjectURL(file);
      audioRuntime.fileName = file.name;
      audioRuntime.ready = true;
      audio.src = audioRuntime.objectUrl;
      audio.load();
      renderSongSection(container);
    });
  }

  if (clearBtn && audio) {
    clearBtn.addEventListener('click', () => {
      audio.pause();
      if (audioRuntime.objectUrl) {
        URL.revokeObjectURL(audioRuntime.objectUrl);
        audioRuntime.objectUrl = null;
      }
      if (matiUniverse.songConfig.audioPath) {
        audio.src = matiUniverse.songConfig.audioPath;
        audioRuntime.fileName = matiUniverse.songConfig.trackLabel || 'Audio configurado';
        audioRuntime.ready = true;
      } else {
        audio.removeAttribute('src');
        audio.load();
        audioRuntime.fileName = null;
        audioRuntime.ready = false;
      }
      renderSongSection(container);
    });
  }

  if (finaleBtn) {
    finaleBtn.addEventListener('click', openFinaleModal);
  }

  syncAudioPlayerUI();
}

// ============================================
// LIENZO DE ESTRELLAS NOCTURNAS
// ============================================

function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(130, Math.max(55, Math.floor((width * height) / 14000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.55 + Math.random() * 1.45,
      baseAlpha: 0.2 + Math.random() * 0.65,
      speed: 0.008 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      driftY: 0.04 + Math.random() * 0.1
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      if (!prefersReducedMotion) {
        s.phase += s.speed;
        s.y -= s.driftY;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
      }

      const alpha = s.baseAlpha * (0.6 + 0.4 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 238, 248, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  drawFrame();
}

// ============================================
// UTILIDADES
// ============================================

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
