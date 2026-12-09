export type ProjectFeature = {
  title: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  image?: string;
};

export type ProjectMetric = {
  label: string;
  value: string;
  description?: string;
};

export type PipelineStep = {
  step: string;
  title: string;
  desc: string;
};

export type RepositoryInfo = {
  name: string;
  role: string;
  disclosure: string;
  url?: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  period: string;
  type: string;
  role: string;
  contribution?: string;
  contributionBadge?: string;
  stack: string[];
  highlights: string[];
  outcomes: string[];
  evidence: string[];
  confidence: "git" | "code-and-notion" | "limited";
  background: string;
  problem: string;
  actions: string[];
  result: string;
  features?: ProjectFeature[];
  metrics?: ProjectMetric[];
  pipelineSteps?: PipelineStep[];
  repositories?: RepositoryInfo[];
  screenshots?: ProjectScreenshot[];
  learning: string;
  publicDisclosure: string;
};

export type Experience = {
  company: string;
  domain: string;
  role: string;
  period: string;
  points: string[];
};

export const profile = {
  name: "이원정",
  title: "AI-Native Android Developer",
  currentCompany: "(주)유니온바이오메트릭스 재직 중",
  email: "won9964@gmail.com",
  metaDescription:
    "온디바이스 AI 모델 개발·NPU 배포와 Android 애플리케이션 아키텍처 기반 개발 포트폴리오",
  ogDescription:
    "온디바이스 AI 모델을 직접 개발·양자화해 임베디드 NPU에 배포하고 Android 추론 SDK와 클라이언트 아키텍처를 구축하는 엔지니어링 포트폴리오",
  summary:
    "출입통제 단말기용 안티스푸핑 모델 학습·INT8 양자화·NPU 배포부터\nAndroid 추론 SDK와 앱 아키텍처까지 구현하는 개발자",
  workflowTitle: "How I Work",
  aiWorkflow: [
    {
      step: "Second-Brain Wiki",
      description: "에이전트와 공유하고 관리하는 장기기억"
    },
    {
      step: "AI with Voice",
      description: "생각의 속도로 주고 받는 실시간 대화"
    },
    {
      step: "AI start, Human finish",
      description: "AI가 시작하고, 사람이 완성한다"
    }
  ],
  contacts: [
    { label: "GitHub", href: "https://github.com/E1jeong" },
    { label: "Blog", href: "https://still-coding.tistory.com/" }
  ]
};

export const coreStrengths = [
  "온디바이스 AI 모델 개발 (데이터셋 설계, 고정 split 누수 검사, INT8 양자화, NPU 실기기 배포)",
  "NPU 양자화·배포와 Android 추론 SDK (ArcFace 31/31 NPU 위임, :vision AAR 모듈화)",
  "하드웨어·시스템 연동 및 아키텍처 전환 (AIDL IPC, NFC, EAP-TLS, Kotlin·Compose·KMP)"
];

export const skillGroups = [
  {
    title: "On-Device AI & Edge ML",
    items: [
      "PyTorch",
      "Keras / TensorFlow",
      "TFLite",
      "INT8 PTQ Quantization",
      "NNAPI",
      "NXP i.MX 8M Plus NPU",
      "MediaPipe Tasks Vision"
    ]
  },
  {
    title: "Android Application",
    items: [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Android SDK",
      "WorkManager",
      "CameraX"
    ]
  },
  {
    title: "Architecture",
    items: [
      "Clean Architecture",
      "Multi-module",
      "Orbit MVI",
      "Hilt",
      "Koin",
      "Ktor",
      "Room",
      "Repository Pattern"
    ]
  },
  {
    title: "Hardware & Protocol",
    items: [
      "NFC (NTAG I2C)",
      "AIDL IPC",
      "C/C++ JNI",
      "단말 프로토콜",
      "EAP-TLS Wi-Fi"
    ]
  },
  {
    title: "Backend & Cloud",
    items: [
      "Next.js App Router API",
      "Google Play Billing",
      "Firebase FCM / Crashlytics",
      "MySQL",
      "GitHub Actions CI/CD"
    ]
  }
];

const projectOrder = [
  "anti-spoofing-ai",
  "vision-sdk",
  "ubio-n-face-pro",
  "fisherlotto",
  "plocare",
  "renew-smartset",
  "smartset"
];

const projectRank = (id: string) => {
  const index = projectOrder.indexOf(id);
  return index === -1 ? projectOrder.length : index;
};

