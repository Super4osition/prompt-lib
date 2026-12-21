# 딸깍사전 — 작업 안내

검증된 프롬프트를 카드로 모아 검색·채우기·복사하는 **오프라인 로컬 앱**.
현재 단계: **1차 — 로컬 운영 · 점진적 테스트/성능 개선 · 구조 완성.** 배포는 그 다음이며 대상은 미정이다. 사용자가 단계를 넘기기 전에는 배포 작업을 하지 않는다.

## 원칙

1. **설치·빌드·인터넷 없이** `index.html` 더블클릭으로 동작해야 한다. 외부 CDN, npm 패키지, 빌드 단계를 넣지 않는다.
2. **바꾸면 점검한다.** 변경 후 `tests.html`이 전부 통과해야 끝난 것이다. 새 기능에는 `js/tests.js`에 테스트를 추가한다.
3. **성능은 숫자로.** `js/tests.js`의 `BUDGET`이 기준이다. 개선하면 예산을 낮춰 기준을 올리고 `js/releases.js`에 측정값을 남긴다.
5. **한 일은 기록 페이지에 남긴다.** 사용자가 `log.html`에서 무엇이 언제 어디에 반영됐는지 확인한다.
   - 버전을 올리면 `js/releases.js`의 `DDALKKAK_RELEASES` 맨 위에 항목을 추가한다 (`added`·`removed`에 카드 id).
   - 프로젝트 밖의 일(자료 업로드, 폴더 변경, 사용자 결정)은 `DDALKKAK_EVENTS` 맨 위에 추가한다.
   - `result: "ok"`는 실제 위치에서 직접 확인했을 때만 쓴다. 확인 전이면 `check`, 안 됐으면 `fail`.
4. **카드는 근거가 있어야 한다.** 기본 카드는 논문·공식 가이드·커뮤니티 검증·고전 방법론 중 하나 이상의 https 출처가 필요하다 (`DK.validateCard`가 검사).

## 구조

```
index.html        화면 뼈대
css/style.css     스타일 (라이트/다크 자동)
js/data.js        기본 카드 데이터 (분류, 근거 유형, 카드 목록)
js/data-drive.js  원본 자료(source 폴더, 예전 구글 드라이브 파일 포함)에서 수집한 카드 (type "drive")
js/data-samples.js  빈칸 기본 예시 값 {카드id: {변수: 샘플}} — 비워 두고 복사해도 쓸 수 있게. 새 카드의 `_예_` 없는 빈칸은 여기 샘플 필수 (자가 점검이 확인)
drive/manifest.json  원본 동기화 기록 (파일별 상태·수정 시각·만든 카드·처리 날짜·폴더)
drive/update-manifest.ps1  카드 기준으로 manifest를 맞추고 js/data-manifest.js를 만든다
js/data-manifest.js  manifest 사본 (자동 생성, 손으로 고치지 않음 — log.html·tests.html이 읽음)
js/releases.js    릴리즈 기록(DDALKKAK_RELEASES)·작업 기록(DDALKKAK_EVENTS) — 변경 기록의 원본
log.html          릴리즈·기록 페이지 (js/log.js): 릴리즈 / 드라이브 동기화 / 작업 기록 탭
js/core.js        순수 로직: 초성·변수·검색 색인·필터·정렬·검증 → window.DK
js/app.js         화면 로직: 렌더링·상세·편집기·저장(localStorage)·가져오기/내보내기
tests.html        자가 점검 페이지 (js/tests.js)
js/tests.js       데이터 검사 · 로직 테스트 · 성능 측정 · 화면 연기 테스트
serve.ps1         (선택) PowerShell 로컬 서버 http://localhost:8765/
open-app.bat      앱 열기
run-tests.bat     자가 점검 열기
open-log.bat      릴리즈·기록 페이지 열기
open-server.bat   로컬 서버 + 앱 + 점검 한 번에
docs/ROADMAP.md   단계별 개선 계획
CHANGELOG.md      안내만 (기록은 js/releases.js)
```

로드 순서:
- 앱: `data.js → data-drive.js → data-samples.js → core.js → app.js`
- tests.html: `data.js → data-drive.js → data-samples.js → data-manifest.js → releases.js → core.js → tests.js`
- log.html: `data.js → data-drive.js → data-samples.js → data-manifest.js → releases.js → core.js → log.js`

**원본 자료**: 카드 원본은 `source/`에 둔다 (2026-12-20부터, 구글 드라이브 대신). 새 자료는 `source/input/`에 넣고, 동기화로 처리한 뒤 `source/`로 옮긴다 (2026-12-21). 원본 파일은 이 PC에만 두고 GitHub에는 올리지 않는다 (`.gitignore`).
**동기화**: 사용자가 "동기화해줘"·"드라이브 동기화해줘"라고 하면 `docs/DRIVE-SYNC.md` 절차를 따른다.
로직을 추가할 때는 DOM과 무관한 부분을 `core.js`에 두어 테스트할 수 있게 한다.

## 저장소 키 (localStorage)

| 키 | 내용 |
|---|---|
| `dk.fav` | 즐겨찾기 id 배열 |
| `dk.custom` | 내 카드 배열 (`type: "mine"`, id는 `mine-` 접두사) |
| `dk.uses` | `{id: 복사 횟수}` |
| `dk.vars` | `{id: {변수: 입력값}}` |
| `dk.opts` | `{id: {topic, ratio, style, tool, noText, extra}}` 사용 옵션 (복사할 때 끝에 덧붙음, `DK.applyOptions`) |
| `dk.expand` | 상세 창 '크게 보기' 상태 (true/false) |

키 형식을 바꾸면 기존 사용자 데이터가 사라지지 않게 변환 코드를 넣는다.

## 버전

아래를 함께 올린다. `?v=` 쿼리는 브라우저 캐시를 무효화한다.
- `js/core.js`의 `VERSION`
- `index.html`·`tests.html`·`log.html`의 `?v=` 쿼리
- `js/releases.js` 맨 위 항목

자가 점검이 최신 릴리즈와 앱 버전이 같은지 확인한다.

## 점검 방법

- 빠르게: `run-tests.bat` (파일로 열면 4번 화면 연기 테스트는 "건너뜀"으로 표시 — 정상)
- 전체: `open-server.bat` 후 http://localhost:8765/tests.html
- 이 PC(노트북)에는 python이 없다. 도구가 필요하면 먼저 사용자에게 묻는다. git·GitHub CLI(gh)는 2026-12-07, Node.js LTS(v26.14.0)는 2026-12-08에 설치했다. Node는 개발 보조용이며 앱에 npm 패키지·빌드를 넣지 않는다는 원칙 1은 그대로다. 데스크탑 PC는 따로 확인한다.

## GitHub (두 PC 작업)

- 저장소: https://github.com/Super4osition/prompt-lib (**비공개** — 인스타그램 등에서 모은 프롬프트가 있어 공개하지 않는다)
- 작업 시작 전 `git pull`, 끝나면 커밋 후 `git push`. 다른 PC에서 고친 내용과 섞이지 않게 한다.
- **PR 없이 main에 바로 올린다** (2026-12-21 사용자 결정). 자가 점검(`tests.html`)이 전부 통과한 뒤에만 커밋·push한다. 통과하지 못하면 올리지 않고 사용자에게 알린다.
- 커밋 메시지는 한국어로, 버전을 올렸으면 버전을 적는다.
- `.claude/settings.local.json` 등 개인 설정은 `.gitignore`로 뺀다.
