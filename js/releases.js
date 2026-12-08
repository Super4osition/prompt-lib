/* 딸깍사전 — 릴리즈 · 작업 기록 (log.html이 읽는다)
 *
 * 이 파일이 변경 기록의 원본이다 (예전 CHANGELOG.md 내용을 옮겼다).
 *
 * DDALKKAK_RELEASES: 버전마다 한 항목. 새 버전은 맨 위에 추가한다.
 *   version  core.js VERSION과 같아야 한다 (자가 점검이 확인)
 *   date     YYYY-MM-DD
 *   title    한 줄 제목
 *   changes  바뀐 내용 (문장 배열)
 *   added    이 버전에서 새로 생긴 카드 id (기본·드라이브)
 *   removed  이 버전에서 지운 카드 id
 *   stats    이 버전 시점의 숫자 { base, drive, tests }
 *
 * DDALKKAK_EVENTS: 프로젝트 밖에서 일어난 일 (업로드, 폴더 변경, 결정 등). 새 기록은 맨 위에 추가한다.
 *   kind     upload | folder | sync | decision
 *   result   ok(실제로 확인함) | fail(안 됨) | check(아직 확인 못 함) | decided(결정)
 *   where    실제 위치 (드라이브 경로·주소 등)
 *   결과는 실제로 확인한 뒤에만 ok로 적는다.
 */

