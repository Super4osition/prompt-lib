# source 폴더 → 딸깍사전 동기화 절차

원본: 이 PC의 **`source`** 폴더 (`D:\Clause_ai\prompt-lib\source`), 2026-12-20부터.
- **새 자료 넣는 곳: `source\input`** (`D:\Clause_ai\prompt-lib\source\input`, 2026-12-21 사용자 결정). 동기화 때 카드로 만들거나 건너뛴 파일은 `source`로 옮긴다. 그래서 `input`에는 아직 처리하지 않은 파일만 남는다.
- `source`(바로 아래)는 처리를 마친 원본 보관함이다. `input` 말고는 하위 폴더를 만들지 않는다.
- 예전 구글 드라이브(Prompt-lib, 하위 AI_Prompt) 파일 241개를 그대로 옮겨 두었다. 이 파일들의 manifest 키는 드라이브 fileId 그대로이고, `folder`는 예전 드라이브 폴더 이름이다.
- 새 자료(인스타 캡처·PDF·메모)의 manifest 키는 `local:<파일 이름>`, `folder`는 `"source"`다 (`input`에서 옮긴 뒤 위치 기준). 파일 이름이 `source`에 이미 있는 이름과 겹치면 옮기기 전에 뒤에 `(2)`처럼 번호를 붙이고, 바꾼 이름으로 기록한다.
- 원본 파일은 이 PC에만 둔다. `.gitignore`가 `source/`를 빼므로 GitHub에는 `source/README.md`만 올라간다 (2026-12-20 사용자 결정).
- 처리했는지의 기준은 `drive/manifest.json`이다. 폴더 위치(`input`이면 미처리)는 사람이 보기 편하게 맞춰 두는 표시다. 둘이 다르면 manifest를 따른다. 파일 이름·위치 규칙은 `source/README.md`.
결과: `js/data-drive.js` (앱이 읽는 카드) + `drive/manifest.json` (동기화 기록)

사용자가 "동기화해줘"(또는 예전처럼 "드라이브 동기화해줘")라고 하면 Claude가 아래 순서로 진행한다.
앱 자체는 원본 폴더를 읽지 않는다 (오프라인 유지).

## 1. 변경 찾기

1. `source\input` 폴더의 파일 목록을 본다. `input`이 비어 있더라도 `source` 바로 아래에 manifest에 없는 파일이 있으면 함께 새 자료로 다룬다 (예전 방식으로 넣은 파일).
2. `drive/manifest.json`과 비교한다. 파일은 manifest의 `title`로 맞춘다 (예전 드라이브 파일 중 이름이 바뀐 3개는 `source/README.md` 참고).
   - **새 파일**: manifest에 없음 → 키 `local:<파일 이름>`, `title`(파일 이름), `mimeType`, `modifiedTime`(파일 수정 시각, UTC `YYYY-MM-DDTHH:MM:SS.000Z`), `status: "pending"`, `folder: "source"`로 먼저 넣는다. 스크립트는 manifest에 없는 fileId를 거부한다.
   - **바뀐 파일**: 수정 시각이 manifest `modifiedTime`과 다름 → `pending`으로 되돌림 (기존 카드는 다시 만들 때 덮어씀). 예전 드라이브 파일은 옮기면서 수정 시각이 바뀌었으니 비교하지 않는다.
   - **사라진 파일**: 폴더에 없음 → `removed`로 표시하고 **카드는 지우지 않는다**. 사용자에게 목록을 보여주고 확인을 받은 뒤 삭제.
3. 파일 내용을 읽는다.
   - 이미지 캡처는 직접 보고 글자를 옮긴다. 캐러셀은 표지 장(제목·예시 이미지)과 프롬프트 장이 번갈아 나오니, 표지는 `skipped`로 두고 `note`에 프롬프트가 든 카드를 적는다.
   - 프롬프트가 잘린 캡처(전문은 댓글·DM 요청 방식)는 보이는 부분까지만 쓰고, 잘렸다는 사실을 `tip`에 적는다. 뒷부분을 지어내지 않는다.

