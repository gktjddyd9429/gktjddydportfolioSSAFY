/**
 * modal.js
 * 프로젝트 상세 모달 렌더링 (한눈에 읽히는 불릿 구조 · 넓은 가로형 회고 카드)
 */

function openProjectModal(proj) {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('project-modal');
  if (!overlay || !modal) return;

  renderModalContent(proj, modal);

  overlay.classList.add('open');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  modal.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  const firstTab = modal.querySelector('.modal-tab');
  if (firstTab) firstTab.classList.add('active');

  const modalBody = modal.querySelector('#modal-body');
  if (modalBody) modalBody.scrollTop = 0;

  setTimeout(() => initImageCompare(modal), 150);
}

function closeProjectModal() {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('project-modal');
  overlay?.classList.remove('open');
  modal?.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modal-overlay')?.addEventListener('click', closeProjectModal);
  document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProjectModal();
  });
});

function renderBulletItems(itemOrArray) {
  if (!itemOrArray) return '';
  const arr = Array.isArray(itemOrArray) ? itemOrArray : [itemOrArray];
  return `<ul class="clean-bullets">${arr.map(line => `<li>${line}</li>`).join('')}</ul>`;
}

function renderModalContent(proj, modal) {
  const enriched = typeof PROJECT_ENRICHMENT !== 'undefined' ? PROJECT_ENRICHMENT[proj.id] : null;
  const hasCases = enriched?.starCases && enriched.starCases.length > 0;
  const hasRetro = Boolean(enriched?.kpt);
  const hasImpl = proj.implementations && proj.implementations.length > 0;

  // 헤더
  const header = modal.querySelector('#modal-header-content');
  if (header) {
    const valueBadges = (proj.values || []).map(v => {
      const meta = VALUES_META[v];
      return meta ? `<span class="badge badge-${meta.class}">${meta.kr}</span>` : '';
    }).join('');

    const showKr = proj.titleKr && !proj.title.includes(proj.titleKr);

    header.innerHTML = `
      <div class="modal-badges">${valueBadges}</div>
      <h2 class="modal-title">${proj.title}${showKr ? `<span class="card-title-kr"> · ${proj.titleKr}</span>` : ''}</h2>
      <div class="modal-subtitle">
        <span class="modal-meta-chip"><strong>기술</strong> ${proj.engine}</span>
        <span class="modal-meta-chip"><strong>구성</strong> ${proj.team}</span>
        <span class="modal-meta-chip"><strong>기간</strong> ${proj.period}</span>
      </div>
    `;
  }

  // 탭
  const tabsEl = modal.querySelector('#modal-tabs');
  if (tabsEl) {
    tabsEl.innerHTML = `
      <button class="modal-tab active" data-tab="overview">프로젝트 개요</button>
      ${hasCases ? '<button class="modal-tab" data-tab="cases">문제 해결 과정</button>' : ''}
      ${hasImpl ? '<button class="modal-tab" data-tab="impl">상세 구현</button>' : ''}
      ${hasRetro ? '<button class="modal-tab" data-tab="retro">회고 및 개선 방향</button>' : ''}
    `;
    tabsEl.querySelectorAll('.modal-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabsEl.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = modal.querySelector(`#panel-${tab.dataset.tab}`);
        const body = modal.querySelector('#modal-body');
        if (target && body) {
          body.scrollTo({ top: target.offsetTop - 16, behavior: 'smooth' });
        }
      });
    });
  }

  // 본문
  const body = modal.querySelector('#modal-body');
  if (body) {
    body.innerHTML = `
      ${renderOverviewPanel(proj, enriched)}
      ${hasCases ? renderCasesPanel(enriched.starCases) : ''}
      ${hasImpl ? renderImplPanel(proj) : ''}
      ${hasRetro ? renderRetroPanel(enriched.kpt) : ''}
    `;
  }

  // 푸터 링크
  const footerLinks = modal.querySelector('#modal-footer-links');
  if (footerLinks) {
    const links = [];
    if (proj.links?.github) links.push(`<a href="${proj.links.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub 저장소 ↗</a>`);
    if (proj.links?.youtube) links.push(`<a href="${proj.links.youtube}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">▶ 시연 영상</a>`);
    if (proj.links?.notion) links.push(`<a href="${proj.links.notion}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">상세 문서</a>`);
    footerLinks.innerHTML = links.join('');
  }
}