window.DDALKKAK_RELEASES = [
  {
    version: "1.12.0",
    date: "2026-12-03",
    title: "자격증 공부 카드 9장",
    changes: [
      "학습·설명 분류에 '자격증 공부' 묶음을 새로 만들었다. 공통 공부법 6장과 종목별 카드 3장이다.",
      "공통: 시험일부터 거꾸로 짜는 공부 계획(간격 복습·주간 점검 시험·'만약 ~하면' 규칙), 출제기준·기출 점수로 우선순위 정하기, 틀린 이유를 분류하는 오답 노트, 유형 섞어 풀기 드릴, 실기 서술형 답안 채점, 실전 모의고사와 과락 점검.",
      "종목별: 건축기사(범위별 개념표, 필기·실기 문제), 정보처리기사 실기(코드 출력·SQL 추적), 공인중개사(법 규정 정리와 5지선다, 지어내기 금지).",
      "근거: 학습과학 논문(Dunlosky 외 2013, Roediger & Karpicke 2006, Cepeda 외 2008, Rohrer & Taylor 2007, Metcalfe 2017, Gollwitzer 1999)과 큐넷·국가법령정보센터.",
      "숫자·조문·합격 기준처럼 바뀔 수 있는 내용은 AI가 확신하지 못하면 '확인 필요'로 표시하게 했다.",
      "새 빈칸 11개에 예시 값을 넣었다(건축기사 필기 범위, 정보처리기사 출제기준과 점수, 정규화 오답, 블리딩 서술형 답안 등).",
    ],
    added: [
      "cert-study-plan", "cert-blueprint-priority", "cert-error-note", "cert-interleaved-drill", "cert-written-answer-grading",
      "cert-mock-exam", "cert-arch-engineer", "cert-info-processing-code", "cert-realtor-law",
    ],
    removed: [],
    stats: { base: 101, drive: 147, tests: 61 },
  },
  {
    version: "1.11.0",
    date: "2026-12-03",
    title: "드라이브 동기화 — 나머지 캡처 89장, 카드 21장",
    changes: [
      "대기 중이던 인스타 캡처 89장(9/21~11/03 게시물)을 모두 처리했다. 카드 21장, 건너뜀 68장. 이제 대기는 Peter_Thiel 문서 1개뿐이다.",
      "건축·인테리어: 하늘·날씨 바꾸기, 잡지 화보 버전, 고급 주거 실내 사진, 3D 모델에 재료·빛 입히기, 손그림 배치도 → 조감도, 지도 위성 캡처 → 항공사진, 렌더 → 치수 입면도, 건축 이미지 프롬프트 네 덩어리 공식.",
      "건축 AI 에이전트 요청 6가지: 가구·목공 상세, 모델 → 단면·입면, 평면 → 3D 주택, 스케치 → 계획 평면, 방 사진 리노베이션 시안, 가구 배치안.",
      "영상: 빈 방이 완성되는 리노베이션(10초), 메뉴판 미니어처 팝업, 비 오는 밤 결투 단편(30초), 인물 한 명만 바꾸기, 감정 연기 연출.",
      "인물: 꾸밈없는 패션 모델 테스트 컷 (7가지 인물 변형을 빈칸으로 합침).",
      "상황별 카메라로 '진짜 사진' 만들기: 두 시리즈의 카메라 프리셋(좁은 실내·물가 장노출·비·재질·눈 등)을 한 카드로 합쳤다.",
      "기존 카드 보강: 영상 카메라 움직임 팁에 카메라 용어·장면 전환 이름 목록, 프로 캐릭터 시트 팁에 6면 턴어라운드 간단 버전.",
      "새 빈칸 16개에 예시 값을 넣어 비워 두고 복사해도 원본 예시가 나온다.",
    ],
    added: [
      "drive-editorial-model-test", "drive-render-sky-weather", "drive-ad-magazine-version", "drive-room-renovation-video",
      "drive-arch-joinery-detail", "drive-arch-model-sections", "drive-arch-plans-to-3d", "drive-arch-sketch-to-plan",
      "drive-arch-room-proposals", "drive-arch-furniture-layout", "drive-arch-render-to-elevation", "drive-video-recast-character",
      "drive-popup-menu-video", "drive-arch-image-prompt-blocks", "drive-rainy-duel-short-film", "drive-masterplan-to-aerial",
      "drive-model-material-mood", "drive-video-emotion-acting", "drive-maps-to-aerial", "drive-penthouse-interior",
      "drive-render-genuine-camera",
    ],
    removed: [],
    stats: { base: 92, drive: 147, tests: 61 },
  },
  {
    version: "1.10.1",
    date: "2026-12-03",
    title: "드라이브 동기화 — 건축 시각화 카드 3장",
    changes: [
      "드라이브 Prompt-lib에 새로 올라온 캡처 125장 중 최근 36장(11/03~11/16 게시물)을 동기화했다. 카드 3장, 건너뜀 33장, 나머지 89장은 대기.",
      "스케치업 화면을 DSLR 실사 사진으로: 모델 캡처의 구도·재질을 지키며 실내 건축 사진으로 바꾼다.",
      "렌더 이미지에 실제 카메라 느낌 입히기: Contax 필름 · Leica 안개 · GFX 호숫가 · Sony 저녁 실내 4가지 프리셋을 한 카드의 빈칸과 팁으로 합쳤다.",
      "영상 카메라 움직임 10가지 프리셋: 슬라이드·페디스털·추적·1인칭 걷기·초점 이동·돌리·틸트·타임랩스·회전과 카메라 설정 문장.",
      "새 카드의 빈칸에도 예시 값을 넣어(js/data-samples.js) 비워 두고 복사해도 원본 예시 그대로 나온다.",
    ],
    added: ["drive-sketchup-to-photo", "drive-render-camera-look", "drive-video-camera-moves"],
    removed: [],
    stats: { base: 92, drive: 126, tests: 61 },
  },
  {
    version: "1.10.0",
    date: "2026-12-03",
    title: "빈칸 기본 예시 값 — 그대로 딸깍해도 쓸 수 있게",
    changes: [
      "빈칸을 비워 두고 복사하면 [JSON 스키마] 같은 이름 대신 실제로 쓸 만한 예시 값이 들어간다. 채우는 순서: 직접 입력 → 카드 샘플 → 변수 이름 속 '_예_' 값.",
      "새 파일 js/data-samples.js: 예시가 없던 빈칸 163개(기본 카드 150 · 드라이브 카드 13)에 카드별 샘플을 썼다. 한 카드 안의 샘플은 같은 상황을 다루도록 맞췄다 (예: JSON 스키마와 명함 메모, 계약서와 등기부 요약).",
      "상세 창: 예시 값은 미리보기에서 파란 점선 밑줄로 표시하고, 입력칸에는 '예시: …'로 보인다. 빈칸 개수 옆에 '비워 두면 예시 값으로 복사' 안내.",
      "복사 알림이 '예시 값 N개 포함'을 알려 준다.",
      "기본 카드를 복제해 만든 내 카드는 원본 id(from)를 기억해 원본의 예시 값을 함께 쓴다.",
      "자가 점검 5개 추가 (56 → 61개): 모든 빈칸(534개)에 기본값 존재, 없는 카드·빈칸에 대한 샘플 금지, 채우는 순서, 복제 카드, 상세 창 미리보기.",
    ],
    added: [],
    removed: [],
    stats: { base: 92, drive: 123, tests: 61 },
  },
  {
    version: "1.9.0",
    date: "2026-12-03",
    title: "AI 개발사 공식 프롬프트 카드 14장",
    changes: [
      "Anthropic·OpenAI·Google이 자기 모델용으로 공개한 프롬프트 가이드와 자사 제품 지시를 기본 카드 14장으로 옮겼다 (Anthropic 5 · OpenAI 5 · Google 4). 근거 유형은 '공식 가이드'.",
      "Anthropic: 프롬프트 연결(chain prompts), 지시에 이유 붙이기, 테스트 맞추기 금지, 프론트엔드 최대치 요청, 작업 노트 남기기(컨텍스트 엔지니어링).",
      "OpenAI: GPT-4.1 가이드의 에이전트 3대 지시, GPT-5 가이드의 채점 기준 자기 성찰·탐색 예산, 추론 모델 프롬프트 원칙, 개발자 메시지 기본 틀.",
      "Google: Gemini 3 가이드의 '자료 먼저·제약은 끝에', 프롬프트 엔지니어링 백서의 '금지 대신 할 일'·'실험 기록표', 오픈소스 Gemini CLI 시스템 프롬프트의 핵심 원칙(기존 관례 따르기).",
      "기존 카드(PTCF, XML 태그, 명확한 지시, 프롬프트 개선, 인용 먼저, 탐색→계획→구현 등)와 겹치는 내용은 넣지 않았다. 모든 카드에 '개발사 공식' 태그와 회사 이름 태그가 있어 검색으로 모아 볼 수 있다.",
      "원문을 길게 베끼지 않고 한국어로 다시 썼다. 출처 링크는 각 회사 공식 문서.",
    ],
    added: [
      "anthropic-chain-prompts", "anthropic-explain-why", "anthropic-no-test-gaming", "anthropic-frontend-all-out", "anthropic-progress-notes",
      "openai-agent-reminders", "openai-rubric-first", "openai-context-budget", "openai-reasoning-simple", "openai-developer-message",
      "gemini-context-then-constraints", "google-instructions-over-constraints", "google-prompt-log", "gemini-cli-conventions",
    ],
    removed: [],
    stats: { base: 92, drive: 123, tests: 56 },
  },
  {
    version: "1.8.0",
    date: "2026-12-03",
    title: "릴리즈·기록 페이지",
    changes: [
      "새 페이지 log.html: 릴리즈 목록, 드라이브 동기화 기록(파일 → 카드), 작업 기록(업로드·폴더 변경·결정)을 한곳에서 본다.",
      "기록 원본을 js/releases.js로 옮겼다. CHANGELOG.md는 안내만 남겼다.",
      "update-manifest.ps1이 js/data-manifest.js도 만든다. 앱처럼 파일을 더블클릭해 열어도 동기화 기록이 보인다.",
      "manifest 파일마다 syncedAt(반영·건너뜀 처리한 날)과 folder(들어 있는 폴더)를 기록한다. 기록 페이지는 이 날짜로 '새로 추가된 기록'을 묶는다.",
      "자가 점검 '1-4. 기록' 6개와 기록 페이지 연기 테스트 1개를 추가했다 (49 → 56개). 최신 릴리즈 버전 = 앱 버전, 릴리즈의 카드 id가 실제로 있는지, manifest와 드라이브 카드가 맞는지 확인한다.",
      "앱 메뉴(⋯), 수록 기준 창, 자가 점검 페이지에 '릴리즈·기록' 링크를 추가했다. 바로가기 open-log.bat도 만들었다.",
    ],
    added: [],
    removed: [],
    stats: { base: 78, drive: 123, tests: 56 },
  },
  {
    version: "1.7.1",
    date: "2026-12-03",
    title: "메인 폴더 Prompt-lib · 인스타 캡처 첫 반영",
    changes: [
      "드라이브 메인 업로드 폴더를 Prompt-lib으로 바꿨다. 예전 AI_Prompt 폴더는 그 하위 폴더가 됐고, 파일 id가 같아 기록이 그대로 이어진다.",
      "인스타그램 캡처 10장으로 카드 6장을 만들었다: 건축 렌더 카메라 색보정 4장, 레퍼런스 3곳 섞어 웹사이트 만들기, 피부·화장만 살짝 화사하게.",
      "캐러셀 표지 4장은 건너뛰었다 (제목과 예시 이미지만 있음).",
      "잘린 프롬프트는 보이는 부분까지만 담았다. 홍보 문구는 지웠다.",
      "새 카드와 기존 카드 사이에 유사도 0.3 이상인 쌍이 없다.",
      "update-manifest.ps1을 powershell -File로 부르면 -Skip 여러 개가 첫 번째만 적용되는 문제를 찾았다. 앞으로는 &로 부른다.",
    ],
    added: ["drive-arch-grade-luminous-facade", "drive-arch-grade-earthen", "drive-arch-grade-frozen-motion", "drive-arch-grade-vaulted", "drive-reference-mix-site", "drive-subtle-skin-refresh"],
    removed: [],
    stats: { base: 78, drive: 123, tests: 49 },
  },
  {
    version: "1.7.0",
    date: "2026-12-02",
    title: "법률·계약 카드",
    changes: [
      "새 분류 '법률·계약'과 기본 카드 12장을 추가했다.",
      "근거: IRAC(Yu 외 2022), 법적 삼단논법(Jiang & Yang 2023), 법률 환각 연구(Dahl 외 2024, Magesh 외 2024), Better Call GPT(2024), Anthropic 법률 요약 가이드, 고용노동부·법무부 표준계약서, 한국소비자원.",
      "모든 법률 카드에 넣은 지시: 조문·판례를 지어내지 말 것, 원문을 인용할 것, 법률 자문이 아님을 밝힐 것.",
      "자가 점검 '법률 카드는 지어내기 금지 지시를 담음'을 추가했다.",
    ],
    added: ["legal-irac", "legal-syllogism", "legal-cite-check", "contract-risk-review", "contract-plain-summary", "contract-version-compare", "legal-fact-timeline", "lawyer-consult-prep", "employment-contract-check", "lease-contract-check", "demand-letter-draft", "legal-opposing-view"],
    removed: [],
    stats: { base: 78, drive: 117, tests: 49 },
  },
  {
    version: "1.6.0",
    date: "2026-12-02",
    title: "중복 배제 (내용 유사도)",
    changes: [
      "core.js에 내용 유사도 함수를 추가했다: 빈칸·문장부호·대소문자를 무시하고 3단어 묶음의 자카드 유사도를 잰다.",
      "자가 점검 '1-3. 중복 배제': 본문 유사도 0.6 이상인 카드 쌍이 있으면 실패한다.",
      "첫 검사에서 실제 중복 1쌍(0.715)을 찾았다. 같은 커피 광고 프롬프트가 PDF 두 개에 들어 있었다. 하나로 합쳤다.",
      "앱: 새 카드를 저장할 때 내용이 60% 이상 같은 카드가 있으면 알려 준다.",
      "성능: 카드 183장 전체 중복 검사 26.3ms (예산 150ms).",
    ],
    added: [],
    removed: ["drive-world-in-a-cup"],
    stats: { base: 66, drive: 117, tests: 48 },
  },
  {
    version: "1.5.0",
    date: "2026-12-02",
    title: "사용 옵션 · 크게 보기",
    changes: [
      "사용 옵션: 주제 바꾸기와 추가 지시. 이미지 카드에는 비율·크기 8종, 스타일 11종, Midjourney --ar, 글자 금지가 더 있다. 복사할 때 프롬프트 끝에 덧붙고 카드마다 저장된다 (dk.opts).",
      "크게 보기: 상세 창을 화면 가득 넓힌다. 상태는 dk.expand에 기억한다.",
      "자가 점검 36개에서 41개로 늘었다.",
    ],
    added: [],
    removed: [],
    stats: { base: 66, drive: 118, tests: 41 },
  },
  {
    version: "1.4.1",
    date: "2026-12-02",
    title: "베트남어·태국어 카드",
    changes: ["학습 카드 2장 추가. 근거는 베트남 교육부 Thông tư 17/2015와 출라롱꼰대학교 CU-TFL."],
    added: ["vi-tones-pronouns", "th-script-tones"],
    removed: [],
    stats: { base: 66, drive: 118, tests: 36 },
  },
  {
    version: "1.4.0",
    date: "2026-12-02",
    title: "외국어 학습 카드",
    changes: [
      "학습 카드 13장 추가: 공통·영어 8장, 일본어·중국어·스페인어·프랑스어·독일어 5장.",
      "초성 검색 테스트를 '필드 경계를 넘은 일치가 없는지' 검사하도록 고쳤다.",
    ],
    added: ["lang-level-plan", "en-conversation-feedback", "en-grammar-explain", "en-ielts-writing", "en-spaced-vocab", "en-graded-reading", "en-translate-compare", "en-fluency-432", "ja-jlpt-tutor", "zh-hsk-tones", "es-dele-practice", "fr-delf-writing", "de-case-drill"],
    removed: [],
    stats: { base: 64, drive: 118, tests: 36 },
  },
  {
    version: "1.3.0",
    date: "2026-12-02",
    title: "드라이브 이미지 프롬프트 전체 반영",
    changes: [
      "AI_Prompt 폴더 파일 100개 중 96개를 반영해 드라이브 카드 118장을 만들었다. 어느 파일이 어느 카드가 됐는지는 '드라이브 동기화' 탭에 있다.",
      "건너뜀 3 (중복), 대기 1 (투자 문서).",
      "drive/update-manifest.ps1을 추가했다.",
    ],
    added: [],
    removed: [],
    stats: { base: 51, drive: 118, tests: 36 },
  },
  {
    version: "1.2.0",
    date: "2026-12-02",
    title: "구글 드라이브 수집 (시험)",
    changes: [
      "근거 유형 '드라이브 수집'(drive)과 js/data-drive.js, drive/manifest.json, docs/DRIVE-SYNC.md를 추가했다.",
      "시험으로 파일 1개를 반영해 카드 1장을 만들었다.",
    ],
    added: ["drive-3d-earbud-poster"],
    removed: [],
    stats: { base: 51, drive: 1, tests: 36 },
  },
  {
    version: "1.1.0",
    date: "2026-12-02",
    title: "구조 완성 · 자가 점검",
    changes: [
      "순수 로직을 core.js(window.DK)로 분리하고 검색 색인을 캐시했다.",
      "tests.html 자가 점검 31개와 성능 예산을 도입했다.",
      "측정값: 기본 카드 검색 0.015ms, 5,000장 첫 색인 23ms, 5,000장 검색 2.2ms, 첫 렌더 2ms.",
      "실행 바로가기(.bat)와 문서(CLAUDE.md, ROADMAP.md)를 추가했다.",
    ],
    added: ["image-edit"],
    removed: [],
    stats: { base: 51, drive: 0, tests: 31 },
  },
  {
    version: "1.0.0",
    date: "2026-12-02",
    title: "첫 버전",
    changes: [
      "기본 카드 50장 (9개 분류, 4개 근거 유형, 모든 카드에 출처 링크).",
      "검색(초성 포함), 분류·근거 필터, 빈칸 채우기, 딸깍 복사, 즐겨찾기, 내 카드, 내보내기·가져오기.",
    ],
    added: [],
    removed: [],
    stats: { base: 50, drive: 0, tests: 0 },
  },
];

