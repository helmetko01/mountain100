import { MOUNTAINS, SAFETY_GUIDES, GALLERY_ITEMS } from './data.js';
import { store } from './store.js';
import {
  renderHeroSummary,
  renderMountainCards,
  renderMountainModal,
  renderSafetyAccordion,
  renderGallery
} from './components.js';
import { initParallax, attachFloatingCards } from './physics.js';

/**
 * 필터 조건에 따른 명산 필터링
 */
function filterMountains(mountains, filters) {
  const q = filters.search.trim().toLowerCase();
  return mountains.filter((m) => {
    const matchSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.peak.toLowerCase().includes(q) ||
      (m.location && m.location.toLowerCase().includes(q)) ||
      m.region.toLowerCase().includes(q);
    const matchDiff = filters.difficulty === 'all' || m.difficulty === filters.difficulty;
    const matchRegion = filters.region === 'all' || m.region === filters.region;
    const matchTheme = filters.theme === 'all' || m.themes.includes(filters.theme);
    return matchSearch && matchDiff && matchRegion && matchTheme;
  });
}

/**
 * 테마 적용
 */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const moon = document.getElementById('theme-icon-moon');
  const sun = document.getElementById('theme-icon-sun');
  if (moon && sun) {
    moon.classList.toggle('hidden', theme === 'dark');
    sun.classList.toggle('hidden', theme === 'light');
  }
}

/**
 * 고도-기온 시뮬레이터 계산 및 렌더링 (100m당 0.6°C 하강 + 풍속 체감 반영)
 */