function renderOverviewPanel(proj, enriched) {
  const rawVideoUrl = proj.media?.videoUrl || '';
  const videoSrc = rawVideoUrl ? rawVideoUrl.replace('youtube.com', 'youtube-nocookie.com') : '';

  const mediaBlock = videoSrc
    ? `<div class="overview-video-wrap">
         <div class="overview-video-frame">
           <iframe src="${videoSrc}" frameborder="0"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             referrerpolicy="strict-origin-when-cross-origin"
             allowfullscreen>
           </iframe>
         </div>
         ${proj.links?.youtube ? `
           <div class="overview-video-link">
             <a href="${proj.links.youtube}" target="_blank" rel="noopener">
               ※ 영상 재생이 원활하지 않을 경우 <u>YouTube에서 직접 보기 ↗</u>
             </a>
           </div>` : ''}
       </div>`
    : (proj.media?.thumbnail
        ? `<div class="overview-hero"><img src="${proj.media.thumbnail}" alt="${proj.title}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>`
        : '');

  const tradeoffsHtml = (enriched?.techTradeoffs && enriched.techTradeoffs.length > 0)
    ? `
      <div class="tradeoff-box">
        <h4 class="tradeoff-heading">기술 도입 배경 및 설계 판단</h4>
        <div class="tradeoff-list">
          ${enriched.techTradeoffs.map(t => `
            <div class="tradeoff-item">
              <div class="tradeoff-tech">${t.tech}</div>
              <div class="tradeoff-reason">${t.reason}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

  return `
    <section id="panel-overview" class="modal-section">
      <h3 class="modal-section-title">프로젝트 개요</h3>
      ${mediaBlock}
      <div class="overview-summary-box">
        <p class="overview-lead">${enriched?.refinedSummary || proj.overview?.story || proj.summary}</p>
        <div class="overview-meta-grid">
          <div class="overview-meta-item">
            <div class="overview-meta-label">담당 역할</div>
            <div class="overview-meta-val">${enriched?.contribution || proj.role}</div>
          </div>
          <div class="overview-meta-item">
            <div class="overview-meta-label">개발 기간</div>
            <div class="overview-meta-val">${proj.period} (${proj.duration})</div>
          </div>
          <div class="overview-meta-item">
            <div class="overview-meta-label">주요 성과</div>
            <div class="overview-meta-val">${proj.achievement || proj.genre}</div>
          </div>
        </div>
      </div>
      ${tradeoffsHtml}
    </section>
  `;
}