## 2. 카드 만들기 (pending 파일)

한 번에 처리할 양은 사용자와 정한다 (기본 10개씩). 파일마다:

1. 내용을 읽는다 (PDF·문서·이미지).
2. 프롬프트가 아닌 파일(가이드 설명만 있음, 읽을 수 없음)은 `skipped`, `note`에 이유.
3. 카드로 바꾼다.
   - `id`: `drive-` + 영문 요약 (예: `drive-3d-earbud-poster`)
   - `title`: 한글 제목, `en`: 원래 제목
   - `cat`: 기존 9개 분류 중 하나. 맞는 게 없으면 새 분류를 만들기 전에 사용자에게 묻는다.
   - `type: "drive"`, `sources`: 인터넷에서 찾은 공개 출처만 (없으면 `[]`). 드라이브 파일·캡처 같은 내부 업로드 링크는 넣지 않는다. 원본 추적은 `drive`: `{ fileId, title, modifiedTime }`로 한다 (fileId는 manifest 키).
   - **변형만 다른 여러 버전**(남/여, 색상만 다름)은 `{{변수_예_값}}`으로 합쳐 카드 1장으로. 합친 사실은 `tip`에 적는다.
   - 이미지 프롬프트 본문은 **영어 그대로** 둔다 (이미지 모델이 영어에서 더 정확). 설명·팁은 한국어.
   - 한 파일에 서로 다른 프롬프트가 여럿이면 카드를 여러 장 만든다.
   - 실제 상표·캐릭터·스튜디오 이름은 일반 표현으로, 실존 인물 이름은 빈칸이나 업로드 사진 기준으로 바꾼다. 홍보 문구·할인 코드·제휴 링크는 지운다.
   - 빈칸에는 가능한 한 `{{이름_예_값}}`으로 바로 쓸 수 있는 기본값을 넣는다. `_예_`가 없는 빈칸은 `js/data-samples.js`에 샘플을 적는다 (비워 두고 복사해도 의미 있는 결과가 나오게, 자가 점검이 확인).
   - `drive: { fileId: "…", title: "…", modifiedTime: "…" }`는 **문자열만** 쓴다. `modifiedTime`은 manifest 값을 그대로 복사한다.
4. 같은 내용의 파일은 `skipped`로 두고 `note`에 어느 카드와 같은지 적는다.
   - 파일 이름이 달라도 본문이 같을 수 있다. 카드를 만들고 나면 `tests.html`의 **1-3. 중복 배제** 검사(내용 유사도 ≥ 0.6)가 잡아낸다.
   - 걸리면 더 완전한 카드 하나만 남기고, 다른 쪽에만 있던 빈칸·문구는 남는 카드로 옮긴다. 합친 사실은 `tip`에 적는다.
   - 둘 다 둘 이유가 있으면 `js/tests.js`의 `DUP_ALLOW`에 `"id1|id2"`로 적는다.
5. manifest 상태(`imported`·`cards`)는 손으로 고치지 않고 아래 스크립트로 맞춘다.
6. 처리한 파일(`imported`·`skipped`)을 `source\input`에서 `source`로 옮긴다. `pending`으로 남긴 파일은 `input`에 그대로 둔다.

## 3. 마무리

