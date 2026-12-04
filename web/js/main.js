/**
 * main.js
 * SSAFY 잡페어 공통 포트폴리오 메인 스크립트
 */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroTyping();
  initTechIcons();
  initProjectsGrid();
  initCoreValues();
  initFilterTabs();
  initScrollProgress();
  initRevealObserver();
});

// ─────────────────────────────────────────────
// 1. Navigation
// ─────────────────────────────────────────────
function initNav() {
  const nav = document.getElementById('site-nav');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-close');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav?.classList.add('nav-scrolled');
    } else {
      nav?.classList.remove('nav-scrolled');
    }
    updateActiveNav();
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    mobileNav?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeMobileNav() {
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  }

  mobileClose?.addEventListener('click', closeMobileNav);
  mobileNav?.addEventListener('click', (e) => {
    if (e.target === mobileNav) closeMobileNav();
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        closeMobileNav();
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let currentId = '';

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 110 && rect.bottom >= 110) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

// ─────────────────────────────────────────────
// 2. 히어로 타이핑 (잡페어 모든 기업 공통 포지셔닝)
// ─────────────────────────────────────────────
function initHeroTyping() {
  const el = document.getElementById('hero-typing');
  if (!el) return;

  const words = [
    'URP 렌더 패스 개선 · VR 90fps 달성',
    '순수 C++ · OpenGL 렌더링 파이프라인 구축',
    'Android · MediaPipe · LLM 분석 서비스 구현',
    '컴퓨터학부 복수전공 · SSAFY SW·AI 과정',
  ];

  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 45 : 72);
  }
  type();
}

// ─────────────────────────────────────────────
// 3. 프로젝트 그리드 렌더링 & 필터
// ─────────────────────────────────────────────
function initProjectsGrid() {
  renderProjects('all');
}

function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  if (!grid || typeof PROJECTS_DATA === 'undefined') return;

  const sorted = [...PROJECTS_DATA].sort((a, b) => {
    if (typeof PROJECT_PRIORITY_ORDER === 'undefined') return 0;
    const ia = PROJECT_PRIORITY_ORDER.indexOf(a.id);
    const ib = PROJECT_PRIORITY_ORDER.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const filtered = filter === 'all'
    ? sorted
    : sorted.filter(p => p.category === filter);

  grid.innerHTML = filtered.map((proj, idx) => buildProjectCard(proj, idx)).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const proj = PROJECTS_DATA.find(p => p.id === card.dataset.projectId);
      if (proj) openProjectModal(proj);
    });
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.05 });

  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function buildProjectCard(proj) {
  let thumbClass = '';
  let thumb = '';

  if (proj.id === 'eorum') {
    thumbClass = 'thumb-contain light-frame';
    thumb = `<img src="${proj.media.thumbnail}" alt="${proj.title}" loading="lazy" onerror="this.parentElement.innerHTML=cardPlaceholder('${proj.title}')">`;
  } else if (proj.id === 'dicom') {
    thumbClass = 'thumb-contain dark-frame';
    thumb = `<img src="${proj.media.thumbnail}" alt="${proj.title}" loading="lazy" onerror="this.parentElement.innerHTML=cardPlaceholder('${proj.title}')">`;
  } else if (proj.id === 'homer-simpson') {
    thumbClass = 'thumb-contain light-frame';
    thumb = `<img src="${proj.media.thumbnail}" alt="${proj.title}" loading="lazy" onerror="this.parentElement.innerHTML=cardPlaceholder('${proj.title}')">`;
  } else {
    thumb = proj.media?.thumbnail
      ? `<img src="${proj.media.thumbnail}" alt="${proj.title}" loading="lazy" onerror="this.parentElement.innerHTML=cardPlaceholder('${proj.title}')">`
      : cardPlaceholder(proj.title);
  }

  const valueBadges = (proj.values || []).slice(0, 2).map(v => {
    const meta = VALUES_META[v];
    return meta ? `<span class="badge badge-${meta.class}">${meta.kr}</span>` : '';
  }).join('');

  const tags = (proj.tags || []).slice(0, 4).map(t =>
    `<span class="badge badge-ghost">${t}</span>`
  ).join('');

  const enriched = typeof PROJECT_ENRICHMENT !== 'undefined' ? PROJECT_ENRICHMENT[proj.id] : null;
  const summaryText = enriched?.refinedSummary || proj.summary;
  const showKr = proj.titleKr && !proj.title.includes(proj.titleKr);

  return `
    <article class="project-card ${proj.isFeatured ? 'featured' : ''} reveal" data-project-id="${proj.id}">
      <div class="card-thumbnail ${thumbClass}">
        ${thumb}
        <div class="card-thumbnail-overlay"></div>
        <div class="card-type-badge">
          <span class="badge ${proj.isFeatured ? 'badge-royal' : 'badge-blue'}">
            ${proj.isFeatured ? '대표 프로젝트' : '프로젝트'}
          </span>
        </div>
        ${proj.media?.videoUrl ? '<div class="card-play-btn" aria-label="시연 영상 포함">▶</div>' : ''}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="badge badge-ghost card-engine-badge">${proj.engine}</span>
          <span class="card-period">${proj.periodShort}</span>
        </div>
        ${valueBadges ? `<div class="card-values">${valueBadges}</div>` : ''}
        <h3 class="card-title">${proj.title}${showKr ? `<span class="card-title-kr"> · ${proj.titleKr}</span>` : ''}</h3>
        <p class="card-desc">${summaryText}</p>
        ${proj.achievement ? `<div class="card-achievement"><span>${proj.achievement}</span></div>` : ''}
        <div class="card-tags">${tags}</div>
        <div class="card-footer">
          <div class="card-links" onclick="event.stopPropagation()">
            ${proj.links?.github ? `<a href="${proj.links.github}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">GitHub</a>` : ''}
            ${proj.links?.youtube ? `<a href="${proj.links.youtube}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">▶ Demo</a>` : ''}
          </div>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();openProjectModalById('${proj.id}')">
            상세 분석 →
          </button>
        </div>
      </div>
    </article>
  `;
}