export const projects: Project[] = ([
  {
    id: "ubio-n-face-pro",
    name: "UBio-N Face Pro",
    summary:
      "일본 고객사 출입통제 플랫폼 요구사항을 Android 단말 앱에 통합한 프로덕션 앱 프로젝트",
    period: "2025.07 - 현재",
    type: "Android Device",
    role: "Android 단말 앱 인증 확장, AIDL IPC 연동, DB 보안, 안정성 개선 전담",
    contribution: "2인 개발 중 카메라/얼굴 알고리즘 외 전 기능 전담 (~50%)",
    contributionBadge: "~50% · 2인 개발",
    stack: [
      "Java",
      "AIDL",
      "SQLCipher",
      "EAP-TLS",
      "NFC",
      "C/C++ JNI",
      "Room",
      "QR",
      "MediaPipe Tasks Vision"
    ],
    highlights: [
      "AIDL IPC 기반 프로세스 간 통신 설계 및 QR/NFC/EAP-TLS 멀티 인증 시나리오 확장",
      "단말 관리 플랫폼의 범위 초과 정수 응답에 BigDecimal 커스텀 어댑터를 적용해 RQA 이슈의 수동 재현이 중단되도록 개선",
      "FeliCa 카드 인증 연동 및 카드 데이터의 로컬 DB·메모리 조회 경로 개선"
    ],
    outcomes: [
      "사내 수용평가(RQA) 이슈 대응 및 고객사 검수 이슈 전건 해결 (2인 공동 담당)",
      "6차 릴리즈 고객사 검수 통과\nVision SDK/AAR를 제품 앱 기능 브랜치에 연동해 실기기 기본 동작 확인"
    ],
    evidence: [
      "사내 RQA 이슈 트래커 종결 기록",
      "일본 고객사 6차 릴리즈 수용평가 검수 통과 자료",
      "로컬 Gradle 멀티 모듈 소스 코드 구조"
    ],
    confidence: "code-and-notion",
    background:
      "일본 고객사의 요구에 맞춰 출입통제 얼굴인식 단말의 외부 플랫폼 연동을 확장하고, QR/NFC/EAP-TLS 등 엔터프라이즈 인증 수단을 기존 단말 소프트웨어에 통합한 프로덕션 개발 및 안정화 프로젝트",
    problem:
      "외부 플랫폼 연동, 복수 인증 수단, 엔터프라이즈 Wi-Fi(EAP-TLS), 로컬 DB 보안, 대용량 오프라인 카드 매칭 요구를 기존 단말 제품 구조 안에 통합해야 하는 과제 존재",
    actions: [
      "외부 앱과의 AIDL IPC 연동 흐름 정비 및 BindService 구조 설계",
      "WPA2-Enterprise(EAP-TLS) 인증서 가져오기·구성 및 예외 처리 구현",
      "BigDecimal 기반 SafeIntegerAdapter 주입으로 범위 초과 정수 응답의 JSON 파싱 예외 처리",
      "MediaPipe Tasks Vision 랜드마크 분석 기반 제스처 오인식 완화용 2차 필터링 설계",
      "FeliCa 카드 인식·인증 연동과 카드 데이터의 로컬 DB·메모리 조회 처리 구현"
    ],
    result:
      "고객사 요구 기능을 기존 제품 구조에 통합하고, 2인 공동 담당으로 사내 RQA 이슈 대응, 고객사 검수 이슈 전건 해결 및 6차 릴리즈 검수 통과\nVision SDK/AAR는 제품 앱 기능 브랜치에 연동해 실기기 기본 동작을 확인했으며 세부 검증 진행 중",
    metrics: [
      {
        label: "고객사 수용평가 이슈",
        value: "전건 해결",
        description: "2인 공동 담당"
      },
      {
        label: "릴리즈 차수",
        value: "6차 완료",
        description: "현재 7차 기능 개발 진행 중"
      }
    ],
    features: [
      {
        title: "Vision SDK 기반 안티스푸핑 제품 연동",
        description:
          "기존 단말 앱의 인증 흐름에 자체 안티스푸핑 추론 SDK/AAR 연결",
        challenge:
          "프레임별 모델 출력과 제품 인증 판정을 구분하고 IR 조명 안정화 이후의 입력으로 판정해야 하는 과제 존재",
        solution:
          "내부 Maven(0.2.1@aar)으로 배포한 Vision SDK(VisionEngine·inferSession)를 제품 앱 기능 브랜치에 연동해 IR 안정화 후 3프레임 평균 판정을 호스트 흐름에 적용",
        outcome:
          "제품 앱 기능 브랜치에서 0.2.1@aar 컴파일·프로바이더 테스트·APK 자산 확인 후 실기기 기본 동작 확인(2026-11-24)\n세부 체크리스트와 main 병합은 진행 중"
      },
      {
        title: "AIDL IPC 기반 외부 앱 연동 설계·구현",
        description:
          "Android 단말 앱과 외부 앱 사이의 프로세스 간 통신 인터페이스 구현",
        challenge:
          "외부 앱의 제어 요청과 단말의 이벤트 통지를 양방향으로 연결할 필요가 있었음",
        solution:
          "외부 앱과의 최초 AIDL 연동을 담당하고 BindService 구조를 설계·구현",
        outcome:
          "제품 앱에 통합하기 전에 외부 앱 역할을 하는 데모 앱을 만들어 양방향 통신을 확인"
      },
      {
        title: "WPA2-Enterprise (EAP-TLS) 사설 RADIUS 환경 인증서 구성",
        description:
          "기업용 출입문 Wi-Fi 환경에서 EAP-TLS 인증서 가져오기와 연결 설정을 처리하는 네트워크 구성 작업",
        challenge:
          "사설 RADIUS 서버가 구축된 특수 고객망 환경에서 CA 인증서가 설치되지 않았음에도 Wi-Fi 접속이 비정상적으로 성공하거나, CA 인증서만 단독 임포트 시 기존 클라이언트 키쌍(Keypair)과의 불일치로 인한 시스템 에러 발생",
        solution:
          "인증서 가져오기 단계에서 CA와 클라이언트 키 구성 조건을 확인하고, Android KeyStore 및 WifiEnterpriseConfig 연동 과정의 예외 처리 보강",
        outcome:
          "사설 RADIUS 환경에서 필요한 EAP-TLS 인증서 가져오기와 연결 설정 흐름 구현"
      },
      {
        title: "단말 관리 플랫폼 Config JSON 파싱 예외 복구 및 런타임 안정성 개선",
        description:
          "원격 클라우드 서버로부터 단말 설정값(Configs)을 동기화할 때, 비표준 형식 또는 이상 데이터 유입에 대해 단말 구동 프로세스가 비정상 종료(Crash)되지 않도록 방어하는 유효성 검증 계층 설계",
        challenge:
          "서버가 보낸 특정 설정 필드가 표준 32비트 int 범위를 넘을 경우 JSON 파싱 중 예외가 발생해 단말 앱이 종료되는 문제 발생",
        solution:
          "파서 단에 정수형 초과 데이터 유입을 유연하게 소화하도록 BigDecimal을 활용한 커스텀 SafeIntegerAdapter를 작성해 파서에 주입하고, 설정값 파싱 완료 전후 비교 및 URL 값 유효성 정규식 검증 레이어 도입",
        outcome:
          "변경 후 수동 테스트에서 해당 이슈가 재현되지 않았고 동일 후속 이슈가 접수되지 않음\n전체 크래시율과 전후 발생 건수는 미측정"
      },
      {
        title: "MediaPipe Tasks Vision 기반 랜드마크 분석 제스처(Gesture) 오인식 개선 알고리즘",
        description:
          "비접촉 근태 등록 및 기기 제어를 위해 단말 전면 카메라 입력에서 사용자 손동작(Gesture)을 실시간으로 감지하고 분류하는 온디바이스 AI 비전 알고리즘 보강",
        challenge:
          "MediaPipe 모델의 단순 분류 결과만으로는 V자 포즈(Victory)와 검지 지목(PointUp) 손동작 간의 미세한 각도 차이를 오인식하여 잘못된 근태 명령이 실행되는 감지 신뢰도 문제 발생",
        solution:
          "기본 분류 모델 결과에 더해, 실시간 검출된 손가락 관절 랜드마크(Landmarks) 좌표 상에서 각 손가락 끝(Tip)과 두 번째 관절 마디(Pip)의 높이 차이 및 굴곡도를 픽셀 변위 분석으로 수학적 2차 필터링 검증 단계 설계",
        outcome:
          "Victory와 PointUp을 구분하는 랜드마크 기반 2차 판정 단계를 추가해 제스처 오인식 가능성 완화"
      },
      {
        title: "카드 인증 연동 및 로컬 데이터 관리",
        description:
          "FeliCa 카드 인식·인증 연동과 로컬 DB·메모리 기반 카드 데이터 처리를 함께 담당",
        challenge:
          "카드 리더의 인식 결과를 단말 인증 흐름에 연결하는 작업과, 인증에 사용하는 로컬 카드 데이터를 저장·갱신·조회하는 작업을 함께 구현해야 하는 과제 존재",
        solution:
          "기존 카드 통신 구조 위에서 펌웨어 개발자와 TLV 메시지 형식 및 카드 통신 모드 교환 방식을 공동 설계하고, FeliCa 인증 연동과 로컬 DB·메모리 조회를 구현",
        outcome:
          "카드 입력·인증 연동과 로컬 데이터 저장·조회 기능을 구현하여 고객사 요구 카드 기능을 단말 앱에 통합"
      },
      {
        title: "제품 사양서 검색 RAG 도구",
        description:
          "일본어·한국어 판과 여러 개정판으로 흩어진 제품 사양서·Q&A·이슈 문서를 개발 중 바로 찾기 위한 사내 검색 도구",
        challenge:
          "같은 사양이 언어별·개정판별 문서에 중복되어 키워드 검색만으로는 최신 근거를 찾기 어려운 과제 존재",
        solution:
          "문서 442건(33,365청크)에 dense·keyword 하이브리드 검색, 개정판 중복 제거, 한→일 질의 용어집, 로컬 재순위화 모델을 결합한 RAG MCP 서버 구축 및 팀원과 공유",
        outcome:
          "160문항 자체 평가셋으로 검색·재순위화를 튜닝해 개발용 100문항의 hit@1을 53%에서 70%로 개선\n별도 테스트 47문항에서 첫 검색 결과가 정답인 문항은 20건에서 28건으로 증가 (2026-12)"
      }
    ],
    learning:
      "하드웨어, 외부 솔루션, 원격 관리 플랫폼이 결합된 단말에서는 입력값과 통신 예외를 경계에서 처리하고 모듈 책임을 분리하는 것이 운영 안정성의 핵심임을 확인",
    publicDisclosure:
      "전체 소스는 비공개이며, 공개가 승인된 기능 단위 코드 발췌와 아키텍처 다이어그램으로 설명합니다"
  },
  {
    id: "fisherlotto",
    name: "Fisher Lotto",
    summary:
      "로또 당첨 확인·예상 번호·통계·로그인·구독을 Android 앱과 전용 Next.js 서버로 연결한 개인 프로젝트",
    period: "2024.12 - 현재",
    type: "Android Mobile",
    role: "Full-Stack 개인 프로젝트 (Android 클라이언트 + Next.js 백엔드 + 배포 파이프라인 전담)",
    contribution: "100% 단독 기획·설계·개발",
    contributionBadge: "사이드 프로젝트",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Orbit MVI",
      "Next.js",
      "GitHub Actions",
      "Clean Architecture",
      "Multi-module",
      "Hilt",
      "CameraX",
      "ML Kit",
      "Google Play Billing",
      "MySQL",
      "FCM"
    ],
    highlights: [
      "순수 Kotlin domain 모듈 기반 Multi-module Clean Architecture 및 Orbit MVI 적용",
      "CameraX/ML Kit QR 스캔, Google Play Billing 구독 결제, FCM 푸시 파이프라인 구축",
      "Next.js BFF 영수증 검증에 계정 귀속 계약 추가, 당첨 번호 수집에 중복 방지·재시도 구현",
      "KFTC 오픈뱅킹 OAuth 2.0 연동 구현 (프로덕션 미적용)"
    ],
    outcomes: [
      "공개 GitHub 코드로 확인 가능한 모바일 클라이언트와 전용 백엔드의 End-to-End 아키텍처 확보",
      "Google Play Closed Testing(v0.0.7)에서 결제·구독 만료·FCM 흐름 실기기 검증\n결제 영수증 계정 귀속을 보완한 v0.0.8, 판매자 표기와 약관 URL을 추가한 v0.0.9, QR 파서를 수정한 v0.0.10까지 프로덕션 배포 (최신 배포 2026-11-25)"
    ],
    evidence: [
      "FisherLotto Android GitHub: https://github.com/E1jeong/FisherLotto",
      "lotto-sub-backend GitHub: https://github.com/E1jeong/lotto-sub-backend",
      "GitHub Actions 배포 파이프라인 및 Gabia/PM2 운영 기록"
    ],
    confidence: "git",
    background:
      "실무에서 즉시 도입하기 어려운 최신 Android 스택(Compose, Multi-module, MVI, Play Billing)과 클라우드 백엔드를 End-to-End로 직접 설계하고 실전 운영 역량을 검증하기 위해 기획한 1인 사이드 프로젝트",
    problem:
      "모바일 앱 내부의 복잡한 비즈니스 로직과 결제 영수증 검증, 푸시 알림 발송, OAuth 연동 같은 서버의 보안 책임을 명확히 분리해야 하는 과제 존재",
    actions: [
      "app/presentation/domain/data 4모듈 설계 및 순수 Kotlin domain 모듈 분리",
      "Orbit MVI 상태 관리와 Hilt DI를 결합한 단방향 데이터 흐름 구축",
      "CameraX ImageAnalysis와 ML Kit를 활용한 QR 당첨 대조 구현",
      "Next.js BFF 서버 구축 및 Google Cloud Pub/Sub Webhook 기반 영수증 검증 연동",
      "신규 구매의 obfuscatedAccountId와 서버 검증을 연결해 영수증 계정 귀속 구현",
      "당첨 번호 수집의 동일 회차 중복·충돌 방지 및 10분 간격 재시도 구현",
      "GitHub Actions를 통한 빌드/배포 자동화 및 Gabia PM2 운영 파이프라인 구축"
    ],
    result:
      "Android 앱·서버·인증·결제·푸시·CI/CD를 직접 설계하고 Google Play Closed Testing(v0.0.7)에서 결제·구독 만료·FCM 흐름을 실기기로 검증\n결제 영수증 계정 귀속을 보완한 v0.0.8을 출시(2026-10)하고, v0.0.9에서 판매자 표기와 약관 URL을 추가\nQR 파서를 수정한 v0.0.10을 프로덕션에 배포(2026-11-25)\n당첨 번호 자동 수집은 2026-09-19부터 4주 연속 성공",
    metrics: [
      {
        label: "모듈 아키텍처",
        value: "4-Module",
        description: "app / presentation / domain / data"
      },
      {
        label: "CI/CD 자동화",
        value: "Automated",
        description: "GitHub Actions + Gabia/PM2"
      },
      {
        label: "공개 코드베이스",
        value: "100% Public",
        description: "GitHub 공개 저장소 2개 (App + Backend)"
      }
    ],
    features: [
      {
        title: "앱·서버를 연결한 구독 결제 및 영수증 검증",
        description:
          "클라이언트에 민감 키를 노출하지 않고 BFF 서버를 통해 결제 영수증 위변조를 방지하는 결제 파이프라인",
        challenge:
          "클라이언트 단에서 직접 결제 결과를 신뢰할 경우 결제 우회(Tampering) 및 영수증 조작 등 보안 취약점 발생 위험 존재",
        solution:
          "Next.js BFF에서 Pub/Sub Webhook과 Play Developer API로 구매 토큰·구독 상태를 검증\n신규 구매에는 이메일의 SHA-256 기반 obfuscatedAccountId를 기록하고, 서버에서 제공자 식별자를 대조한 뒤 영수증을 계정에 귀속",
        outcome:
          "기존 결제·취소·만료·FCM 흐름은 실기기 검증 완료\n2026-09-19 앱·서버 연동에서 계정 귀속 신규 구매 승인과 다른 이메일의 토큰 재사용 거부(HTTP 400) 확인\n2026-12-08 테스트 구독에서 Google Play 실시간 개발자 알림(RTDN)에 따른 유예·보류·복구 시 구독 등급과 FCM 알림 변화를 실기기로 확인"
      },
      {
        title: "순수 Kotlin domain 모듈 기반 Multi-module Clean Architecture & Orbit MVI",
        description:
          "안드로이드 프레임워크 의존성이 없는 순수 Kotlin domain 모듈과 MVI 단방향 데이터 흐름 설계",
        challenge:
          "QR 스캔, 구독 결제, 오픈뱅킹, 번호 추첨 등 복잡한 비즈니스 로직이 단일 화면에 뒤엉켜 상태 충돌 및 테스트 격리가 어려운 문제 존재",
        solution:
          "domain 모듈을 순수 Kotlin으로 격리하여 UseCase 인터페이스를 배치하고, Orbit MVI를 적용해 State(상태), SideEffect(1회성 이벤트), Intent(사용자 동작)를 단방향으로 통제",
        outcome:
          "비즈니스 로직과 UI 컴포넌트의 결합도를 낮추고 모듈 단위 독립적 유지보수성 확보"
      },
      {
        title: "당첨 번호 수집의 중복 방지 및 재시도",
        description:
          "서버에 저장된 당첨 번호를 Android 앱이 조회하는 구조에서 회차별 수집 경로 보강",
        challenge:
          "같은 회차의 중복 실행이나 당첨 번호 미공개 시점의 요청에 대응해야 하는 과제 존재",
        solution:
          "인증된 직접 수집 경로에 동일 회차 멱등성·충돌 방지와 10분 간격 재시도를 구현",
        outcome:
          "2026-09-18 운영 기록에서 수동 중복 요청의 무변경 처리와 미공개 회차 재시도 확인\n2026-09-19부터 4주 연속 예약 수집 성공(1242–1245회), 이 중 2회는 당첨 번호 발표 전이라 자동 재시도 후 수집\n앱 화면 표시는 1242회를 실기기로 확인"
      },
      {
        title: "CameraX + ML Kit 기반 QR 코드 분석 및 당첨 자동 대조",
        description:
          "로또 용지의 QR 코드를 실시간 캡처하여 당첨 번호와 복수 회차 데이터를 자동 파싱하는 카메라 기능",
        challenge:
          "복권 QR과 상품 바코드를 구분하고, 복권 형식이 아닌 QR 입력에는 명확한 오류 피드백을 제공해야 하는 과제 존재",
        solution:
          "CameraX ImageAnalysis와 Google ML Kit를 결합하고 QR 형식만 복권 URL 파싱 대상으로 전달하도록 입력 필터링 적용",
        outcome:
          "복권 QR 당첨 대조와 결과 표시 흐름을 구현하고 상품 바코드의 잘못된 파싱 진입 차단"
      }
    ],
    learning:
      "모바일 서비스 개발에서는 클라이언트 기능 구현만큼이나 민감 키를 분리하고 서버와의 경계를 견고히 설계하는 것이 보안과 안정성의 핵심임을 체득",
    screenshots: [
      {
        src: "/projects/fisherlotto/00-login.webp",
        alt: "어부로또 로그인 화면: 앱 로고와 낚시 일러스트, 이메일 입력칸은 가림 처리",
        caption: "로그인 · 앱 첫 화면",
        width: 540,
        height: 1048
      },
      {
        src: "/projects/fisherlotto/01-home.webp",
        alt: "어부로또 홈 화면: 1251회차 당첨번호 카드와 복권 뉴스 목록",
        caption: "홈 · 회차별 당첨번호와 복권 뉴스",
        width: 540,
        height: 1048
      },
      {
        src: "/projects/fisherlotto/02-qr.webp",
        alt: "어부로또 QR 당첨 확인 결과: 1251회차 당첨번호와 용지의 5게임 대조 결과",
        caption: "당첨 확인 · 용지 QR 스캔 후 게임별 대조",
        width: 540,
        height: 1048
      },
      {
        src: "/projects/fisherlotto/03-expect.webp",
        alt: "어부로또 예상 번호 화면: 이번 주 발급된 예상 번호 목록",
        caption: "예상 번호 · 주간 번호 발급",
        width: 540,
        height: 1048
      },
      {
        src: "/projects/fisherlotto/04-stats.webp",
        alt: "어부로또 통계 화면: 최근 5회차 발급 번호 통계와 동행복권 회차별 통계",
        caption: "통계 · 발급 번호와 회차별 당첨 통계",
        width: 540,
        height: 1048
      },
      {
        src: "/projects/fisherlotto/05-mypage.webp",
        alt: "어부로또 내 정보 화면: 월간 구독 결제 카드와 구독 알림 설정, 이메일·연락처는 가림 처리",
        caption: "내 정보 · 월간 구독 결제와 알림 설정",
        width: 540,
        height: 1048
      }
    ],
    publicDisclosure: "GitHub 공개 저장소를 통해 전체 소스 코드와 API 설계 확인 가능"
  },
  {
    id: "plocare",
    name: "PloCare",
    summary:
      "소비자·파트너 4탭을 공유하는 Kotlin/Compose Multiplatform 정수기 필터 케어 앱\nAndroid 앱과 ESP32-C3 펌웨어를 연결해 BLE 센서 설정 구현",
    period: "2026.08 - 현재",
    type: "Android Mobile",
    role: "앱·센서 펌웨어·추론 모델 담당 (현재 앱·BLE 센서 연동 단계)",
    contribution: "앱·ESP32-C3 펌웨어의 BLE 설정 규약, 개발 범위 결정 및 실기기 검증 담당",
    contributionBadge: "사이드 프로젝트",
    stack: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Ktor",
      "Koin",
      "Kable",
      "Multiplatform Settings",
      "CameraX",
      "ML Kit",
      "Kakao Map SDK",
      "Google Credential Manager"
    ],
    highlights: [
      "Consumer 4탭(대시보드·필터·리포트·마이페이지)과 Partner 4탭(업무·방문 관리·재고 관리·마이페이지) 공유 KMP UI 구현",
      "CameraX + ML Kit 바코드/QR 스캔 기반 4단계 인라인 설정 위저드 및 Kakao Map·Credential Manager 플랫폼 브리지 구축",
      "Galaxy S23 실기기 로그인·지도·화면 전환 확인 및 Kotlin/Wasm 라이브 웹 데모(e1jeong.github.io/plocare/demo/) 배포"
    ],
    outcomes: [
      "Android·iOS·Desktop·Wasm 웹을 하나의 공유 UI/도메인 코드베이스로 구축\nAndroid 앱과 ESP32-C3 데모 보드 간 BLE 센서 설정을 실기기로 검증",
      "Galaxy S23 실기기 UI·로그인·지도 확인 및 Kotlin/Wasm 웹 데모 배포 확인 (2026-11-21–22)"
    ],
    evidence: [
      "PloCare GitHub: https://github.com/E1jeong/plocare",
      "PloCare Web Demo: https://e1jeong.github.io/plocare/demo/",
      ":shared:jvmTest 및 :desktopApp:compileKotlin 통과, Galaxy S23 실기기 확인 기록"
    ],
    confidence: "git",
    background:
      "정수기 필터의 정량 교체 시점을 안내하고 방문 기사(Partner)의 작업·재고·경로를 통합 관리하기 위해 Android·iOS·Desktop·Wasm 웹을 하나의 공유 코드베이스로 설계한 프로젝트",
    problem:
      "소비자와 파트너 두 역할의 4탭 흐름과 로컬 필터 수명 계산 로직을 KMP 공통 계층에서 공유하면서, 카메라·지도·로그인 같은 플랫폼 고유 기능은 브리지로 분리하고 실기기·웹 데모로 선행 검증해야 하는 과제 존재",
    actions: [
      "Ktor·Koin·Multiplatform Settings 기반 공유 UI/도메인 아키텍처 구성",
      "Consumer 4탭(미등록 대시보드 포함) 및 Partner 4탭 UI 구현",
      "CameraX + ML Kit 인라인 카메라 4단계 설정 위저드 구축",
      "Google Credential Manager 로그인 및 Kakao Map SDK v2 플랫폼 브리지 연동",
      "Kotlin/Wasm 브라우저 타깃(webApp) 및 GitHub Actions 웹 데모 배포 파이프라인 구성"
    ],
    result:
      ":shared:jvmTest와 :desktopApp:compileKotlin 통과 및 Galaxy S23 실기기에서 로그인·지도 마커·Consumer/Partner 화면 전환·설정 위저드 확인\nKotlin/Wasm 라이브 웹 데모(e1jeong.github.io/plocare/demo/) 배포 완료\nGalaxy S23과 ESP32-C3 데모 보드에서 BLE 센서 설정을 검증 (2026-12-05~08)\n센서 사용량 텔레메트리·백엔드 영속성·추론 모델 배포는 연동 전 단계",
    metrics: [
      {
        label: "공유 KMP 셸",
        value: "4+4 Tab",
        description: "Consumer 4탭 · Partner 4탭 UI 구현"
      },
      {
        label: "멀티플랫폼 타깃",
        value: "4 Targets",
        description: "Android · iOS · Desktop · Wasm 웹 데모"
      },
      {
        label: "공개 범위",
        value: "Code + Demo",
        description: "GitHub 공개 코드 및 라이브 웹 데모"
      }
    ],
    repositories: [
      {
        name: "plocare",
        role: "Kotlin/Compose Multiplatform 공유 앱·도메인·플랫폼 브리지 및 Wasm 웹 데모",
        disclosure: "GitHub 코드 및 웹 데모(e1jeong.github.io/plocare/demo/) 공개 가능 (아키텍처 다이어그램·스크린샷 제외)",
        url: "https://github.com/E1jeong/plocare"
      }
    ],
    features: [
      {
        title: "Consumer · Partner 공유 KMP 4탭 아키텍처 및 Light UI 시스템",
        description:
          "소비자와 방문 기사 역할을 단일 Compose Multiplatform 코드베이스와 Figma 기반 디자인 시스템으로 통합 구성",
        challenge:
          "두 사용자 역할의 화면 구조와 상태 흐름을 한 프로젝트에서 관리하면서 Android·iOS·Desktop·Web 전반에서 일관된 테마와 내비게이션을 유지해야 하는 과제 존재",
        solution:
          "shared 모듈에 Consumer 4탭(대시보드·필터·리포트·마이페이지, 미등록 대시보드 포함)과 Partner 4탭(업무·방문 관리·재고 관리·마이페이지) 내비게이션 그래프를 분리하고, Koin DI와 fixture 기반 필터 수명·리포트 도메인 로직을 구성",
        outcome:
          ":shared:jvmTest와 :desktopApp:compileKotlin 통과 및 Galaxy S23 실기기·Wasm 웹 데모에서 전체 탭 전환 확인"
      },
      {
        title: "4단계 인라인 카메라 설정 위저드 및 플랫폼 브리지 분리",
        description:
          "기기 등록용 QR/바코드 스캔, Google 로그인, 방문 경로 지도 같은 OS 종속 기능을 expect/actual 브리지로 격리",
        challenge:
          "Wasm·Desktop·Android·iOS 타깃마다 카메라·로그인·지도 SDK 지원 범위가 달라 공통 UI에서 직접 호출할 수 없는 제약 존재",
        solution:
          "Android에서는 CameraX + ML Kit 인라인 바코드/QR 스캐너, Google Credential Manager, Kakao Map SDK v2를 연결하고, 비지원 타깃에는 대체 UI와 안내 화면을 제공하도록 플랫폼 경계 설계",
        outcome:
          "Galaxy S23에서 Google 로그인과 Kakao Map 마커를 확인\nESP32-C3 데모 보드로 QR 스캔과 Kable 기반 BLE 설정을 확인하고, 잘못된 Wi-Fi 비밀번호 입력 후 같은 위저드에서 재설정 검증"
      },
      {
        title: "Kotlin/Wasm 라이브 웹 데모 및 GitHub Pages 배포 파이프라인",
        description:
          "설치 없이 브라우저에서 화면 흐름과 상태 전환을 검토할 수 있는 Wasm 웹 데모 타깃 구축",
        challenge:
          "모바일 앱 개발 중 별도 설치 없이 기획·디자인·외부 검토용 화면 흐름을 공유해야 하는 필요 존재",
        solution:
          "webApp ComposeViewport 호스트와 브라우저 히스토리 바인딩을 구성하고, GitHub Actions(deploy-web.yml)를 통해 빌드 산출물을 자동 배포",
        outcome:
          "e1jeong.github.io/plocare/demo/ 라이브 웹 데모 정상 배포 확인 (2026-11-22)"
      }
    ],
    learning:
      "플랫폼 브리지와 fixture 기반 도메인 계층을 먼저 분리해 두면 하드웨어·백엔드 연동 전에도 멀티플랫폼 UI와 핵심 흐름을 실기기·웹 데모로 선행 검증할 수 있음을 확인",
    publicDisclosure:
      "GitHub 공개 저장소(https://github.com/E1jeong/plocare)와 라이브 웹 데모(https://e1jeong.github.io/plocare/demo/)를 공개할 수 있습니다\nAndroid 실기기에서 확인한 BLE 센서 설정 범위를 공개할 수 있습니다"
  },
  {
    id: "renew-smartset",
    name: "SmartSet Renewal",
    summary:
      "레거시 Java 현장 운영 앱을 Kotlin, Jetpack Compose, Multi-module Clean Architecture로 전면 리뉴얼한 프로젝트",
    period: "2024.07 - 2025.04",
    type: "Android Mobile",
    role: "Java 레거시 앱의 Kotlin/Compose 아키텍처 리뉴얼 및 1인 단독 개발",
    contribution: "100% 단독 수행 (아키텍처 설계부터 기능 마이그레이션까지)",
    contributionBadge: "100% 단독",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Clean Architecture",
      "Multi-module",
      "Orbit MVI",
      "Hilt",
      "Room",
      "DataStore",
      "Google Maps Compose",
      "CameraX",
      "NFC"
    ],
    highlights: [
      "Clean Architecture와 multi-module 구조로 app/presentation/domain/data 계층 분리",
      "Orbit MVI, Hilt, Jetpack Compose 기반으로 화면 상태와 비즈니스 로직 결합도 최소화 및 화면 결합형 NFC 처리를 Hilt @Singleton·StateFlow 구독 구조로 분리",
      "SqliteToRoomImporter의 설치·AS·AS코드 테이블별 Room 트랜잭션 이관 및 현장 작업 흐름 통합"
    ],
    outcomes: [
      "Java/XML 기반 레거시 앱을 모던 Android 기술 스택으로 전환해 유지보수·기능 확장 기반 마련",
      "현장 설치팀·개발팀·영업팀에 APK를 배포해 기존 앱과 병행 현장 검증 진행"
    ],
    evidence: [
      "Git author: E1jeong <won9964@gmail.com>",
      "Notion SmartSet Renewal 설계 사양서 및 화면 명세",
      "로컬 4모듈 코드베이스"
    ],
    confidence: "git",
    background:
      "기존 Java 기반 현장 운영 앱(SmartSet)의 구조적 한계(XML UI, 단일 모듈, 직접 DB 접근)를 극복하고, 주요 현장 업무 흐름(설치·AS·검침·사진·지도)을 유지하면서 최신 아키텍처로 전환하기 위해 진행된 전면 리뉴얼 프로젝트",
    problem:
      "수천 줄 단위의 액티비티 결합도를 해체하고, 서버의 SQLite 데이터를 Room 엔티티로 이관하면서 기존 현장 업무 흐름을 유지해야 하는 과제 존재",
    actions: [
      "app / presentation / domain / data 4개 모듈 분할 및 계층별 의존성 규칙 수립",
      "Orbit MVI 상태 관리 도입으로 화면 상태(State)와 비즈니스 UseCase 분리",
      "기존 N_NfcActivity 상속에 결합돼 있던 NFC 처리를 Hilt @Singleton(NfcModule)과 StateFlow(NfcResponse) 구독 구조로 분리",
      "SqliteToRoomImporter의 설치·AS·AS코드 테이블별 트랜잭션 구현 (서버 정보 교체는 별도 처리)",
      "소스 기준 Compose Screen 13개, ViewModel 8개, domain UseCase 인터페이스 26개, Room DAO 6개 구성",
      "CameraX QR 스캔, Google Maps Compose 마커 클러스터링, 사진 압축 업로드 통합"
    ],
    result:
      "기존 주요 현장 업무 흐름을 유지하면서 최신 Android 아키텍처로 전환하여, 향후 기능 추가와 유지보수가 용이한 기반 확립",
    metrics: [
      {
        label: "구현 규모",
        value: "13개 화면",
        description: "소스 기준 ViewModel 8개 / domain UseCase 인터페이스 26개 / Room DAO 6개"
      },
      {
        label: "아키텍처 전환",
        value: "핵심 구조 구현",
        description: "Java/XML ➔ Kotlin Compose Multi-module"
      },
      {
        label: "현장 검증",
        value: "병행 비교",
        description: "기존 앱과 함께 검증\n전면 전환 전 퇴사"
      }
    ],
    features: [
      {
        title: "레거시 앱의 Kotlin·Compose 전환 및 4모듈 아키텍처 설계",
        description:
          "레거시 모놀리식 단일 모듈을 app, presentation, domain, data 4개 모듈로 분할하고 단방향 상태 흐름과 분리된 NFC 계층 구축",
        challenge:
          "기존 Java 레거시 코드는 UI·DB 호출·비즈니스 로직과 NFC 송수신(N_NfcActivity)이 액티비티 계층에 수천 줄로 얽혀 있어 작은 수정에도 사이드 이펙트가 빈번히 발생하는 구조적 문제 존재",
        solution:
          "계층별 단방향 의존성 규칙을 강제하고 Orbit MVI와 Hilt를 적용해 화면 상태와 UseCase를 격리\n화면 상속에 묶여 있던 NFC 송수신은 Hilt @Singleton(NfcManager·NfcRequest·NfcResponse)과 StateFlow 응답 구독 구조로 분리",
        outcome:
          "Compose Screen 13개, ViewModel 8개, domain UseCase 인터페이스 26개와 분리된 NFC 계층으로 기능 추가 및 유지보수 기반 마련 (런타임 성능 수치는 미측정)"
      },
      {
        title: "서버 SQLite 데이터를 Room으로 이관하는 테이블별 트랜잭션",
        description:
          "원격 서버에서 다운로드된 레거시 SQLite 파일 데이터를 앱 내부 최신 Room 엔티티로 안전하게 이관",
        challenge:
          "현장 단말 맵핑 데이터가 담긴 원시 SQLite 파일을 직접 다루는 과정에서 테이블 스키마 불일치 및 대량 데이터 변환 시 트랜잭션 롤백 문제 발생",
        solution:
          "SqliteToRoomImporter에서 설치·AS·AS코드 테이블 교체에 각각 Room 트랜잭션을 적용하고 엔티티를 매핑\n서버 정보 삭제·삽입은 해당 트랜잭션 밖에서 별도 처리",
        outcome:
          "테이블별 교체 경계를 명시한 Room 이관 파이프라인 구현\n전체 import의 원자성을 보장하지 않음\n기존 앱과 병행 현장 검증 후 전면 전환 전 퇴사"
      },
      {
        title: "Google Maps Compose 및 CameraX 결합 현장 작업 흐름 통합",
        description:
          "계량기 설치 위치 지도 클러스터링, QR 바코드 인식, 현장 설치 사진 압축 업로드 기능 통합",
        challenge:
          "지리 정보 표시와 대용량 사진 촬영/업로드 작업이 빈번한 현장 환경에서 메모리 누수(OOM) 및 백그라운드 작업 중단 위험 존재",
        solution:
          "Google Maps Compose와 Marker 클러스터링을 적용하고, CameraX 촬영 이미지를 비동기로 압축하여 업로드 큐에서 순차 처리하도록 최적화",
        outcome:
          "설치 위치 확인, 단말 QR 인식, 완공 사진 등록을 하나의 앱 흐름으로 통합하고 기존 앱과 병행 현장 검증 진행"
      }
    ],
    learning:
      "아키텍처 리뉴얼에서는 기술 교체 자체보다 기존 현장 업무 흐름을 유지하면서 책임 경계를 다시 설계하는 일이 중요함을 확인",
    publicDisclosure: "소스 코드와 4모듈 의존성·MVI 상태 흐름 다이어그램을 공개할 수 있습니다"
  },
  {
    id: "smartset",
    name: "SmartSet",
    summary:
      "NFC 기반 계량기 설치·검침·설정·AS를 지원하는 Java Android 현장 운영 앱 단독 유지보수 및 현대화",
    period: "2023.01 - 2025.04",
    type: "Android Mobile",
    role: "인수인계 후 단독 유지보수, 개발환경 현대화, 현장 데이터 정합성 개선",
    contribution: "인수인계 이후 100% 단독 전담",
    contributionBadge: "인수인계 후 100% 단독",
    stack: [
      "Java",
      "Android SDK",
      "NFC (NTAG I2C)",
      "SQLite",
      "GPS",
      "Excel Processing",
      "단말 프로토콜"
    ],
    highlights: [
      "Eclipse 기반 프로젝트를 Android Studio/Gradle 환경으로 이전 및 targetSdk 34 대응",
      "서버 응답 기반 AS 작업 순서 강제 제어로 현장 단말 재고 데이터 혼재 방지",
      "NFC 프로토콜 클래스 50+ 개 확장 및 현장 Excel 로그 / 사진 촬영 경로 개선"
    ],
    outcomes: [
      "50~100명 규모의 전국 현장 설치/운영 인력이 사용하는 앱의 운영 지속성 확보",
      "OS 버전 업그레이드와 단말 프로토콜 변경에 대응할 수 있는 운영 기반 마련"
    ],
    evidence: [
      "Git remote: https://github.com/E1jeong/smartset.git",
      "Git author: E1jeong <won9964@gmail.com>",
      "asis_src vs SmartSet 폴더 분리 구조"
    ],
    confidence: "git",
    background:
      "NFC 기반 단말 설치, 검침, 설정, AS를 지원하는 Java Android 현장 운영 앱을 인수인계받아 단독 운영 및 고도화 전담",
    problem:
      "구식 Eclipse 개발 환경, 지속적으로 증가하는 신규 단말 프로토콜, Android 12+ 권한 정책 변화, 작업자의 임의 작업 순서로 인한 AS 데이터 혼재 문제 복합 존재",
    actions: [
      "Eclipse ➔ Android Studio / Gradle migration 및 compileSdk/targetSdk 34 대응",
      "서버 인증 응답 기반 AS 작업 순서 강제 제어 로직 구현",
      "NTAG I2C NFC 프로토콜 송신 30+개 / 수신 20+개 패킷 클래스 확장",
      "현장 사진 갤러리 및 Excel 로그 데이터 정합성 개선"
    ],
    result:
      "레거시 현장 앱의 개발·운영 기반을 현대화하고, AS 작업 순서 제어로 단말 교체·반납·재설치 과정의 데이터 혼재 감소",
    metrics: [
      {
        label: "운영 사용자 규모",
        value: "50~100명",
        description: "전국 현장 설치 및 AS 전담 인력 실운영"
      },
      {
        label: "타깃 SDK 현대화",
        value: "targetSdk 34",
        description: "Eclipse ➔ Android Studio / Gradle 전환"
      },
      {
        label: "NFC 프로토콜 확장",
        value: "50+ 개",
        description: "송신 30+개 / 수신 20+개 패킷 클래스"
      }
    ],
    features: [
      {
        title: "AS 작업 순서 제어로 현장 재고 데이터 정합성 개선",
        description:
          "현장 작업자의 임의 작업 순서로 인해 발생하던 단말 교체·반납·재설치 데이터 혼재 방지",
        challenge:
          "현장 작업자의 임의 절차 건너뛰기로 인해 단말 교체·반납 누락 및 서버 재고 데이터와 현장 실물 단말 정보 불일치 문제 발생",
        solution:
          "서버 인증 응답 상태에 따라 다음 단계 UI 컴포넌트 활성화(UI enable)를 통제하고, 필수 절차 완료 시에만 다음 단계로 진입하도록 작업 플로우 앱 단에서 강제",
        outcome:
          "단말 교체·반납·재설치 순서를 앱에서 제어해 데이터 혼재를 줄이고 전산 재고 정합성 개선"
      },
      {
        title: "Eclipse 기반 레거시 프로젝트의 Android Studio/Gradle 이전 및 targetSdk 34 대응",
        description:
          "빌드조차 어려웠던 구식 Eclipse 구조를 최신 Gradle 빌드 시스템으로 마이그레이션하고 최신 OS 권한 정책 적용",
        challenge:
          "구식 빌드 환경으로 인해 최신 라이브러리 도입이 불가능했고, Android 12+ 권한 정책 미대응으로 현장 기기에서 블루투스/카메라 기능이 차단될 위험 존재",
        solution:
          "프로젝트를 asis_src와 신규 SmartSet 모듈로 명확히 분리하여 Gradle 빌드를 재구성하고, Runtime Permission 처리 레이어를 도입하여 targetSdk 34 대응 완료",
        outcome:
          "최신 Android OS 디바이스에서도 현장 앱이 정상 구동되도록 장기 운영 지속성 확보"
      }
    ],
    learning:
      "운영 환경의 소프트웨어는 순수 코드 품질뿐만 아니라, 현장 작업자의 실수나 비정형 작업 순서를 시스템이 얼마나 효과적으로 가이드하고 방어하는지가 전체 신뢰도를 결정함을 체득",
    publicDisclosure:
      "인수인계 전후 코드 경계를 구분해 본인 구현 범위와 전체 소스를 공개할 수 있습니다"
  },
  {
    id: "anti-spoofing-ai",
    name: "UBio-Vision Model",
    summary:
      "출입통제 단말기의 위조 얼굴을 판별하는 자체 딥러닝 모델(UBio-Vision)을 상용 SDK 없이 개발하고, 데이터셋 설계부터 학습·평가·INT8 양자화·NPU 배포용 export까지 수행한 On-Device AI 프로젝트",
    period: "2026.06 - 현재",
    type: "On-Device AI",
    role: "딥러닝 모델 설계·학습·INT8 양자화 1인 단독 개발",
    contribution: "100% 단독 수행 (개념 공유 외 전 파이프라인 단독 설계 및 구현)",
    contributionBadge: "100% 단독",
    stack: [
      "PyTorch",
      "Keras/TensorFlow",
      "TFLite",
      "INT8 PTQ",
      "Python"
    ],
    highlights: [
      "6클래스 단일 IR 기준 모델 확보 후 고정 split 기반 12클래스·덴탈 마스크 처리로 확장",
      "Keras MobileNetV2 INT8 양자화 후 2026-07-23 단일 IR Validation split에서 Float32와 동일 ACER 확인"
    ],
    outcomes: [
      "12클래스 확장 검증셋 ACER 0.41% (NPU INT8, 2026-10-14)\n과거 6클래스 단일 IR Keras 모델은 Validation ACER 0.05% (2026-07-23)"
    ],
    evidence: [
      "Career-Hub Evidence: UBio-Vision (In-House Anti-Spoofing Deep Learning Model)",
      "GitHub access-liveness-model (Python 학습 및 양자화 파이프라인 코드)"
    ],
    confidence: "git",
    background:
      "얼굴인식 출입통제기에서 인쇄물, 스마트폰 화면 재생, 3D 실리콘 마스크 등 다양한 위조 얼굴 공격 방어 목적\n외부 상용 SDK 의존 없이 자체 딥러닝 모델을 구축해야 했으며, 최종 배포처가 연산 자원이 극도로 제한된 임베디드 NPU(NXP i.MX 8M Plus) 환경이라는 하드웨어 제약 존재",
    problem:
      "정확도 손실을 최소화하며 모델을 INT8로 양자화해 임베디드 NPU에 배포할 수 있는 형태로 만들어야 하는 과제 존재",
    actions: [
      "과거 6클래스 데이터셋(Train 12,000)과 Subject Group K-Fold 실험 후, 현재 12클래스 단일 IR 고정 split 및 인물·페어 누수 검사로 전환",
      "MobileNetV2 기반 양자화 친화적 구조 개조 및 Keras TFLite INT8 PTQ 파이프라인 수립",
      "NPU BPCER 폭등 현상의 원인을 역추적하여 평가 스크립트 정규화 버그 규명"
    ],
    result:
      "6클래스 단일 IR Keras/MobileNetV2에서 Validation ACER 0.05%(2026-07-23) 기록\n현재 12클래스는 live·덴탈 2종 통과 정책 기준 확장 검증셋(5,375장)에서 ACER 0.41%(NPU INT8, Float32 0.40%) 기록, 인쇄물 재현율은 이전 split 대비 73.68% → 92.32% (2026-10-14)",
    metrics: [
      {
        label: "12클래스 검증 ACER",
        value: "0.41%",
        description: "2026-10-14, 확장 검증셋 5,375장 NPU INT8"
      },
      {
        label: "단일 IR ACER",
        value: "0.05%",
        description: "2026-07-23, 6클래스 단일 IR Validation (현재 12클래스와 구분)"
      },
      {
        label: "인쇄물 재현율",
        value: "92.32%",
        description: "2026-10-14, 이전 split 73.68% 대비"
      }
    ],
    pipelineSteps: [
      {
        step: "01",
        title: "Dataset & Leakage Prevention",
        desc: "과거 6클래스 Group K-Fold 실험에서 현재 12클래스 단일 IR 고정 split·인물/페어 누수 검사로 전환"
      },
      {
        step: "02",
        title: "Model Architecture & Tuning",
        desc: "MobileNetV2 단일 IR 모델과 학습용 보조 head 구성, Conv1 sum 가중치 전이로 활성화 스케일 보존"
      },
      {
        step: "03",
        title: "INT8 PTQ & NPU Export",
        desc: "학습용 보조 head 제거 후 TFLite INT8 배포\n과거 07-23 단일 IR 검증 split의 ACER 동등성을 별도 기록"
      }
    ],
    repositories: [
      {
        name: "access-liveness-model",
        role: "딥러닝 모델 학습, 데이터셋 설계, INT8 양자화 및 NPU 배포 파이프라인 (Python)",
        disclosure: "전체 공개 (코드 전체 및 수치 지표 공개)"
      }
    ],
    features: [
      {
        title: "자체 안티스푸핑 모델의 INT8 양자화 및 NPU 배포",
        description:
          "임베디드 NPU 하드웨어 구동을 위해 32비트 부동소수점 모델을 8비트 정수형으로 양자화(Post-Training Quantization)",
        challenge:
          "초기 PyTorch ai_edge_quantizer 경로의 Float32 덮어쓰기 오류를 바로잡자 실제 INT8 ACER 50% 확인",
        solution:
          "초기 PyTorch/MobileNetV3에서 Hardswish를 ReLU로 교체하고 SE 블록을 비활성화하는 구조 개조 실험 수행\nKeras/MobileNetV2 기반 TFLite INT8 및 NPU-friendly export 경로로 전환",
        outcome:
          "2026-07-23 6클래스 단일 IR Validation split에서 Float32·INT8·NPU-friendly 모두 ACER 0.05% 기록\n다중 클래스 정확도나 모든 모델의 양자화 성능 동등성을 뜻하지 않음\n별도로 진행한 2026-08-14 Sony MCT 실험은 Validation ACER 12.32%로 배포 목표 미달"
      },
      {
        title: "NPU 평가 스크립트 정규화 버그 규명",
        description:
          "NPU-friendly 모델 평가에서 나타난 비정상 지표의 근본 원인(Root Cause) 추적 및 해결",
        challenge:
          "NPU-friendly 모델 평가 시 정상 얼굴을 공격으로 오인하는 BPCER이 30~60%로 폭등",
        solution:
          "지표 폭등 원인이 모델 결함이 아닌 평가 스크립트 입력 정규화 범위 불일치임을 역추적해 수식 보정",
        outcome:
          "입력 정규화를 보정해 유효한 평가를 복원\n일부 과거 fold의 Float32 근접 결과를 전체 모델의 동등 성능으로 일반화하지 않음"
      },
      {
        title: "인물·페어 누수 검사와 IR 1채널 가중치 전이 최적화",
        description:
          "데이터셋 구축 시 인물 데이터 누수를 방지하고 단일 IR 센서 입력에 최적화된 합성곱 가중치 변환 설계",
        challenge:
          "동일 인물의 프레임이 Train과 Val/Test에 섞여 들어갈 경우 지표가 과도하게 낙관적으로 왜곡(Data Leakage)되고, 1채널 IR 이미지 주입 시 기존 3채널 사전학습 모델의 Conv1 활성화 스케일이 왜곡되는 문제 발생",
        solution:
          "과거 Subject Group K-Fold 실험 후 현재는 고정 split의 인물·페어 누수를 검사\nIR Conv1 가중치 전이를 'mean'에서 'sum'으로 변경하여 초기 활성화 스케일 왜곡 방지",
        outcome:
          "인물 누수를 차단한 기존 6클래스 검증에서 단일 IR Validation ACER 0.05% 달성 (현재 12클래스 파이프라인과 구분 관리)"
      },
      {
        title: "자체 얼굴 검출기 학습 (진행 중)",
        description:
          "상용 SDK 얼굴 검출기 의존을 줄이기 위한 YuNet-N 검출기 학습과 INT8 변환",
        challenge:
          "안티스푸핑 입력 crop을 만드는 얼굴 검출 단계가 상용 SDK에 의존하는 구조",
        solution:
          "YuNet-N 검출기를 학습해 Full INT8 TFLite로 변환",
        outcome:
          "고정 검증셋(6,173프레임) F1 99.75%(정밀도 99.82%·재현율 99.68%) 기록\n근거리 위치 오차와 오검출·장시간 구동 채택 검증이 남아 있어 제품 기본 검출기는 아직 상용 SDK"
      }
    ],
    learning:
      "데이터 누수를 차단하자 가려져 있던 결함을 확인할 수 있었음\n좋은 수치보다 평가 조건을 재현 가능하게 만드는 것이 우선임을 확인",
    publicDisclosure:
      "공식 프로젝트명 UBio-Vision의 Python 학습 파이프라인(access-liveness-model)은 완전 공개"
  },
  {
    id: "vision-sdk",
    name: "UBio-Vision SDK",
    summary:
      "UBio-Vision 모델을 NXP i.MX 8M Plus NPU 실기기에서 검증하는 RGB/IR 듀얼 카메라 평가 앱을 구축하고, 추론·세션 판정을 재사용 가능한 Android SDK/AAR로 분리해 제품 앱에 연동한 On-Device AI 프로젝트",
    period: "2026.06 - 현재",
    type: "On-Device AI",
    role: "Android 실시간 추론 평가 앱·Vision SDK 설계 및 NPU 실기기 검증 1인 단독 개발",
    contribution: "100% 단독 수행 (개념 공유 외 전 파이프라인 단독 설계 및 구현)",
    contributionBadge: "100% 단독",
    stack: [
      "NXP i.MX 8M Plus NPU",
      "NNAPI",
      "TFLite",
      "Java",
      "CameraX",
      "Android SDK",
      "JUnit4"
    ],
    highlights: [
      "기존 6클래스 고정 IR 모델을 NXP i.MX 8M Plus NPU(NNAPI)에서 invoke P50 10–11ms로 구동하고, 별도의 RGB/IR 듀얼 카메라 추론 파이프라인 구축",
      "추론을 Vision SDK/AAR로 분리\n2026-11-20 기록상 모듈 전체 220개 JVM 테스트 통과 (10-25 app 115개·vision 61개에서 확장), 내부 Maven 0.2.1@aar 배포 및 제품 앱 기능 브랜치 연동 확인"
    ],
    outcomes: [
      "과거 6클래스 고정 IR NPU invoke P50 10–11ms와 2026-07-31 앱 End-to-End P50 47–49ms 검증 (최신 SDK 성능과 별개)"
    ],
    evidence: [
      "Career-Hub android-anti-spoofing-lab Evidence: Vision SDK Nexus 0.2.1@aar (2026-11-23), NPro 기본 동작 사용자 확인 (2026-11-24), 2026-11-20 테스트 기록 (220개 JVM 테스트), YuNet 검출 지연·일본 현장 테스트 빌드 (2026-12-03 반영)",
      "실기기 NXP i.MX 8M Plus NPU 회귀 테스트 로그 (2026-07-28)"
    ],
    confidence: "git",
    background:
      "자체 학습한 UBio-Vision 모델을 출입통제 단말(NXP i.MX 8M Plus)의 NPU에서 실시간 RGB/IR 카메라 입력으로 검증하고, 제품 앱이 재사용할 수 있는 형태로 제공해야 했음",
    problem:
      "모델 invoke와 앱 End-to-End 지연을 구분해 측정 신뢰성을 확보하고, 검증 앱의 프레임별 진단과 제품의 최종 인증 판정을 구분해야 하는 과제 존재",
    actions: [
      "Android 타깃 보드에서 RGB/IR 150ms 타임스탬프 허용 오차 기반 프레임 페어링 및 3-Executor 스레드 격리",
      "초기 17개 JVM 테스트로 확률 경계값·BMP 바이트 정합성을 검증하고, Vision SDK의 전처리·세션 판정과 앱 회귀 테스트로 범위 확장",
      "모델 로딩·전처리·NNAPI 추론·IR 400ms 안정화·3프레임 평균 판정을 재사용 가능한 Vision SDK/AAR로 분리",
      "NNAPI 캐싱 장애 원인을 분석해 캐시를 비활성화하고 CPU 조용한 폴백 차단"
    ],
    result:
      "과거 6클래스 고정 IR 모델 NPU invoke P50 10–11ms, 2026-07-31 앱 End-to-End P50 47–49ms 기록 (최신 SDK 성능과 별개)\nVision SDK는 내부 Maven(0.2.1@aar)으로 배포되어 2026-11-20 기록상 모듈 전체 220개 JVM 테스트를 통과했고, 제품 앱 기능 브랜치에서 실기기 기본 동작 확인(2026-11-24) 후 세부 검증 진행 중\n자체 기획한 WebRTC PoC에서 평가 앱·시그널링 서버·KMP Desktop 운영자 앱을 연결해 사내망 양방향 영상·음성 통화를 실기기로 확인 (2026.07~12)",
    metrics: [
      {
        label: "6클래스 NPU 모델 invoke",
        value: "P50 10–11ms",
        description: "과거 6클래스 고정 IR 모델, NXP NPU(NNAPI)\n최신 SDK 측정 아님"
      },
      {
        label: "모듈 전체 JVM 테스트",
        value: "220개",
        description: "2026-11-20 회사 기록, 0.2.1 빌드 기준"
      },
      {
        label: "얼굴인증 NPU 위임",
        value: "31/31",
        description: "평가 앱 테스트, mobilenet_emore_npu_int8.tflite\nCPU 폴백 없음"
      },
      {
        label: "동일인 유사도",
        value: "~90%",
        description: "실기기 관찰 평균(최대 93%)\nFAR/FRR·인증 임계값 아님"
      },
      {
        label: "얼굴인증 모델 크기",
        value: "3.66 MB",
        description: "Full INT8, 500장 실얼굴 PTQ 캘리브레이션"
      }
    ],
    pipelineSteps: [
      {
        step: "01",
        title: "Real-time Dual Stream Pipeline",
        desc: "Android 타깃 단말에서 RGB/IR 150ms 프레임 페어링 및 3-Executor 스레드 분리(카메라/검출/추론)"
      },
      {
        step: "02",
        title: "NPU Verification",
        desc: "NNAPI 캐싱 비활성화와 CPU 조용한 폴백 차단으로 NPU 실행 경로를 그대로 검증"
      },
      {
        step: "03",
        title: "Vision SDK & Regression Tests",
        desc: "추론·세션 판정을 SDK/AAR(내부 Maven 0.2.1@aar)로 분리\n2026-11-20 기록상 모듈 전체 220개 JVM 테스트 통과\n제품 앱 기능 브랜치 기본 동작 확인"
      }
    ],
    repositories: [
      {
        name: "android-anti-spoofing-lab",
        role: "Android 듀얼 카메라 평가 앱, Vision SDK/AAR 및 추론·세션·앱 회귀 테스트 (Java)",
        disclosure: "마스킹 후 부분 공개 (단말 상용 SDK/기존 코드 마스킹, 본인 구현부 발췌)"
      }
    ],
    features: [
      {
        title: "Android 실시간 RGB/IR 듀얼 카메라 추론 파이프라인 및 스레드 격리",
        description:
          "하드웨어 단말에서 실시간으로 유입되는 RGB 및 IR 카메라 스트림을 동기화하고 온디바이스 NPU 추론을 수행하는 Android 애플리케이션 구현",
        challenge:
          "초당 30프레임의 듀얼 카메라 콜백에서 YUV→Bitmap 변환과 NNAPI 추론이 메인/카메라 스레드를 점유하여 프레임 드랍 및 UI 프리징 발생",
        solution:
          "카메라 수신, 전처리/디텍션, NPU 추론을 3개의 Single-thread Executor로 분리하고, 150ms 타임스탬프 허용 오차(MAX_PAIR_DELTA_NS) 기반 프레임 페어링 큐 설계",
        outcome:
          "부하 발생 시 프레임을 의도적으로 드롭해 카메라 콜백과 추론 큐 적체를 차단하고, RGB/IR 페어링과 NPU 추론 분리 완료 (기존 6클래스 고정 IR 모델 invoke P50 10–11ms 달성)"
      },
      {
        title: "재사용 가능한 Vision SDK/AAR와 제품 세션 계약",
        description:
          "호스트 카메라·검출·캘리브레이션과 모델 로딩·전처리·추론·판정 책임 분리",
        challenge:
          "검증 앱의 프레임별 진단과 제품의 최종 인증 판정을 구분하고, 호스트마다 다른 전처리 가정을 줄여야 하는 과제 존재",
        solution:
          "VisionEngine.create·inferSession으로 SDK 진입점을 구성하고, 제품 세션은 IR 조명 요청 후 안정화 프레임과 3프레임 평균을 거쳐 LIVE/SPOOF/ERROR 결과 반환",
        outcome:
          "내부 Maven(0.2.1@aar) 배포 및 제품 앱 기능 브랜치 실기기 기본 동작 확인(2026-11-24)\n사내 두 번째 단말 앱에도 연동해 화면 재생 공격에 대한 세션 판정을 실기기로 확인(2026-12-08)\n첫 제품 앱의 세부 체크리스트와 main 병합은 진행 중"
      },
      {
        title: "NNAPI 캐싱 실패 원인 분석과 CPU 폴백 차단",
        description:
          "하드웨어 가속기(NPU) 런타임 드라이버 장애의 근본 원인(Root Cause) 추적 및 해결",
        challenge:
          "타깃 보드 NPU 드라이버에서 NNAPI 컴파일 캐싱 활성화 시 런타임 실패(ANEURALNETWORKS_OP_FAILED) 발생",
        solution:
          "VSI NPU 드라이버의 캐싱 오류 확인 후 캐시 비활성화 및 CPU 조용한 폴백(Silent fallback) 차단",
        outcome:
          "NPU 준비 실패를 숨기지 않는 검증 경로 확보"
      },
      {
        title: "AI 활용 경계값 회귀 테스트와 Vision SDK 분리",
        description:
          "실제 하드웨어의 미세 확률 변동과 바이너리 파일 입출력의 정합성을 검증하는 단위 테스트 스위트 구축",
        challenge:
          "화면 표시 라이브니스 확률의 실시간 변동으로 육안 검증이 불가능한 경계값(Threshold) 판정과 커스텀 24-bit BMP 바이트 패딩 에러를 수동 테스트로 검출하기 어려운 한계 존재",
        solution:
          "초기에는 AI를 활용해 100회 캡처 스케줄, LIVE 79.9% Rejected vs 80.0% Allowed 판정 경계, 24-bit BMP 헤더·4바이트 row padding·바이트 오더를 검증하는 17개 JVM 테스트 구축\n이후 SDK 전처리·세션 상태와 앱 테스트로 확장",
        outcome:
          "초기 17개 테스트 이후 SDK·앱으로 범위 확장\n2026-11-20 회사 기록상 0.2.1 빌드 기준 모듈 전체 220개 JVM 테스트 통과 (10-25 app 115개·vision 61개)"
      },
      {
        title: "얼굴 검출 지연 원인 규명과 네이티브 전처리",
        description:
          "YuNet INT8/NNAPI 얼굴 검출의 단말 지연을 구간별로 분석하고 전·후처리 경로 최적화",
        challenge:
          "검출 지연이 NPU 폴백처럼 보였지만 실제 원인을 확인해야 하는 과제 존재",
        solution:
          "지연 원인이 NPU 폴백이 아니라 Java 전·후처리임을 규명하고 양자화 LUT·활성 영역 letterbox 패킹·버퍼 일괄 처리와 JNI/C++ 단일 패스 전처리 적용",
        outcome:
          "검출 지연 약 55–60ms에서 11.4–12.1ms로 단축 (83/83 노드 NNAPI 단일 파티션, 2026-11-24 실기기)\n자체 검출기 채택 검증은 진행 중"
      },
      {
        title: "일본 현장 테스트용 배포 빌드",
        description:
          "현장 테스트 단말에서 공격 샘플을 수집하고 앱을 교체할 수 있도록 구성한 배포 빌드",
        challenge:
          "개발용 보정·테스트 메뉴를 숨긴 채 현장에서 대용량 샘플을 내보내고 앱을 업데이트해야 하는 과제 존재",
        solution:
          "숨김 보정·테스트 메뉴 잠금, 공격 샘플 수집 게이트, 세션별 USB zip 내보내기, 저장 공간 90% 한도, 제품 앱과 같은 순서로 동작하는 USB 앱 업데이터 구현",
        outcome:
          "1,969샘플(1.34GB)을 16분 49초에 내보내 비압축 32분 대비 약 절반으로 단축\n실기기 양방향 업데이트 검증 후 현장 테스트용으로 전달 (2026-12)"
      },
      {
        title: "평가 앱 온디바이스 1:N 얼굴인증 테스트",
        description:
          "안티스푸핑 검증 앱에서 1:N 매칭 파이프라인을 구현해 본 실험 기능",
        challenge:
          "기존 MobileFaceNet의 PReLU가 NPU에서 연산이 분해되고, 비얼굴 캘리브레이션으로 특징이 붕괴하는 제약 존재",
        solution:
          "ReLU MobileNet 백본으로 전환하고 ArcFace Emore 가중치를 NPU 제약에 맞춰 재구성\n500장 실얼굴 INT8 PTQ와 평가 앱의 5-point 정렬·Room 1:N 검색을 연결",
        outcome:
          "평가 앱에서 실기기 NPU 구동 확인\n제품 인증이 아닌 테스트 범위"
      }
    ],
    learning:
      "NPU의 조용한 CPU 폴백을 차단하자 가려져 있던 결함을 확인할 수 있었음\n모델 invoke와 앱 End-to-End 지연을 구분해 측정해야 실행 경로를 재현 가능하게 검증할 수 있음을 확인",
    publicDisclosure:
      "Android 검증 앱(android-anti-spoofing-lab)은 상용 SDK 및 단말 의존 코드 마스킹 후 본인 구현부(추론·세션·스레드·회귀 테스트) 중심으로 발췌 공개"
  }
] satisfies Project[]).sort(
  (left, right) => projectRank(left.id) - projectRank(right.id)
);