function updateSimulatorUI({ baseTemp, altitude, windSpeed }) {
  const drop = (altitude / 100) * 0.6;
  const summitTemp = baseTemp - drop;
  // 간이 체감온도 모델: 풍속(m/s)에 따른 추가 냉각 효과 반영
  const windChill = summitTemp - windSpeed * 0.6;

  document.getElementById('sim-base-temp-val').textContent = `${baseTemp.toFixed(1)}°C`;
  document.getElementById('sim-altitude-val').textContent = `${altitude.toLocaleString()} m`;
  document.getElementById('sim-wind-val').textContent = `${windSpeed} m/s`;

  document.getElementById('sim-summit-temp').textContent = `${summitTemp.toFixed(1)}°C`;
  document.getElementById('sim-windchill').textContent = `${windChill.toFixed(1)}°C`;
  document.getElementById('sim-drop').textContent = `-${drop.toFixed(1)}°C`;

  const advisoryEl = document.getElementById('sim-advisory');
  advisoryEl.classList.remove('warning', 'danger');

  if (windChill <= -5) {
    advisoryEl.classList.add('danger');
    advisoryEl.innerHTML =
      '<strong>혹한 및 동상 주의:</strong> 체감온도가 영하 5°C 이하입니다. 방풍 하드쉘, 동계용 장갑, 바라클라바, 아이젠 및 비상 보온포를 반드시 지참하세요.';
  } else if (windChill <= 5) {
    advisoryEl.classList.add('warning');
    advisoryEl.innerHTML =
      '<strong>저체온증 대비 필요:</strong> 정상부 바람으로 체온이 빠르게 손실될 수 있습니다. 여벌의 플리스나 경량 다운 및 바람막이를 준비하세요.';
  } else {
    advisoryEl.innerHTML =
      '<strong>쾌적한 산행 기온:</strong> 활동하기 좋은 기온대입니다. 자외선 차단제와 충분한 식수(1L 이상)를 챙겨 안전한 산행 되세요.';
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function renderExplorer(state) {
  const grid = document.getElementById('mountain-grid');
  const empty = document.getElementById('explorer-empty');
  const countEl = document.getElementById('explorer-count');

  const filtered = filterMountains(MOUNTAINS, state.filters);
  countEl.innerHTML = `총 <strong>${filtered.length}</strong>개 명산 표시 중`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    grid.innerHTML = renderMountainCards(filtered);
    attachFloatingCards(grid);
  }

  refreshIcons();
}

function openMountainModal(id) {
  const mountain = MOUNTAINS.find((m) => m.id === id);
  if (!mountain) return;

  store.setState({ selectedMountainId: id });
  const modal = document.getElementById('mountain-modal');
  const body = document.getElementById('modal-body');
  body.innerHTML = renderMountainModal(mountain);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  refreshIcons();
}

function closeMountainModal() {
  store.setState({ selectedMountainId: null });
  document.getElementById('mountain-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function openLightbox(index) {
  const item = GALLERY_ITEMS[index];
  if (!item) return;

  store.setState({ lightboxIndex: index });
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = item.image;
  document.getElementById('lightbox-img').alt = item.title;
  document.getElementById('lightbox-caption').textContent = `${item.title} — ${item.location}`;
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  store.setState({ lightboxIndex: null });
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  const { lightboxIndex } = store.getState();
  if (lightboxIndex === null) return;
  const next = (lightboxIndex + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  openLightbox(next);
}

function bindEvents() {
  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = store.getState().theme === 'dark' ? 'light' : 'dark';
    store.setTheme(next);
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  mobileBtn.addEventListener('click', () => {
    const isHidden = mobileNav.classList.toggle('hidden');
    mobileBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.add('hidden'));
  });

  // Explorer filters
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => store.setFilter('search', e.target.value));

  const regionSelect = document.getElementById('filter-region');
  regionSelect.addEventListener('change', (e) => store.setFilter('region', e.target.value));

  const setupChips = (containerId, filterKey) => {
    const group = document.getElementById(containerId);
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      store.setFilter(filterKey, btn.dataset.value);
    });
  };
  setupChips('filter-difficulty', 'difficulty');
  setupChips('filter-theme', 'theme');

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    store.resetFilters();
    searchInput.value = '';
    regionSelect.value = 'all';
    document.querySelectorAll('.chip-group').forEach((g) => {
      g.querySelectorAll('.chip').forEach((c, idx) => c.classList.toggle('active', idx === 0));
    });
  });

  // Delegate clicks for opening Mountain Modal (from Hero Widget or Explorer Grid)
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-open-mountain]');
    if (card) {
      openMountainModal(card.dataset.openMountain);
    }
  });

  // Simulator controls
  const baseTempInput = document.getElementById('sim-base-temp');
  const altInput = document.getElementById('sim-altitude');
  const windInput = document.getElementById('sim-wind');

  baseTempInput.addEventListener('input', (e) =>
    store.setSimulator({ baseTemp: parseFloat(e.target.value) })
  );
  altInput.addEventListener('input', (e) =>
    store.setSimulator({ altitude: parseInt(e.target.value, 10) })
  );
  windInput.addEventListener('input', (e) =>
    store.setSimulator({ windSpeed: parseInt(e.target.value, 10) })
  );

  document.getElementById('sim-presets').addEventListener('click', (e) => {
    const btn = e.target.closest('.preset-btn');
    if (!btn) return;
    const alt = parseInt(btn.dataset.alt, 10);
    altInput.value = alt;
    store.setSimulator({ altitude: alt });
  });

  // Safety Accordion
  document.getElementById('safety-accordion').addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.closest('.accordion-item');
    const content = item.querySelector('.accordion-content');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : null;
  });

  // Gallery Lightbox
  document.getElementById('bento-gallery').addEventListener('click', (e) => {
    const item = e.target.closest('[data-gallery-index]');
    if (!item) return;
    openLightbox(parseInt(item.dataset.galleryIndex, 10));
  });

  // Modal & Lightbox Close / Keyboard
  document.getElementById('modal-close-btn').addEventListener('click', closeMountainModal);
  document.getElementById('mountain-modal').addEventListener('click', (e) => {
    if (e.target.id === 'mountain-modal') closeMountainModal();
  });

  document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMountainModal();
      closeLightbox();
    } else if (e.key === 'ArrowLeft' && store.getState().lightboxIndex !== null) {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight' && store.getState().lightboxIndex !== null) {
      stepLightbox(1);
    }
  });
}

function init() {
  const state = store.getState();

  applyTheme(state.theme);

  // Render static/initial sections
  document.getElementById('hero-summary-widget').innerHTML = renderHeroSummary(MOUNTAINS);
  document.getElementById('safety-accordion').innerHTML = renderSafetyAccordion(SAFETY_GUIDES);
  document.getElementById('bento-gallery').innerHTML = renderGallery(GALLERY_ITEMS);

  renderExplorer(state);
  updateSimulatorUI(state.simulator);

  // Subscribe UI updates to state changes
  store.subscribe((nextState) => {
    applyTheme(nextState.theme);
    renderExplorer(nextState);
    updateSimulatorUI(nextState.simulator);
  });

  bindEvents();
  initParallax();
  refreshIcons();
}

document.addEventListener('DOMContentLoaded', init);