function cardPlaceholder(title) {
  return `<div class="card-thumbnail-placeholder"><span>${title}</span></div>`;
}

window.openProjectModalById = function (id) {
  const proj = PROJECTS_DATA.find(p => p.id === id);
  if (proj) openProjectModal(proj);
};

function initFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderProjects(tab.dataset.filter);
    });
  });
}

// ─────────────────────────────────────────────
// 4. 잡페어 공통 4대 엔지니어링 핵심 가치
// ─────────────────────────────────────────────
function initCoreValues() {
  const container = document.getElementById('values-container');
  if (!container || typeof VALUES_META === 'undefined') return;

  const valueEvidences = {
    originality: [
      'UX 병목의 구조적 해결: 복잡한 지우개 토글을 "덧그릴수록 기억이 흐려지는" 핵심 인터랙션으로 전환 (The Mute Brush_)',
      '멀미 없는 씬 전환: Render Texture의 VR 시차 문제를 Stencil Buffer 마스킹 기법으로 근본 해결',
      '청각 장애인 구화 학습: DTW 시계열 매칭과 AI 피드백을 결합한 모바일 학습 서비스 구현 (이오름)',
    ],
    challenge: [
      '로우레벨 직접 구현: 상용 엔진 없이 순수 C++/OpenGL/GLSL로 1인칭 카메라와 FBO 커널 필터 파이프라인 구축 (Seek the card)',
      '수학 기반 3D 모델링: 외부 에셋 없이 기하 프리미티브의 계층 행렬 변환만으로 3D 캐릭터 구현 (Homer Simpson)',
      '의료 영상 파이프라인: DICOM 원시 CT 데이터 전처리부터 Watershed 영역 분할까지 직접 구현 (DICOM Segmentation)',
    ],
    passion: [
      '성능 병목 수치 개선: 오픈소스 URP 렌더 패스 코드를 직접 분석·다운샘플링 최적화하여 VR 90fps 안정 방어',
      '1년 장기 프로젝트 완주: 메인 개발자로서 마일스톤 관리부터 졸업 전시 런칭까지 끝까지 책임 완수',
      '지속적 역량 확장: 글로벌미디어·컴퓨터학부 복수전공 이수 후 SSAFY에서 알고리즘과 AI 실무 역량 심화',
    ],
    human: [
      '사용자 중심 설계: Follow Camera·Gaze 시선 추적·최적화 파이프라인으로 실제 사용자의 편의와 몰입 최우선 고려',
      '직군 간 원활한 협업: 기획자·디자이너·백엔드 개발자와 Git 브랜치 전략 및 정기 피드백으로 요구사항 변화에 유연 대응',
      '사회적 가치 창출: 청각 장애인의 구화 학습을 돕는 AI 입모양·음성 분석 앱(이오름) 설계 및 구현',
    ],
  };

  container.innerHTML = Object.entries(VALUES_META).map(([key, meta]) => `
    <div class="value-card reveal">
      <div class="value-keyword">${meta.label}</div>
      <div class="value-title">${meta.kr}</div>
      <p class="value-desc">${meta.desc}</p>
      <ul class="value-evidences">
        ${(valueEvidences[key] || []).map(e => `<li>${e}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────
// 5. 스크롤 진행 바 & 리빌 옵저버
// ─────────────────────────────────────────────
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, { passive: true });
}

function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}
