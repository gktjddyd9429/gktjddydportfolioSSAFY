/**
 * projects-data.js
 * 하성용 포트폴리오 프로젝트 데이터 (Agent.md 기반 실측 데이터)
 */

const PROJECTS_DATA = [
  // ============================================================
  // [MAIN] The Mute Brush_ (침묵의 붓)
  // ============================================================
  {
    id: 'mute-brush',
    isFeatured: true,
    type: 'main',
    category: 'unity',
    title: 'The Mute Brush_',
    titleKr: '침묵의 붓',
    genre: 'VR 시뮬레이션 / 내러티브 체험',
    engine: 'Unity + URP + VR (Meta Quest)',
    period: '2024.06.01 ~ 2025.05.24',
    periodShort: '2024.06 – 2025.05',
    duration: '약 1년',
    team: '3인 팀 (클라이언트 1[본인], 기획 1, 3D 모델링 1)',
    role: '메인 클라이언트 프로그래머 (C# 전체 VR 로직 설계)',
    tags: ['Unity', 'C#', 'URP', 'VR', 'HLSL', 'Meta Quest', 'VR Optimization'],
    values: ['originality', 'challenge', 'passion', 'human'],
    summary: '치매에 걸린 노화가의 시점에서, VR 세계에서 붓을 이용해 기억을 그려 나가는 시뮬레이션 프로젝트. 스토리가 진행될수록 그려진 기억이 흐려지고 왜곡되어 가는 과정을 체험합니다',
    achievement: 'VR HMD 72/90fps 안정 방어 달성 | VR 체험 졸업 전시 ',
    media: {
      thumbnail:   'assets/images/projects/mute-brush/mb_hero_thumb.jpg',
      screenshots: [
        'assets/images/projects/mute-brush/mb_texture_before.jpg',
        'assets/images/projects/mute-brush/mb_texture_after.jpg',
        'assets/images/projects/mute-brush/mb_portal_view.jpg',
        'assets/images/projects/mute-brush/mb_glitch_effect.jpg',
      ],
      videoUrl: 'https://www.youtube-nocookie.com/embed/njvaomx2ybs',
    },
    links: {
      github:  'https://github.com/gktjddyd/The-Mute-Brush_',
      youtube: 'https://www.youtube.com/watch?v=njvaomx2ybs',
      notion:  '',
    },
    overview: {
      story: '플레이어는 붓으로 과거의 단편들을 복원하며 기억과 감정을 되살리지만, 스토리가 진행될수록 치매 증상이 심해져 그려진 기억이 흐려지고 왜곡되어 가는 과정을 체험합니다. 끝을 모르는 기억의 상실 속에서, 그래도 붓을 들어 마지막 기억을 그려보는 이야기',
    },
    implementations: [
      {
        id: 'drawing',
        title: 'VR 3D 드로잉 · 팔레트 · 지우개 시스템',
        valueTag: 'originality',
        content: [
          '<strong>3D 입체 드로잉:</strong> VR 컨트롤러 중지 그립으로 붓을 쥐고 검지 트리거로 3D 공간에 입체 선 드로잉 구현',
          '<strong>2중 리스트 좌표 관리:</strong> 부분 수정·삭제 효율을 위해 Unity Line Renderer 좌표를 2중 리스트(List&lt;List&lt;Vector3&gt;&gt;)로 저장',
          '<strong>붓 질감 개선 과제:</strong> 기본 Unlit 라인의 평면적이고 단조로운 질감에 대한 시각 피드백 확인',
          { type: 'compare', before: { src: 'assets/images/projects/mute-brush/mb_texture_before.jpg', label: 'BEFORE - 단조로운 Unlit 라인' }, after: { src: 'assets/images/projects/mute-brush/mb_texture_after.jpg', label: 'AFTER - Normal Map + Lit Shader 붓터치' } },
          '<strong>입체 붓터치 쉐이더:</strong> 붓 자국 Texture와 Normal Map을 결합한 Double-sided Lit Shader 적용 및 UV Tiling/Offset 정밀 보정',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_drawing_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/3D_Pen_drawing' },
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_palette_view.jpg', label: '3D 공간 팔레트 시스템' },
          '<strong>3D 팔레트 & 양손잡이 지원:</strong> 붓 끝 Sphere Collider와 팔레트 색상 충돌 시 즉각 변색, 붓을 쥔 반대 손에 팔레트 자동 생성',
          '<strong>치매 내러티브 지우개:</strong> 복잡한 버튼 토글 대신 "치매 심화 시 덧그릴수록 기존 기억이 지워지는" 연출로 전환',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_eraser_deleted.jpg', label: '지우개 덧칠 페인팅 삭제 연출' },
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_dementia_worse.jpg', label: '치매 심화 - 기억 왜곡/지워지는 연출' },
          '<strong>Segment-Sphere 정밀 판정:</strong> 선의 Bounding Box 1차 충돌 후 선분-구 교차 검사로 해당 정점 리스트만 선별 삭제',
        ]
      },
      {
        id: 'portal',
        title: 'Stencil Buffer 기반 VR 장면 전환 포탈',
        valueTag: 'originality',
        content: [
          '<strong>멀미 원인 해결:</strong> VR Multi-pass 환경에서 시선과 화면이 어긋나던 Render Texture 대신 Stencil Buffer 마스킹 채택',
          '<strong>레이어 마스킹 렌더링:</strong> 문 안쪽 Quad Material에 Stencil ID를 부여해 마스킹 영역에만 너머의 공간 노출',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_portal_view.jpg', label: 'Stencil Buffer 포탈 렌더링 결과' },
          '<strong>비가시 오브젝트 컬링 & 이동:</strong> 포탈 뷰에서 보이지 않는 오브젝트를 제거해 부하를 줄이고, 충돌 시 본 맵으로 즉각 이동 처리',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_portal_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/Portal_Stencil_Buffer' }
        ]
      },
      {
        id: 'dialogue',
        title: 'Gaze 시선 인터랙션 & 추적형 다이얼로그 UI',
        valueTag: 'human',
        content: [
          '<strong>Gaze 시선 트리거:</strong> 특정 구역(Box Collider) 진입 후 대상 오브젝트를 Raycast로 응시할 때만 핵심 안내 문구 출력',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_dialogue_gaze.jpg', label: 'Gaze 시선 감지 다이얼로그 UI' },
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_dialogue_world.jpg', label: '3D 공간 월드 텍스트 연출' },
          '<strong>시야 추적 보간:</strong> 시선을 돌려도 안내를 놓치지 않도록 Vector3.Lerp 위치 보간 및 LookAt 자동 회전 적용',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_dialogue_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/VR_TextDialogue_System' },
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_follow_camera_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/VR_TextDialogue_System' }
        ]
      },
      {
        id: 'gesture',
        title: '$P Point-Cloud 기반 VR 제스처 인식',
        valueTag: 'challenge',
        content: [
          '<strong>궤적 일치율 판별:</strong> $P Point-Cloud Recognizer로 컨트롤러 궤적을 분석해 동작 종류 및 일치율 반환 (기억 수호 퀘스트 연동)',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_gesture_hint.jpg', label: '제스처 궤적 힌트 화살표 연출' },
          '<strong>빌드 호환 데이터 파이프라인:</strong> 학습된 제스처 XML 데이터를 Resources 경로에 배치해 빌드 환경에서도 즉시 로드',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_gesture_debug.png', label: '제스처 일치율 0.9057 콘솔 로그', fit: 'natural' },
          '<strong>연산 최적화 & 짐벌락 방지:</strong> 루트 연산이 없는 sqrMagnitude 거리 판별 및 Quaternion 기반 시선 방향 보정 구현',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_gesture_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/Gesture_Recognize' }
        ]
      },
      {
        id: 'glitch',
        title: 'Kino Glitch URP 렌더 패스 프레임 최적화',
        valueTag: 'passion',
        content: [
          '<strong>VR 프레임 드랍 이슈:</strong> 치매 시각 왜곡용 Post-Processing Glitch 적용 시 VR HMD에서 심각한 프레임 저하 및 멀미 발생',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_glitch_effect.jpg', label: '글리치 시각 왜곡 연출 씬' },
          '<strong>렌더 패스 직접 수정:</strong> 오픈소스 Kino Glitch URP Render Pass에 렌더 타깃 다운샘플링(downsampleFactor) 및 프레임 스킵 추가',
          '<strong>최적화 결과:</strong> 글리치 활성 상태에서도 프레임 차이를 체감하기 어려운 72 / 90 fps 안정 방어 달성',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_glitch_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/Optimize_Glitch_Effect' }
        ]
      },
      {
        id: 'footstep',
        title: '바닥 재질 감지형 발소리 시스템',
        valueTag: 'human',
        content: [
          '<strong>오작동 방지:</strong> 조이스틱 입력과 실제 이동 거리를 함께 체크해 벽에 막힌 제자리 입력 시 발소리 재생 차단',
          '<strong>재질별 랜덤 사운드:</strong> 하향 Raycast로 바닥 태그(floor, water, stone)를 식별하고 재질별 오디오 배열에서 랜덤 재생',
          { type: 'code', src: 'assets/images/projects/mute-brush/mb_footstep_code.png', github: 'https://github.com/gktjddyd/The-Mute-Brush_/tree/main/FootStep' }
        ]
      },
      {
        id: 'lightmaps',
        title: 'Baked Lightmaps & 포스트 프로세싱 파이프라인',
        valueTag: 'originality',
        content: [
          '<strong>실시간 조명 부하 제거:</strong> 1024×1024 BC6H 압축 라이트맵 베이킹 및 Baked GI 적용으로 VR 프레임 확보와 그래픽 품질 동시 달성',
          { type: 'image', src: 'assets/images/projects/mute-brush/mb_baked_lightmaps.png', label: '라이트맵 베이킹 인스펙터' },
          '<strong>분위기 연출:</strong> 블러·글리치·색보정 포스트 프로세싱으로 기억 상실 단계별 공간 분위기 전환'
        ]
      }
    ],
    troubleshooting: [
      {
        issue:    'VR Multi-pass 렌더링 환경에서 Render Texture 사용 시 시선 불일치로 극심한 멀미 유발',
        analysis: 'VR의 좌안/우안 각각 다른 뷰포트를 렌더링하는 Multi-pass 구조에서, Render Texture가 단일 뷰포트 기준으로 갱신되어 눈과 화면이 어긋나는 현상 확인',
        solution: 'Stencil Buffer 마스킹 기술로 전환. 문 안쪽 Quad에 Stencil ID 부여 후 해당 픽셀에만 포탈 맵을 렌더링. 비가시 오브젝트 컬링으로 부하 최소화',
        result:   '위화감 없는 VR 공간 전환 달성. 멀미 완전 해결',
        valueTag: 'challenge',
      },
      {
        issue:    'Kino Glitch Post-Processing 적용 시 VR HMD에서 극심한 프레임 드랍 및 멀미 재발',
        analysis: '오픈소스 Kino Glitch의 URP Render Pass가 VR 환경의 고해상도 더블 렌더링에 맞게 최적화되지 않아 GPU 과부하 발생 확인',
        solution: 'URP Render Pass 코드를 직접 수정. downsampleFactor를 활용한 렌더 타깃 다운샘플링 및 프레임 스킵 기법 추가 구현',
        result:   '글리치 연출 적용 시에도 72/90fps 안정 방어. VR 멀미 현상 완벽 제거',
        valueTag: 'passion',
      },
    ],
  },

  // ============================================================
  // [SUB 1] Carrot Mansion (캐럿 맨션)
  // ============================================================
  {
    id: 'carrot-mansion',
    isFeatured: false,
    type: 'sub',
    category: 'unity',
    title: 'Carrot Mansion',
    titleKr: '캐럿 맨션',
    genre: '1인칭 공포 게임',
    engine: 'Unity, C#',
    period: '2024.08',
    periodShort: '2024.08',
    duration: '1개월',
    team: '1인 개발',
    role: '기획 + 클라이언트 개발 전담',
    tags: ['Unity', 'C#', 'Horror', 'Endless Hallway'],
    values: ['originality', 'challenge', 'passion'],
    summary: '낯선 저택에서 깨어난 주인공이 집안의 물품들과 상호작용하며 순차적으로 해금되는 기이한 이상 현상을 극복하고 탈출하는 1인칭 공포 게임',
    achievement: '텔레포트 기반 끝없는 복도(Endless Hallway) 착각 연출 완성',
    media: {
      thumbnail:   'assets/images/projects/carrot-mansion/cm_thumb.jpg',
      screenshots: [
        'assets/images/projects/carrot-mansion/cm_monsters.jpg',
        'assets/images/projects/carrot-mansion/cm_endless_hallway.jpg',
        'assets/images/projects/carrot-mansion/cm_loop_code.png',
      ],
      videoUrl: 'https://www.youtube-nocookie.com/embed/C_BWhqFXEhw',
    },
    links: {
      github:  '',
      youtube: 'https://youtu.be/C_BWhqFXEhw',
      notion:  '',
    },
    overview: {
      story: '낯선 저택에서 깨어난 주인공이 물품들과 상호작용하며 기이한 현상을 해결하고 탈출을 시도하는 1인칭 공포 게임',
    },
    implementations: [
      {
        id: 'endless',
        title: '텔레포트 기반 끝없는 복도 무한 루프',
        valueTag: 'challenge',
        content: [
          { type: 'image', src: 'assets/images/projects/carrot-mansion/cm_endless_hallway.jpg', label: '끝없는 복도 전경' },
          '<strong>비가시 순간이동 연출:</strong> 조명이 닿지 않는 복도 끝 지점에 트리거를 배치해 진입 즉시 복도 시작 위치로 강제 이동',
          '<strong>물리 컴포넌트 제어:</strong> CharacterController 충돌 방지를 위해 순간이동 직전 일시 비활성화 후 위치 갱신·재활성화 처리',
          '<strong>회차별 상태 머신:</strong> 복도 루프마다 currentIndex를 증가시키고 조명·효과음을 연동해 점진적으로 다른 이상 현상 발동',
          { type: 'image', src: 'assets/images/projects/carrot-mansion/cm_monsters.jpg', label: '저택 이상 현상 씬' },
          '<strong>트리거 누락 보강:</strong> 고속 이동 시 단일 Raycast 무시 현상을 분석해 다중 Raycast 및 BoxCollider 볼륨 트리거 구조 도출',
          { type: 'code', src: 'assets/images/projects/carrot-mansion/cm_loop_code.png', label: '텔레포트 & 루프 카운트 코드' }
        ]
      }
    ],
    troubleshooting: [
      {
        issue:    'currentIndex 루프 상태와 연동한 순차적 공포 이벤트 발동 시 단일 Raycast 프레임 누락 현상',
        analysis: '빠른 이동 속도에서 단일 Raycast가 트리거 영역을 건너뛰는 프레임 단위 누락 발생',
        solution: '감지 영역 보강: 다중 Raycast 배치 및 BoxCollider 트리거 병행 설계로 감지 안정성 확보',
        result:   '루프 기반 공포 이벤트 순차 발동 100% 신뢰성 달성',
        valueTag: 'challenge',
      },
    ],
  },

  // ============================================================
  // [SUB 2] Seek the card (카드 탐색)
  // ============================================================
  {
    id: 'seek-card',
    isFeatured: false,
    type: 'sub',
    category: 'opengl',
    title: 'Seek the card',
    titleKr: '카드 탐색',
    genre: '3D 탐색 퍼즐 / 방 탈출',
    engine: 'C++, OpenGL, GLSL',
    period: '2024.05',
    periodShort: '2024.05',
    duration: '약 3주',
    team: '1인 개발',
    role: '렌더링 파이프라인 및 카메라 시스템 전담',
    tags: ['C++', 'OpenGL', 'GLSL', 'Phong Shading', 'FBO', 'Normal Map'],
    values: ['originality', 'challenge', 'passion'],
    summary: 'OpenGL을 기반으로 구축된 3D 스테이지에서 숨겨진 단서 카드를 찾아 비밀번호를 풀고 방을 탈출하는 3D 그래픽스 탐색 퍼즐 프로젝트',
    achievement: 'FBO 기반 3x3 커널 포스트프로세싱 파이프라인 직접 구현',
    media: {
      thumbnail:   'assets/images/projects/seek-card/sc_thumb.jpg',
      screenshots: [
        'assets/images/projects/seek-card/sc_village.jpg',
        'assets/images/projects/seek-card/sc_camera_code.png',
        'assets/images/projects/seek-card/sc_postprocess_before.jpg',
        'assets/images/projects/seek-card/sc_postprocess_after.jpg',
      ],
      videoUrl: 'https://www.youtube-nocookie.com/embed/c1g3beWfdfM',
    },
    links: {
      github:  'https://github.com/gktjddyd/Seek-the-card/tree/main/CodeCollection',
      youtube: 'https://youtu.be/c1g3beWfdfM',
      notion:  '',
    },
    overview: {
      story: '순수 C++과 OpenGL로 1인칭 카메라와 FBO 포스트프로세싱 파이프라인을 직접 구현한 그래픽스 심화 프로젝트',
    },
    implementations: [
      {
        id: 'camera',
        title: '오일러 각 기반 1인칭 FPS 카메라',
        valueTag: 'challenge',
        content: [
          { type: 'image', src: 'assets/images/projects/seek-card/sc_village.jpg', label: '3D 스테이지 마을 전경' },
          '<strong>실시간 시선 벡터 연산:</strong> 마우스 Yaw·Pitch 입력을 삼각함수 라디안으로 변환해 CameraFront 벡터를 매 프레임 갱신',
          '<strong>화면 반전 방지 & 외적 이동:</strong> Pitch 각도를 -55° ~ 55°로 제한하고, CameraFront × CameraUp 벡터 외적으로 WASD 자유 이동 구현',
          { type: 'code', src: 'assets/images/projects/seek-card/sc_camera_code.png', label: '오일러 각 FPS 카메라 코드' }
        ]
      },
      {
        id: 'fbo',
        title: 'FBO 오프스크린 렌더링 & 3×3 커널 후처리',
        valueTag: 'challenge',
        content: [
          '<strong>오프스크린 렌더링:</strong> 3D 씬 전체를 FBO(Frame Buffer Object) 텍스처에 먼저 그린 뒤 스크린 Quad에 매핑',
          { type: 'compare', before: { src: 'assets/images/projects/seek-card/sc_postprocess_before.jpg', label: 'BEFORE (원본)' }, after: { src: 'assets/images/projects/seek-card/sc_postprocess_after.jpg', label: 'AFTER (3×3 엣지 필터)' } },
          '<strong>GLSL 커널 필터링:</strong> 프래그먼트 쉐이더에서 3×3 커널 행렬 연산을 수행해 샤프닝·가우시안 블러·엣지 검출 실시간 전환'
        ]
      }
    ],
    troubleshooting: [],
  },

  // ============================================================
  // [SUB 3] 이오름 (Eorum)
  // ============================================================
  {
    id: 'eorum',
    isFeatured: false,
    type: 'sub',
    category: 'other',
    title: '이오름 (Eorum)',
    titleKr: '이오름',
    genre: 'AI 기반 청각장애인 보조 앱',
    engine: 'Android Studio, FastAPI, OpenCV, Docker',
    period: '2024 (캡스톤디자인 프로젝트)',
    periodShort: '2024',
    duration: '약 4개월',
    team: '3인 팀 (프론트엔드 전담, DTW 알고리즘, AI 프롬프트 설계)',
    role: '안드로이드 프론트엔드 + DTW 알고리즘 구현',
    tags: ['Android', 'Kotlin', 'FastAPI', 'MediaPipe', 'DTW', 'Gemini 1.5-Flash', 'Docker'],
    values: ['human', 'originality', 'passion'],
    summary: '청각 장애인의 원활한 소통을 돕는 AI 기반 입모양(구화) 분석 및 발음 교정 학습 Android 애플리케이션',
    achievement: '입모양(DTW) · 음성(G2P · LLM) 동시 분석 및 발음 교정 파이프라인 구현',
    media: {
      thumbnail:   'assets/images/projects/eorum/eorum_mouth.jpg',
      screenshots: [
        'assets/images/projects/eorum/eorum_mouth.jpg',
        'assets/images/projects/eorum/eorum_score.jpg',
        'assets/images/projects/eorum/eorum_feedback.jpg',
      ],
      videoUrl: '',
    },
    links: {
      github:  'https://github.com/naboyeong/Eorum',
      youtube: '',
      notion:  '',
    },
    overview: {
      story: '청각 장애인이 입모양(구화)으로 소통을 학습할 수 있도록 AI가 발음 유사도를 실시간으로 분석하고 피드백을 제공하는 앱',
    },
    implementations: [
      {
        id: 'dtw',
        title: 'MediaPipe · DTW 입모양 분석 및 AI 발음 교정 파이프라인',
        valueTag: 'human',
        content: [
          '<strong>입모양 촬영 및 랜드마크 추출:</strong> OpenCV와 MediaPipe로 실시간 촬영 영상에서 입술·턱·얼굴 특징점 시계열 추출',
          { type: 'image', src: 'assets/images/projects/eorum/eorum_mouth.jpg', label: '구화 학습 및 입모양 카메라 인식 UI' },
          '<strong>DTW 시계열 유사도 측정:</strong> 발화 속도 편차에 강건한 DTW(Dynamic Time Warping) 벡터 거리 계산으로 정밀 유사도 채점 (예: 91.8% 일치율)',
          { type: 'image', src: 'assets/images/projects/eorum/eorum_score.jpg', label: 'DTW 시계열 분석 점수 측정 UI' },
          '<strong>LLM 맞춤형 조음 가이드:</strong> Google STT · G2P 음소 분석 결과와 연계한 Gemini 1.5-Flash 프롬프트로 오답 음소 및 혀·조음 위치 안내',
          { type: 'image', src: 'assets/images/projects/eorum/eorum_feedback.jpg', label: 'AI 피드백 및 발음/혀 위치 가이드' },
          '<strong>비동기 멀티미디어 연동:</strong> Android(Kotlin) 앱과 FastAPI 백엔드 간 대용량 영상·음성 비동기 전송 및 슬라이드 리포트 UI 구현'
        ]
      }
    ],
    troubleshooting: [],
  },

  // ============================================================
  // [SUB 4] 3D Virtual Human - Homer Simpson
  // ============================================================
  {
    id: 'homer-simpson',
    isFeatured: false,
    type: 'sub',
    category: 'opengl',
    title: 'Homer Simpson 3D',
    titleKr: '호머 심슨 3D 캐릭터',
    genre: '3D 그래픽스 수학 모델링',
    engine: 'C++, OpenGL, GLUT',
    period: '2024.04',
    periodShort: '2024.04',
    duration: '약 2주',
    team: '4인 팀 (하반신 파트, 텍스처, 카메라 전담)',
    role: '하반신 기하학 프리미티브 조립 + UV 텍스처 매핑 + 카메라 시스템',
    tags: ['C++', 'OpenGL', 'GLUT', 'UV 매핑', '구면 좌표계'],
    values: ['challenge', 'passion'],
    summary: '상용 3D 모델(FBX 등)을 전혀 사용하지 않고 순수 C++과 OpenGL 수학 프리미티브만을 조립하여 구현한 호머 심슨 3D 캐릭터 프로젝트',
    achievement: '3D 에셋 없이 기하학 수학만으로 완전한 3D 캐릭터 완성',
    media: {
      thumbnail:   'assets/images/projects/homer-simpson/homer_simpson_render.jpg',
      screenshots: [
        'assets/images/projects/homer-simpson/homer_simpson_render.jpg',
        'assets/images/projects/homer-simpson/homer_pants_render.jpg',
      ],
      videoUrl: '',
    },
    links: {
      github:  'https://github.com/Graphics-Project-Homor-Simpson/Graphics-Project/blob/main/new.cpp',
      youtube: '',
      notion:  '',
    },
    overview: {
      story: '3D 에셋 파일 없이 구(Sphere), 원통(Cylinder), 캡슐(Capsule) 등 기하학 프리미티브의 행렬 변환만으로 조립한 3D 캐릭터',
    },
    implementations: [
      {
        id: 'spherical',
        title: '구면 좌표계 기반 3인칭 궤도 카메라',
        valueTag: 'challenge',
        content: [
          '<strong>360° 궤도 회전 및 줌:</strong> 구면 좌표계(r, θ, φ)를 활용해 캐릭터 중심 구 궤도 회전 및 Zoom In/Out 관찰 카메라 구현',
          { type: 'image', src: 'assets/images/projects/homer-simpson/homer_simpson_render.jpg', label: '호머 심슨 3D 모델링 전체 모습' }
        ]
      },
      {
        id: 'primitive',
        title: '기하 프리미티브 계층 변환 & 수동 UV 텍스처 매핑',
        valueTag: 'challenge',
        content: [
          '<strong>기본 도형 계층 조립:</strong> 상용 3D 모델 없이 HalfSphere(허리)·Cylinder(다리)·Quad/Cube/Capsule(신발)의 행렬 변환(이동·회전·스케일)만으로 하반신 구현',
          { type: 'image', src: 'assets/images/projects/homer-simpson/homer_pants_render.jpg', label: '하반신 기하학 프리미티브 조립 & 청바지 UV 텍스처 매핑' },
          '<strong>수동 UV 계산:</strong> stb_image.h로 로드한 청바지 텍스처를 원통·평면 UV 수식으로 매핑해 왜곡 없는 질감 표현'
        ]
      }
    ],
    troubleshooting: [],
  },

  // ============================================================
  // [SUB 5] DICOM Image Segmentation
  // ============================================================
  {
    id: 'dicom',
    isFeatured: false,
    type: 'sub',
    category: 'other',
    title: 'DICOM Segmentation',
    titleKr: 'CT DICOM 영상 분할',
    genre: '의료 영상 처리 / 컴퓨터 비전',
    engine: 'C++, OpenCV',
    period: '2024 (그래픽스 심화 과제)',
    periodShort: '2024',
    duration: '약 2주',
    team: '1인 개발',
    role: '전체 파이프라인 설계 및 구현',
    tags: ['C++', 'OpenCV', 'ximgproc', 'DICOM', 'Otsu', 'Watershed'],
    values: ['challenge', 'passion'],
    summary: '의료 영상 표준 규격인 CT DICOM 파일을 직접 로드하고 컴퓨터 비전 알고리즘을 통해 관심 장기 영역을 정밀 분할(Segmentation)하는 저수준 파이프라인 프로젝트',
    achievement: 'Bilateral Filter → CLAHE → Otsu → Watershed 다단계 파이프라인 완성',
    media: {
      thumbnail:   'assets/images/projects/dicom/dicom_artifact_reduction.png',
      screenshots: [
        'assets/images/projects/dicom/dicom_pipeline.png',
        'assets/images/projects/dicom/dicom_mask_overlay.jpg',
        'assets/images/projects/dicom/dicom_artifact_reduction.png',
      ],
      videoUrl: '',
    },
    links: {
      github:  'https://github.com/gktjddyd/Dicom-Image-Segementation/blob/main/segmetation.cpp',
      youtube: '',
      notion:  '',
    },
    overview: {
      story: 'DICOM CT 데이터를 저수준에서 직접 다루며, 전처리부터 관심 영역 마스킹까지 전체 파이프라인을 C++과 OpenCV만으로 구현',
    },
    implementations: [
      {
        id: 'pipeline',
        title: '의료 CT 영상 전처리 및 다단계 분할 파이프라인',
        valueTag: 'challenge',
        content: [
          '<strong>에지 보존 전처리:</strong> CT DICOM 픽셀 데이터를 로드하고 Bilateral Filter → CLAHE → Median Filter 체인으로 윤곽선을 유지하며 노이즈 억제',
          { type: 'image', src: 'assets/images/projects/dicom/dicom_pipeline.png', label: '영상 전처리 및 분할 알고리즘 플로우차트' },
          '<strong>다단계 영역 분할:</strong> Otsu 이진화, Morphology 연산, Watershed 분할, Blob Filtering을 순차 적용해 관심 장기 영역 정밀 분리',
          { type: 'image', src: 'assets/images/projects/dicom/dicom_mask_overlay.jpg', label: 'Watershed & Artifact Reduction 연산 과정' },
          '<strong>직관적 ROI 시각화:</strong> 검출된 폐 영역을 적색 마스크로 오버레이해 원영상 위에서 즉시 판별 가능하도록 구현',
          { type: 'image', src: 'assets/images/projects/dicom/dicom_artifact_reduction.png', label: '폐 CT 붉은색 관심 영역 마스킹 결과' }
        ]
      }
    ],
    troubleshooting: [],
  },
];