window.DDALKKAK_EVENTS = [
  {
    date: "2026-12-08",
    kind: "decision",
    what: "노트북에 Node.js LTS(v26.14.0, npm 11.21.3) 설치",
    where: "https://nodejs.org/",
    result: "ok",
    note: "winget 공식 패키지(OpenJS.NodeJS.LTS)로 nodejs.org의 MSI를 받아 설치하고 node -v·npm -v로 확인했다. 앱 자체는 여전히 설치·빌드 없이 동작해야 한다 — Node는 개발 보조 도구로만 쓴다.",
  },
  {
    date: "2026-12-07",
    kind: "upload",
    what: "GitHub 비공개 저장소에 딸깍사전 v1.12.0 업로드 (데스크탑 PC에서도 작업하려고)",
    where: "https://github.com/Super4osition/prompt-lib",
    result: "ok",
    note: "노트북에 Git·GitHub CLI를 설치하고 비공개 저장소를 만들어 올렸다. 저장소가 비공개이고 main 브랜치가 올라간 것을 확인했다. 데스크탑에서는 Git을 설치한 뒤 'gh repo clone Super4osition/prompt-lib'로 받는다.",
  },
  {
    date: "2026-12-03",
    kind: "sync",
    what: "대기 캡처 89장 모두 동기화 → 카드 21장, 건너뜀 68장, 대기 1개(Peter_Thiel 문서)",
    where: "구글 드라이브 Prompt-lib (9/21~11/03 게시물 캡처)",
    result: "ok",
    note: "건너뜀은 캐러셀 표지·결과 이미지 장, 같은 틀의 변형·프리셋(카드 빈칸·팁으로 합침), 글자를 읽을 수 없는 캡처 4장, 프롬프트 없는 글(명령어 소개·후기·스타일 이름 목록)이다. 잘린 프롬프트(인물 바꾸기, 분노 연기)는 보이는 데까지만 담고 팁에 적었다. 결투 단편의 애니메이션 캐릭터 이름은 일반 표현으로 바꿨다.",
  },
  {
    date: "2026-12-03",
    kind: "sync",
    what: "새 캡처 125장 발견, 최근 36장 동기화 → 카드 3장, 건너뜀 33장, 대기 89장",
    where: "구글 드라이브 Prompt-lib (오늘 06:31~06:38 업로드분)",
    result: "ok",
    note: "사용자 결정으로 최근 게시물부터 30장 안팎만 처리했다(게시물 단위로 끊어 36장). 건너뜀은 캐러셀 표지, 같은 틀의 프리셋(카드 빈칸·팁으로 합침), 포르투갈어 중복판, 프롬프트 없는 사진 보정 강좌·코스프레 화면이다. 나머지 89장(9/21~11/03 게시물)과 Peter_Thiel 문서는 대기로 남아 있다.",
  },
  {
    date: "2026-12-03",
    kind: "decision",
    what: "카드 썸네일(견본 이미지) 아이디어 폐기",
    where: "",
    result: "decided",
    note: "캡처 자르기, PDF 추출, 직접 생성 모두 검토했다. 너무 복잡하다고 판단해 지금 상태를 유지한다.",
  },
  {
    date: "2026-12-03",
    kind: "sync",
    what: "인스타 캡처 10장 동기화 → 카드 6장, 건너뜀 4장",
    where: "구글 드라이브 / Prompt-lib",
    result: "ok",
    note: "v1.7.1. 파일별 결과는 '드라이브 동기화' 탭에 있다.",
  },
  {
    date: "2026-12-03",
    kind: "folder",
    what: "메인 업로드 폴더를 Prompt-lib으로 지정",
    where: "https://drive.google.com/drive/folders/16gn3m3j9hYggC9AHdv_ey73b6CHfvy1y",
    result: "decided",
    note: "예전 AI_Prompt 폴더는 Prompt-lib 안의 하위 폴더로 옮겨졌다.",
  },
  {
    date: "2026-12-02",
    kind: "upload",
    what: "프로젝트 압축 파일 ddalkkak-prompt-lib_2026-12-02_v1.7.0.zip (200KB, 메모 포함)",
    where: "노트북 G:\\내 드라이브\\딸깍사전_작업폴더 (구글 드라이브 앱 동기화 폴더)",
    result: "fail",
    note: "노트북 폴더에는 있지만 클라우드 드라이브에는 올라가지 않았다 (12-02, 12-03 두 번 확인). 사용자 결정으로 다시 올리지 않았다.",
  },
  {
    date: "2026-12-02",
    kind: "decision",
    what: "인스타그램 프롬프트는 사용자가 드라이브 폴더에 저장하고, Claude가 동기화 때 카드로 만든다",
    where: "",
    result: "decided",
    note: "인스타는 로그인이 필요하고 약관상 자동 수집이 금지라 직접 크롤링하지 않는다.",
  },
  {
    date: "2026-12-02",
    kind: "sync",
    what: "AI_Prompt 폴더 100개 파일 동기화 → 반영 96, 건너뜀 3, 대기 1",
    where: "구글 드라이브 / AI_Prompt",
    result: "ok",
    note: "v1.2.0 시험 1개, v1.3.0 나머지.",
  },
];