export const experiences: Experience[] = [
  {
    company: "(주)유니온바이오메트릭스",
    domain: "출입통제 단말 On-Device AI 모델 개발 & Android 애플리케이션",
    role: "Android Developer / 대리",
    period: "2025.04 - 현재",
    points: [
      "UBio-Vision: 자체 안티스푸핑 모델과 NPU 추론 구현\n12클래스 확장 검증셋 ACER 0.41%(NPU INT8, 2026-10-14), 과거 6클래스 단일 IR Validation 0.05%(07-23) 기록",
      "UBio-N Face Pro: 일본 고객사향 단말 앱의 AIDL IPC, EAP-TLS 인증서 구성, JSON 파싱 방어, DB 암호화 전담 및 6차 릴리즈 납품 검수 통과",
      "Vision SDK/AAR(내부 Maven 0.2.1@aar)로 추론·세션 판정을 분리하고 회귀 테스트 확장 (2026-11-20 회사 기록: 220개 JVM 테스트 통과)\n제품 앱 기능 브랜치에 연동해 실기기 기본 동작 확인",
      "기술 세미나 발표: 안티스푸핑 AI 모델·SDK 기술 소개(일본 고객사, 2026.11), 업무 자동화 도구 활용(기술연구소, 2026.05)",
      "AI 도구 활용·사양 기반 개발(SDD)·위키 운영 방식을 정리한 22장 자료를 작성해 경영진에 제출 (2026.12)"
    ]
  },
  {
    company: "하이텍앤솔",
    domain: "수도 계량기 및 스마트 현장 단말 운영 솔루션",
    role: "Android Developer / 선임",
    period: "2021.04 - 2025.04",
    points: [
      "SmartSet Renewal: Java 레거시 앱을 Kotlin, Jetpack Compose, 4모듈 Clean Architecture, Orbit MVI 구조로 전면 리뉴얼 및 13개 화면 구현",
      "SmartSet: Eclipse 기반 프로젝트를 Android Studio/Gradle로 마이그레이션, targetSdk 34 대응 및 AS 작업 순서 강제 제어로 실물-전산 데이터 정합성 확보",
      "NFC(NTAG I2C) 단말 프로토콜 50여 개 클래스 확장 및 50~100명 규모 전국 현장 설치 인력 운영 지원"
    ]
  }
];