// 카테고리 맵
const CATEGORIES = {
  all:     '전체',
  unity:   'Unity / C#',
  opengl:  'OpenGL / C++',
  other:   'AI · Android · CV',
};

// 핵심 엔지니어링 역량 메타 (SSAFY 잡페어 모든 기업 공통 기준 · 명사형)
const VALUES_META = {
  originality: { label: 'PROBLEM SOLVING', kr: '문제 해결력',      color: '#1B64DA', class: 'problem',   desc: '복잡한 기술·UX 제약 속 본질 파악 및 창의적 구조 해법 설계' },
  challenge:   { label: 'DEEP DIVE',       kr: '기술적 탐구',      color: '#4338CA', class: 'deepdive',  desc: '상용 도구에 안주하지 않는 로우레벨 원리 분석 및 직접 구현 검증' },
  passion:     { label: 'OWNERSHIP',       kr: '완주와 최적화',    color: '#047857', class: 'ownership', desc: '성능 병목 수치 개선 및 장기 프로젝트 끝까지 책임 완수' },
  human:       { label: 'COLLABORATION',   kr: '사용자·협업 중심', color: '#C2410C', class: 'collab',    desc: '사용자 경험 최우선 설계 및 이종 직군 간 원활한 소통 시너지 창출' },
};

