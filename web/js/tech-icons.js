/**
 * tech-icons.js
 * 기술 아이콘 클릭 → 핵심 한 줄 요약 표시 (미니멀 버전)
 */

const TECH_DATA = {
  c: {
    name: 'C',
    shortDesc: '포인터, 메모리 동적 할당, 로우레벨 자료구조 구현 및 시스템 프로그래밍 기본기 보유'
  },
  cpp: {
    name: 'C++',
    shortDesc: 'Modern C++로 3D 카메라 엔진과 로우레벨 그래픽스·영상처리 파이프라인 구축'
  },
  csharp: {
    name: 'C#',
    shortDesc: 'Unity 클라이언트 핵심 언어로 컴포넌트 아키텍처와 비동기 로직 기반 안정적 흐름 제어'
  },
  java: {
    name: 'Java',
    shortDesc: '객체지향 설계 원리(SOLID) 기반 유지보수 가능한 로직 및 알고리즘·Android 연동 구현'
  },
  python: {
    name: 'Python',
    shortDesc: 'FastAPI 비동기 API, OpenCV·AI 파이프라인 연동 및 SSAFY AI 실습 경험 축적'
  },
  sql: {
    name: 'SQL',
    shortDesc: 'RDBMS 테이블 모델링, 다중 JOIN·서브쿼리 작성 및 트랜잭션 무결성 제어'
  },
  springboot: {
    name: 'Spring Boot',
    shortDesc: 'Java 기반 RESTful API 서버 설계, MVC 계층 분리 및 RDBMS 연동 백엔드 구현'
  },
  vue: {
    name: 'Vue.js',
    shortDesc: 'Vue 3 Composition API 기반 반응형 컴포넌트 설계 및 Axios 비동기 REST API 연동'
  },
  unity: {
    name: 'Unity',
    shortDesc: 'URP 커스텀 렌더 패스 최적화 및 1년간 VR 메인 클라이언트 개발 총괄 (90fps 방어)'
  },
  opengl: {
    name: 'OpenGL',
    shortDesc: 'OpenGL로 VAO/VBO 제어 및 FBO 오프스크린 후처리, 3D 기하학 렌더링 구현'
  },
  opencv: {
    name: 'OpenCV',
    shortDesc: 'C++ 기반 OpenCV로 DICOM 의료 영상 전처리 및 Watershed 세그멘테이션 구현'
  },
  cuda: {
    name: 'CUDA',
    shortDesc: 'NVIDIA CUDA 기반 GPU 병렬 컴퓨팅 원리 학습 및 의료 영상 연산 가속화 탐구'
  },
  android: {
    name: 'Android',
    shortDesc: 'Android Studio(Kotlin) 기반 청각 장애인용 AI 구화 학습 모바일 앱 프론트엔드 개발'
  }
};

let _activeTech = null;

function initTechIcons() {
  const stage = document.getElementById('tech-icon-stage');
  if (!stage) return;

  const buttons = stage.querySelectorAll('.tech-icon-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tech = btn.dataset.tech;
      if (_activeTech === tech) {
        closeTechCard();
      } else {
        openTechCard(tech, btn);
      }
    });
  });
}

function openTechCard(techKey, clickedBtn) {
  const data = TECH_DATA[techKey];
  if (!data) return;

  _activeTech = techKey;

  document.querySelectorAll('.tech-icon-btn').forEach(btn => {
    if (btn === clickedBtn) {
      btn.classList.add('is-active');
      btn.classList.remove('is-dimmed');
    } else {
      btn.classList.add('is-dimmed');
      btn.classList.remove('is-active');
    }
  });

  const panel = document.getElementById('tech-detail-panel');
  if (!panel) return;

  panel.innerHTML = `
    <span class="tech-inline-badge">${data.name}</span>
    <span class="tech-inline-desc">${data.shortDesc}</span>
  `;
  panel.classList.add('open');
}

function closeTechCard() {
  _activeTech = null;
  const panel = document.getElementById('tech-detail-panel');
  if (panel) panel.classList.remove('open');

  document.querySelectorAll('.tech-icon-btn').forEach(btn => {
    btn.classList.remove('is-active', 'is-dimmed');
  });
}