function renderCasesPanel(cases) {
  const cards = cases.map((c, idx) => `
    <div class="case-card">
      <div class="case-header">
        <span class="case-num">0${idx + 1}</span>
        <h4>${c.title}</h4>
      </div>
      ${c.metrics ? `
        <div class="case-metrics-bar">
          <div class="case-metric-step before">
            <span class="case-metric-label">개선 전</span>
            <strong>${c.metrics.before}</strong>
          </div>
          <div class="case-metric-arrow" aria-hidden="true">→</div>
          <div class="case-metric-step after">
            <span class="case-metric-label">개선 후</span>
            <strong>${c.metrics.after}</strong>
          </div>
          <div class="case-metric-step delta">
            <span class="case-metric-label">핵심 성과</span>
            <strong>${c.metrics.delta}</strong>
          </div>
        </div>
      ` : ''}
      <div class="case-rows">
        <div class="case-row-item">
          <div class="case-row-badge neutral">문제 상황</div>
          <div class="case-row-body">${renderBulletItems(c.problem)}</div>
        </div>
        <div class="case-row-item">
          <div class="case-row-badge accent">해결 과정</div>
          <div class="case-row-body">${renderBulletItems(c.action)}</div>
        </div>
        <div class="case-row-item">
          <div class="case-row-badge result">적용 결과</div>
          <div class="case-row-body">${renderBulletItems(c.result)}</div>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <section id="panel-cases" class="modal-section">
      <h3 class="modal-section-title">문제 해결 과정</h3>
      ${cards}
    </section>
  `;
}

function renderRetroPanel(retro) {
  return `
    <section id="panel-retro" class="modal-section">
      <h3 class="modal-section-title">프로젝트 회고 및 개선 방향</h3>
      <div class="retro-stack">
        <div class="retro-row keep">
          <div class="retro-tag-col">
            <span class="retro-pill keep">성과와 배운 점</span>
          </div>
          <div class="retro-content-col">
            ${renderBulletItems(retro.keep)}
          </div>
        </div>
        <div class="retro-row problem">
          <div class="retro-tag-col">
            <span class="retro-pill problem">아쉬웠던 지점</span>
          </div>
          <div class="retro-content-col">
            ${renderBulletItems(retro.problem)}
          </div>
        </div>
        <div class="retro-row try">
          <div class="retro-tag-col">
            <span class="retro-pill try">향후 개선 방향</span>
          </div>
          <div class="retro-content-col">
            ${renderBulletItems(retro.try)}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderImplPanel(proj) {
  const cards = proj.implementations.map((impl, idx) => {
    const meta = impl.valueTag ? VALUES_META[impl.valueTag] : null;
    const itemsHtml = (impl.content || []).map(item => {
      if (typeof item === 'string') {
        return `<p class="impl-text">${item}</p>`;
      }
      if (item.type === 'image') {
        const fitClass = item.fit === 'natural' ? ' natural' : '';
        return `
          <figure class="impl-figure${fitClass}">
            <img src="${item.src}" alt="${item.label || impl.title}" loading="lazy" onerror="this.closest('figure').style.display='none'">
            ${item.label ? `<figcaption class="impl-figcaption"><span>${item.label}</span></figcaption>` : ''}
          </figure>
        `;
      }
      if (item.type === 'code') {
        return `
          <figure class="impl-figure">
            <img src="${item.src}" alt="${impl.title} 코드" loading="lazy" onerror="this.closest('figure').style.display='none'">
            <figcaption class="impl-figcaption">
              <span>${item.label || '핵심 구현 코드'}</span>
              ${item.github ? `<a href="${item.github}" target="_blank" rel="noopener" class="impl-code-link">GitHub에서 코드 보기 ↗</a>` : ''}
            </figcaption>
          </figure>
        `;
      }
      if (item.type === 'compare') {
        return `
          <div class="compare-container" data-compare>
            <img class="compare-img" src="${item.after.src}" alt="${item.after.label}" loading="lazy">
            <div class="compare-before-wrap">
              <img src="${item.before.src}" alt="${item.before.label}" loading="lazy">
            </div>
            <span class="compare-label left">${item.before.label}</span>
            <span class="compare-label right">${item.after.label}</span>
            <input type="range" min="5" max="95" value="50" class="compare-slider" aria-label="전후 비교 슬라이더">
          </div>
        `;
      }
      return '';
    }).join('');

    return `
      <div class="impl-card">
        <div class="impl-card-header">
          <h4 class="impl-card-title">${idx + 1}. ${impl.title}</h4>
          ${meta ? `<span class="badge badge-${meta.class}">${meta.kr}</span>` : ''}
        </div>
        ${itemsHtml}
      </div>
    `;
  }).join('');

  return `
    <section id="panel-impl" class="modal-section">
      <h3 class="modal-section-title">상세 구현 내역</h3>
      ${cards}
    </section>
  `;
}

function initImageCompare(root) {
  root.querySelectorAll('[data-compare]').forEach(box => {
    const slider = box.querySelector('.compare-slider');
    const beforeWrap = box.querySelector('.compare-before-wrap');
    const beforeImg = beforeWrap?.querySelector('img');
    if (!slider || !beforeWrap || !beforeImg) return;

    const syncWidth = () => {
      beforeImg.style.width = `${box.offsetWidth}px`;
    };
    syncWidth();
    window.addEventListener('resize', syncWidth, { passive: true });

    slider.addEventListener('input', () => {
      beforeWrap.style.width = `${slider.value}%`;
    });
  });
}