// 기술 스킬 데이터
const SKILLS_DATA = [
  {
    group: 'Game Engine & 엔진',
    icon: '🎮',
    iconClass: 'blue',
    skills: [
      { name: 'Unity (URP)',     level: 90, sub: 'VR, Physics, LineRenderer, Shader' },
      { name: 'C# (Unity)',      level: 85, sub: 'Class 설계, Coroutine, Event' },
      { name: 'OpenGL / GLUT',   level: 75, sub: 'VAO/VBO, Shader 파이프라인' },
    ],
  },
  {
    group: 'Graphics & Shader',
    icon: '🖥️',
    iconClass: 'cyan',
    skills: [
      { name: 'HLSL / GLSL',    level: 75, sub: 'Stencil, FBO, Kernel Filter' },
      { name: 'URP Render Pass', level: 70, sub: '다운샘플링, 포스트 프로세싱' },
      { name: 'UV 텍스처 매핑', level: 80, sub: 'Normal Map, Tiling/Offset' },
    ],
  },
  {
    group: 'Language & CS',
    icon: '⚙️',
    iconClass: 'green',
    skills: [
      { name: 'C++',             level: 80, sub: 'STL, 메모리, 알고리즘' },
      { name: 'C#',              level: 88, sub: 'LINQ, async/await, 제네릭' },
      { name: 'Python',          level: 65, sub: 'FastAPI, OpenCV, 데이터 처리' },
    ],
  },
  {
    group: 'AI & Computer Vision',
    icon: '🤖',
    iconClass: 'yellow',
    skills: [
      { name: 'OpenCV (C++)',    level: 72, sub: 'DICOM, Watershed, CLAHE' },
      { name: 'DTW Algorithm',   level: 68, sub: '시계열 매칭, 제스처 인식' },
      { name: 'AI Tool 활용',    level: 85, sub: 'GitHub Copilot, SSAFY' },
    ],
  },
];
