/**
 * projects-enrichment.js
 * 6개 프로젝트 전체 가독성 최적화 데이터 (짧은 단문 · 핵심어 강조 · 공백 규칙 준수)
 */

const PROJECT_PRIORITY_ORDER = [
  'mute-brush',
  'eorum',
  'seek-card',
  'dicom',
  'carrot-mansion',
  'homer-simpson',
];

const PROJECT_ENRICHMENT = {
  'mute-brush': {
    refinedSummary: '치매 노화가 시점에서 붓으로 기억을 복원하는 VR 3D 드로잉 시뮬레이션. 1년 장기 프로젝트 클라이언트 전담 및 졸업 전시 런칭',
    contribution: '3인 팀 클라이언트 개발 100% 전담 (VR 인터랙션 · 렌더 패스 최적화)',
    techTradeoffs: [
      {
        tech: 'Unity URP 채택 (vs Built-in / HDRP)',
        reason: '모바일 VR GPU 환경에서 고비용 HDRP 대신 경량 URP를 선택하고, 커스텀 렌더 패스로 프레임 직접 제어'
      },
      {
        tech: 'Stencil Buffer 마스킹 (vs Render Texture)',
        reason: 'VR 양안 시차 멀미와 이중 렌더링 부하가 발생하는 Render Texture 대신 Stencil 마스킹으로 전환'
      },
      {
        tech: '2중 리스트 좌표 구조 + Segment-Sphere 판정',
        reason: '선 단위 부분 삭제 효율을 확보하고, Bounding Box 사전 검사로 실시간 지우개 연산 최소화'
      }
    ],
    starCases: [
      {
        title: 'Kino Glitch URP 렌더 패스 분석 및 VR 프레임 드랍 해결',
        metrics: {
          before: 'VR HMD 프레임 드랍 및 멀미',
          after: '72 / 90 fps 안정 방어',
          delta: '멀미 제거 · 졸업 전시 3일 무중단 운영'
        },
        problem: [
          '치매 기억 왜곡 연출용 오픈소스 <strong>Kino Glitch</strong> 적용 시 데스크톱과 달리 VR HMD에서 심각한 프레임 저하 발생',
          '시각 연출 품질은 유지하면서 VR 권장 프레임(<strong>72 / 90 fps</strong>)을 안정적으로 방어해야 하는 과제'
        ],
        action: [
          'Kino Glitch의 <strong>URP ScriptableRenderPass</strong> 소스코드를 직접 분석해 고해상도 매 프레임 연산 병목 확인',
          '<strong>downsampleFactor</strong> 기반 렌더 타깃 다운샘플링 및 프레임 스킵 기법 추가, <strong>1024×1024 BC6H</strong> 라이트맵 베이킹 병행'
        ],
        result: [
          '글리치 연출 활성화 상태에서도 <strong>VR HMD 72 / 90 fps 안정 방어</strong> 및 사용자 멀미 현상 해소'
        ]
      },
      {
        title: 'Stencil Buffer VR 포탈 전환 및 입체 붓 질감 쉐이더 구현',
        metrics: {
          before: '포탈 시차 멀미 · 단조로운 Unlit 선',
          after: 'Stencil 포탈 · Lit + Normal 붓터치',
          delta: '이중 렌더링 제거 · 시각 몰입도 향상'
        },
        problem: [
          'Render Texture 기반 포탈에서 VR 양안 시차 불일치로 인한 어지러움 발생',
          '기본 Unlit LineRenderer의 평면적인 선 질감으로 공간 드로잉 몰입감 저하'
        ],
        action: [
          '문 안쪽 Quad에 <strong>Stencil ID</strong>를 부여해 마스킹 영역만 렌더링하고, 비가시 오브젝트 사전 컬링 적용',
          '붓 자국 Texture와 <strong>Normal Map · Double-sided Lit Shader</strong>를 결합하고 UV Tiling 보정 수행'
        ],
        result: [
          '시차 위화감 없는 즉각 텔레포트 포탈 완성 및 동적 조명에 반응하는 입체 붓터치 구현'
        ]
      }
    ],
    kpt: {
      keep: [
        '오픈소스 블랙박스에 의존하지 않고 <strong>URP 렌더 패스 코드</strong>를 직접 뜯어 병목을 해결한 집요함',
        '조작이 복잡했던 지우개 버튼을 <strong>"덧그릴수록 기억이 흐려지는 치매 연출"</strong>로 풀어낸 기획·개발 협업'
      ],
      problem: [
        '초기 프로토타입 단계에서 PC 테스트 위주로 진행해, VR HMD 실기기 프로파일링 시점이 다소 늦어진 점'
      ],
      try: [
        '실시간 시스템 개발 초기부터 타깃 기기 기준 <strong>프레임 예산(Frame Budget)</strong>과 주기적 실기기 측정 도입'
      ]
    }
  },

  'eorum': {
    refinedSummary: '구화를 사용하는 청각장애인(69.9%)을 위한 AI 입모양·음성 동시 분석 학습 앱. Android 프론트엔드·DTW·LLM 피드백 파이프라인 구축',
    contribution: '3인 팀 Android(Kotlin) 앱 전담 · DTW 유사도 분석 · Gemini 교정 프롬프트 설계',
    techTradeoffs: [
      {
        tech: 'MediaPipe + DTW 시계열 매칭 (vs 단순 프레임 1:1 비교)',
        reason: '발화 속도 차이에 취약한 단순 비교 대신, 입술·턱 랜드마크 시계열을 비선형 정렬하는 DTW로 정밀 채점'
      },
      {
        tech: 'Gemini 1.5-Flash + Google STT · G2P 음소 분석',
        reason: '단순 정오답 표시를 넘어 틀린 음소(G2P)를 짚어내고 조음 위치와 교정 방향까지 자연어로 안내'
      },
      {
        tech: 'Android(Kotlin) + FastAPI + Docker Compose 분리 구조',
        reason: '모바일 촬영·학습 UI와 Python 영상 · AI 분석 서버를 분리하고 Docker로 실행 환경 일관성 확보'
      }
    ],
    starCases: [
      {
        title: '발화 속도 편차를 극복한 DTW 입모양 분석 및 AI 교정 파이프라인',
        metrics: {
          before: '단일 요소 평가 · 발화 속도 편차 오차',
          after: '입모양(DTW) + 음성(G2P) + LLM 통합',
          delta: '91.8% 유사도 정량 채점 · 조음 교정 가이드'
        },
        problem: [
          '청각장애인 사용자가 기준 영상과 다른 속도로 말할 때 단순 프레임 비교 방식에서 큰 채점 오차 발생',
          '기존 서비스는 음성 또는 입모양 중 하나만 다루어 실질적인 발음 교정 가이드 제공 한계'
        ],
        action: [
          '<strong>OpenCV · MediaPipe</strong>로 입술과 턱 특징점 시계열을 추출하고 <strong>DTW 벡터 거리 계산</strong>으로 유사도 산출',
          '<strong>Google STT · G2P</strong> 음소 분석 결과를 결합한 <strong>Gemini 1.5-Flash</strong> 프롬프트 설계 및 비동기 API 연동'
        ],
        result: [
          '발화 속도 변화에도 일관된 정량 채점(예: <strong>91.8% 일치율</strong>) 및 조음 위치 피드백 구현, 캡스톤디자인 경진대회 동상 입상'
        ]
      }
    ],
    kpt: {
      keep: [
        '청각장애인의 <strong>69.9%가 구화를 사용</strong>한다는 실제 현장의 문제에서 출발해 기획부터 수상까지 완주한 경험',
        '<strong>DTW 알고리즘 · Gemini 프롬프트 · Android UX</strong>를 하나의 매끄러운 학습 흐름으로 통합한 점'
      ],
      problem: [
        '대용량 영상·음성 파일 전송 시 네트워크 상태에 따라 분석 대기 시간 편차가 발생한 점'
      ],
      try: [
        '모바일 단말에서 <strong>온디바이스 경량 랜드마크 추출</strong> 후 좌표 데이터만 전송해 응답 지연 최소화 검토'
      ]
    }
  },

  'seek-card': {
    refinedSummary: '상용 엔진 없이 순수 C++·OpenGL·GLSL로 구현한 3D 방 탈출 퍼즐. 1인칭 카메라와 FBO 커널 후처리 파이프라인 직접 구축',
    contribution: '1인 개발 100% (OBJ 로더 · GLSL 쉐이더 3종 · FPS 카메라 · FBO 후처리)',
    techTradeoffs: [
      {
        tech: '순수 C++ · OpenGL · GLSL 직접 구현 (vs 상용 게임 엔진)',
        reason: '엔진 추상화 없이 VAO/VBO 버퍼 제어, Phong 조명, Normal Map, 뷰·투영 행렬 원리를 코드로 검증'
      },
      {
        tech: 'FBO 오프스크린 렌더링 + 3×3 커널 쉐이더',
        reason: 'CPU 픽셀 연산 대신 GPU 프래그먼트 쉐이더 병렬 처리로 샤프닝·블러·엣지 필터 실시간 전환'
      }
    ],
    starCases: [
      {
        title: '오일러 각 1인칭 카메라 반전 방지 및 FBO 후처리 파이프라인 구축',
        metrics: {
          before: '기본 렌더링 · 카메라 상하 반전 위험',
          after: 'Pitch ±55° 제어 · FBO 3×3 커널 필터',
          delta: '실시간 다중 필터 · GLSL 쉐이더 3종 완성'
        },
        problem: [
          '순수 OpenGL 환경에서 마우스 상하 회전 각도가 임계치를 넘을 때 화면이 뒤집히는 현상 발생',
          '기본 포워드 렌더링만으로는 화면 전체에 샤프닝·엣지 검출 등 시각 효과 적용 불가'
        ],
        action: [
          '삼각함수 라디안 연산으로 <strong>CameraFront</strong> 벡터를 갱신하고 <strong>Pitch 각도를 -55° ~ 55°로 제한</strong>',
          '씬 전체를 <strong>FBO 텍스처</strong>에 오프스크린 렌더링한 뒤 스크린 Quad에서 <strong>3×3 커널 행렬</strong> 연산 수행'
        ],
        result: [
          '화면 반전 없는 안정적인 1인칭 탐색과 실시간 화면 필터 전환 파이프라인 완성'
        ]
      }
    ],
    kpt: {
      keep: [
        '외적 · 행렬 변환 · Phong 조명 · FBO 렌더 타깃을 바닥부터 직접 짜며 <strong>렌더링 파이프라인 원리</strong>를 체득한 점'
      ],
      problem: [
        '오일러 각 회전의 구조적 한계인 짐벌락 가능성을 각도 클램핑 방식으로만 제한한 점'
      ],
      try: [
        '이후 진행한 VR 프로젝트(<em>The Mute Brush_</em>)에서 <strong>Quaternion 회전 연산</strong>을 도입해 한계 보완 완료'
      ]
    }
  },

  'dicom': {
    refinedSummary: '의료용 CT DICOM 원시 데이터를 C++·OpenCV로 전처리하고 다단계 분할 알고리즘으로 관심 장기를 추출·시각화한 파이프라인',
    contribution: '1인 개발 100% (DICOM 로드 · 노이즈 전처리 체인 · Watershed 분할 · ROI 시각화)',
    techTradeoffs: [
      {
        tech: 'Bilateral + CLAHE + Median 전처리 조합 (vs 단일 가우시안 블러)',
        reason: '장기 경계선이 흐려지는 가우시안 블러 단점을 피하고, 윤곽선 보존과 노이즈 제거·대비 향상을 동시에 확보'
      },
      {
        tech: 'Otsu + Morphology + Watershed 다단계 분할',
        reason: '단일 임계값으로 분리되지 않는 인접 조직 경계를 거리 변환과 Watershed 알고리즘으로 정밀 분리'
      }
    ],
    starCases: [
      {
        title: '노이즈가 심한 의료 CT 영상의 관심 장기 정밀 분할',
        metrics: {
          before: '단순 이진화 시 노이즈 · 인접 조직 혼입',
          after: '7단계 전처리 · Watershed 정밀 분할',
          delta: '장기 윤곽 보존 · 적색 오버레이 시각화'
        },
        problem: [
          'CT DICOM 원시 데이터의 낮은 대비와 노이즈로 인해 단순 이진화 적용 시 폐 영역과 주변 조직이 섞이는 문제'
        ],
        action: [
          '<strong>Bilateral Filter → CLAHE → Median Filter</strong> 순서로 윤곽선을 유지하며 노이즈 억제',
          '<strong>Otsu 이진화 · Morphology · Watershed · Blob Filtering</strong>을 순차 적용해 관심 영역만 적색 마스킹'
        ],
        result: [
          '아티팩트를 억제한 깔끔한 관심 장기 추출 및 직관적인 CT 오버레이 시각화 달성'
        ]
      }
    ],
    kpt: {
      keep: [
        '의료 영상에서 가장 중요한 <strong>경계선 보존</strong>을 기준으로 각 필터의 순서와 조합 근거를 설계한 점'
      ],
      problem: [
        '고해상도 CT 슬라이스를 대량 처리할 때 CPU 단일 스레드 순차 연산의 속도 한계를 확인한 점'
      ],
      try: [
        '학습한 <strong>CUDA 병렬 컴퓨팅</strong>을 적용해 픽셀 단위 필터링 연산의 GPU 가속화 구조로 발전 예정'
      ]
    }
  },

  'carrot-mansion': {
    refinedSummary: '어두운 저택 복도를 반복 통과하며 순차적 이상 현상을 극복하고 탈출하는 1인칭 공포 게임. 무한 복도 루프와 상태 머신 구현',
    contribution: '1인 개발 100% (기획 · 무한 복도 텔레포트 · 루프 상태 머신 · 공포 연출)',
    techTradeoffs: [
      {
        tech: '컴포넌트 제어 텔레포트 + 상태 머신 (vs 맵 동적 무한 생성)',
        reason: '메모리 증가와 오브젝트 생성 비용 없이 단일 복도 재활용만으로 끝없는 공간 착시와 순차 이벤트 구현'
      }
    ],
    starCases: [
      {
        title: 'CharacterController 텔레포트 좌표 충돌 해결 및 트리거 보강',
        metrics: {
          before: '텔레포트 위치 복원 버그 · 감지 누락 위험',
          after: '컴포넌트 제어 순간이동 · 다중 감지 설계',
          delta: '이질감 없는 무한 복도 루프 완성'
        },
        problem: [
          '복도 끝에서 플레이어 좌표를 시작점으로 이동시킬 때 <strong>CharacterController</strong> 물리 충돌로 위치가 되돌아가는 버그 발생',
          '빠른 이동 시 단일 Raycast 트리거가 간헐적으로 무시될 수 있는 구조적 취약점 확인'
        ],
        action: [
          '순간이동 직전 컴포넌트를 일시 비활성화 후 좌표를 갱신하고, 조명·효과음을 동기화해 이동 이질감 제거',
          '<strong>currentIndex</strong> 상태값에 맞춰 회차별 이벤트를 분기하고, 다중 Raycast · BoxCollider 보강 구조 도출'
        ],
        result: [
          '물리 충돌 없는 매끄러운 무한 복도 착시 연출 및 회차별 공포 이벤트 안정 동작 완성'
        ]
      }
    ],
    kpt: {
      keep: [
        '기획부터 레벨 연출·디버깅까지 1인 개발로 완주하며 엔진 물리 컴포넌트의 내부 동작 순서를 정확히 파악한 점'
      ],
      problem: [
        '단일 Raycast 의존 판정의 프레임 누락 가능성을 개발 후반부 테스트에서 발견한 점'
      ],
      try: [
        '이동체 충돌 판정 시 초기 설계부터 <strong>BoxCollider 볼륨 트리거</strong>와 <strong>FixedUpdate</strong> 물리 주기 기준 적용'
      ]
    }
  },

  'homer-simpson': {
    refinedSummary: '외부 3D 모델 에셋 없이 순수 C++·OpenGL 기하 도형의 계층 행렬 변환과 수동 UV 매핑만으로 완성한 3D 캐릭터',
    contribution: '4인 팀 내 하반신 기하 모델링 · 수동 UV 텍스처 매핑 · 구면 좌표계 카메라 전담',
    techTradeoffs: [
      {
        tech: '계층 행렬 변환(Matrix Stack) + 구면 좌표계 궤도 카메라',
        reason: '부모-자식 상대 좌표 구조로 관절 정렬을 유지하고, 구면 좌표계(r, θ, φ)로 360° 회전 및 줌 관찰 지원'
      }
    ],
    starCases: [
      {
        title: '외부 에셋 없는 기하 프리미티브 조립 및 곡면 UV 수동 매핑',
        metrics: {
          before: '외부 3D 모델(FBX/OBJ) 사용 금지 제약',
          after: '기본 도형 6종 계층 조립 · 수동 UV 매핑',
          delta: '에셋 0개로 3D 캐릭터 · 궤도 카메라 완성'
        },
        problem: [
          '상용 3D 모델 파일 없이 순수 수학 도형 조합만으로 자연스러운 캐릭터 하반신과 청바지 질감을 구현해야 하는 제약'
        ],
        action: [
          '허리(HalfSphere)·다리(Cylinder)·신발(Quad, Cube, Capsule)에 로컬 변환 행렬을 계층 적용해 조립',
          '<strong>stb_image.h</strong>로 텍스처를 로드하고 원통·평면 <strong>UV 좌표를 수식 계산</strong>해 왜곡 없이 매핑'
        ],
        result: [
          '외부 에셋 없이 완성도 높은 3D 캐릭터 렌더링 및 마우스 연동 360° 궤도 카메라 구현 완료'
        ]
      }
    ],
    kpt: {
      keep: [
        '3D 그래픽스 툴이 자동 처리하던 <strong>계층 행렬 변환과 UV 좌표 매핑</strong>을 수식으로 직접 구현해 원리 확립'
      ],
      problem: [
        '팀원 간 상반신·하반신 병합 단계에서 원점 기준과 스케일 사전 합의 부족으로 접합부 재조정 시간 소요'
      ],
      try: [
        '팀 프로젝트 착수 시 <strong>공통 좌표 규약과 모듈 인터페이스 명세</strong>를 가장 먼저 정의하고 문서화'
      ]
    }
  }
};