1. 기록 갱신 스크립트 실행 (카드 기준으로 manifest 상태·`lastSync`·`totalFiles`·`importedFiles`를 맞춘다):

   ```powershell
   & .\drive\update-manifest.ps1 -Skip @("<fileId>=<이유>", "<fileId>=<이유>")
   ```

   - PowerShell 안에서 `&`로 바로 부른다. `powershell -File …`로 부르면 `-Skip`에 여러 개를 줘도 하나로 뭉쳐 첫 번째만 적용된다 (2026-12-03 확인).
   - 실행이 막히면 먼저 `Set-ExecutionPolicy -Scope Process Bypass`를 실행한다.
   - PowerShell이 없는 셸(Claude의 Linux 작업 공간 등)에서는 스크립트가 하는 일을 똑같이 손으로 맞춘다: manifest 항목의 `status`·`cards`·`note`·`syncedAt`, `lastSync`, `js/data-manifest.js` 다시 만들기, `js/data-drive.js`의 `totalFiles`·`importedFiles`·`lastSync`. 다음에 Windows에서 스크립트를 한 번 돌려 결과가 같은지 확인한다.

   - 카드가 있는 파일은 `imported`, `-Skip`으로 준 파일은 `skipped`가 된다. 카드가 지워진 파일은 `pending`으로 돌아간다.
   - 이미 `skipped`인 파일은 그대로 둔다.
   - 카드의 `modifiedTime`이 manifest와 다르거나 `drive` 형식이 깨졌으면 멈춘다. 고친 뒤 다시 실행한다.
   - 스크립트는 바뀐 파일의 `syncedAt`을 오늘로 적고 `js/data-manifest.js`를 다시 만든다. `log.html`의 '드라이브 동기화' 탭에서 오늘 묶음이 '새로 추가된 기록'으로 보인다.
2. `tests.html` 실행 → 전부 통과해야 완료. 드라이브 카드 규칙, 중복, 파일 수, manifest와 카드 일치를 검사한다.
3. `js/releases.js`에 기록한다.
   - 버전을 올렸으면 `DDALKKAK_RELEASES` 맨 위에 추가하고, `added`에 새 카드 id를 적는다.
   - `DDALKKAK_EVENTS`에 `kind: "sync"` 한 줄을 남긴다. 무엇을 몇 개 반영했는지와 결과를 적는다.

## 인스타그램 프롬프트 모으기 (사용자 → source 폴더)

인스타그램은 로그인이 필요하고 약관상 자동 대량 수집이 금지라 Claude가 직접 긁어 오지 않는다. 마음에 드는 게시물을 본 사람이 `source\input` 폴더에 넣으면, 다음 동기화 때 카드가 된다.

- **넣는 것**: 아래 중 하나면 된다.
  - 프롬프트 글이 보이는 캡처(여러 장이면 한 번에)
  - 게시자가 배포한 PDF
  - 캡션을 복사해 붙인 구글 문서·메모
- **같이 남기면 좋은 것**:
  - 결과 이미지 캡처 1장: 카드 설명을 쓸 때 참고한다.
  - 게시물 주소: 출처 메모로 남긴다.
- **한 파일에 프롬프트 하나**가 가장 좋다. 여러 개면 카드를 여러 장으로 나눈다.
- **파일 이름**은 무엇이든 괜찮다. 중복은 파일 이름이 아니라 본문 유사도로 거른다.
- **이미 있는 프롬프트인지 몰라도 그냥 넣는다.** 동기화 때 기존 카드와 같으면 `skipped`가 되고, 어느 카드와 같은지 `note`에 남는다.
- 앱의 '+ 새 카드'로 직접 넣어도 된다. 저장 전에 내용이 60% 이상 같은 카드가 있으면 알려 준다.

## 상태 값 (manifest)

| status | 의미 |
|---|---|
| `pending` | 아직 카드로 만들지 않음 (새 파일·바뀐 파일) |
| `imported` | 카드로 반영됨, `cards`에 카드 id |
| `skipped` | 프롬프트가 아니거나 읽을 수 없음, `note`에 이유 |
| `removed` | source 폴더에서 사라짐, 카드 삭제는 사용자 확인 후 |

## 검증된 카드로 승격

드라이브 카드를 써 보고 효과가 확인되면, 출처 근거(논문·공식 가이드 등)를 붙여 `js/data.js`로 옮기고 `type`을 바꾼다. 원본 추적이 끊기므로 manifest의 `note`에 "승격: <새 id>"를 남긴다.
