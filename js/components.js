/**
 * UI 컴포넌트 렌더링 함수 모음 (순수 템플릿 생성기)
 */

export function renderHeroSummary(mountains) {
  const featured = mountains.filter((m) => m.featured).slice(0, 3);
  return featured
    .map(
      (m) => `
      <article class="hero-peak-card" data-open-mountain="${m.id}" tabindex="0" role="button" aria-label="${m.name} 상세 보기">
        <div class="hero-peak-top">
          <span class="hero-peak-name">${m.name} · ${m.region}</span>
          <span class="hero-peak-diff">${m.difficulty}</span>
        </div>
        <div class="hero-peak-metrics">
          <span>${m.elevation.toLocaleString()} m</span>
          <span class="hero-peak-temp">${m.temp > 0 ? `+${m.temp}` : m.temp}°C</span>
        </div>
      </article>
    `
    )
    .join('');
}

export function renderMountainCards(mountains) {
  return mountains
    .map(
      (m) => `
      <article class="mountain-card" data-open-mountain="${m.id}" tabindex="0" role="button" aria-label="${m.name} 코스 상세 보기">
        <div class="mountain-card-media">
          <img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.onerror=null;this.src='${m.fallbackImage || ''}';" />
          <div class="card-badges">
            <span class="badge badge-region">${m.region}</span>
            <span class="badge badge-diff-${m.difficulty}">${m.difficulty}</span>
          </div>
          <span class="elevation-pill">${m.elevation.toLocaleString()} m</span>
        </div>
        <div class="mountain-card-body">
          <h3 class="mountain-card-title">${m.name}</h3>
          <p class="mountain-card-peak">${m.location || m.peak}</p>
          <div class="mountain-metrics">
            <div class="metric-item">
              <i data-lucide="clock"></i>
              <span>${m.duration}</span>
            </div>
            <div class="metric-item">
              <i data-lucide="route"></i>
              <span class="mono-text">${m.distance} km</span>
            </div>
          </div>
          <div class="tag-row">
            ${m.themes.map((t) => `<span class="tag">#${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/**
 * 등산 코스 고도 프로필 SVG 그래프 생성
 */
export function buildElevationSvg(profile) {
  const width = 640;
  const height = 180;
  const padX = 44;
  const padY = 26;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const alts = profile.map((p) => p.alt);
  const minAlt = Math.min(...alts) * 0.85;
  const maxAlt = Math.max(...alts) * 1.08;
  const range = Math.max(maxAlt - minAlt, 100);

  const coords = profile.map((p, idx) => {
    const x = padX + (idx / Math.max(profile.length - 1, 1)) * innerW;
    const y = padY + innerH - ((p.alt - minAlt) / range) * innerH;
    return { x, y, ...p };
  });

  const linePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints = `${padX},${height - padY} ${linePoints} ${coords[coords.length - 1].x.toFixed(1)},${height - padY}`;

  return `
    <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; display: block;" role="img" aria-label="등산 코스 고도 프로필 그래프">
      <defs>
        <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#10B981" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#10B981" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="currentColor" stroke-opacity="0.18" />
      <polygon points="${areaPoints}" fill="url(#elevGrad)" />
      <polyline points="${linePoints}" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${coords
        .map(
          (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="#F97316" stroke="#fff" stroke-width="1.5" />
        <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="currentColor" font-weight="600">${c.alt}m</text>
        <text x="${c.x.toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.75">${c.label}</text>
      `
        )
        .join('')}
    </svg>
  `;
}

export function renderMountainModal(mountain) {
  return `
    <img src="${mountain.image}" alt="${mountain.name}" class="modal-hero-img" onerror="this.onerror=null;this.src='${mountain.fallbackImage || ''}';" />
    <div class="tag-row" style="margin-bottom:0.6rem;">
      <span class="badge badge-region">${mountain.region}</span>
      <span class="badge badge-diff-${mountain.difficulty}">${mountain.difficulty}</span>
      <span class="badge badge-accent mono-text">${mountain.elevation.toLocaleString()} m</span>
      <span class="badge badge-accent mono-text">${mountain.temp > 0 ? `+${mountain.temp}` : mountain.temp}°C</span>
    </div>
    <h2 class="modal-title" id="modal-title">${mountain.name} · ${mountain.peak}</h2>
    <p class="modal-sub" style="margin-bottom:0.5rem; font-weight:600; color:var(--color-mint);">${mountain.location || ''}</p>
    <p class="modal-sub">${mountain.summary}</p>
    ${
      mountain.detailUrl
        ? `<div style="margin-bottom:1.1rem;"><a href="${mountain.detailUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:0.5rem 1rem; font-size:0.84rem;"><span>산림청 공식 상세 원문 보기</span><i data-lucide="external-link"></i></a></div>`
        : ''
    }

    <h3 class="modal-section-title"><i data-lucide="activity"></i> 코스 고도 프로필 (Elevation Profile)</h3>
    <div class="elevation-svg-wrap">
      ${buildElevationSvg(mountain.elevationProfile)}
    </div>

    <h3 class="modal-section-title"><i data-lucide="map"></i> 대표 등산 코스</h3>
    <div class="course-list">
      ${mountain.courses
        .map(
          (c) => `
        <div class="course-item">
          <div>
            <strong>${c.name}</strong>
            <div style="font-size:0.8rem; color:var(--text-muted);">${c.note}</div>
          </div>
          <div class="mono-text" style="text-align:right; font-size:0.82rem;">
            <div>${c.distance}</div>
            <div style="color:var(--color-orange);">${c.duration}</div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>

    <h3 class="modal-section-title"><i data-lucide="check-square"></i> 산행 준비물 체크리스트</h3>
    <div class="checklist">
      ${mountain.checklist
        .map(
          (item) => `
        <label class="check-item">
          <input type="checkbox" />
          <span>${item}</span>
        </label>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderSafetyAccordion(guides) {
  return guides
    .map(
      (g, idx) => `
      <div class="accordion-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${g.season}</span>
          <i data-lucide="chevron-down"></i>
        </button>
        <div class="accordion-content" style="${idx === 0 ? 'max-height: 320px;' : ''}">
          <div class="accordion-body">
            <ul>
              ${g.items.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

export function renderGallery(items) {
  return items
    .map(
      (item, idx) => `
      <figure class="gallery-item ${item.span}" data-gallery-index="${idx}" tabindex="0" role="button" aria-label="${item.title} 크게 보기">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <figcaption class="gallery-overlay">
          <span class="gallery-caption-title">${item.title}</span>
          <span class="gallery-caption-meta">${item.location}</span>
        </figcaption>
      </figure>
    `
    )
    .join('');
}
