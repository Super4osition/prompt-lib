/* 딸깍사전 자가 점검 — tests.html을 열면 자동 실행된다. 인터넷 불필요.
 *
 * 섹션
 *   1. 데이터 검사   : 기본 카드가 수록 규칙(필수 항목, 출처, 변수 문법, id 중복)을 지키는지
 *   2. 로직 테스트   : core.js 함수(초성, 변수, 검색, 정렬, 필터)
 *   3. 성능 측정     : 검색 속도와 대량 카드(5,000장) 상황, 예산 초과 시 실패
 *   4. 화면 연기 테스트 : index.html을 숨은 iframe으로 띄워 실제 화면이 그려지는지
 *
 * 새 기능을 만들면 여기에 test(...)를 하나 추가한다.
 */
(() => {
  "use strict";
  const DK = window.DK;
  const CATS = window.DDALKKAK_CATEGORIES;
  const TYPES = window.DDALKKAK_SOURCE_TYPES;
  const DATA = window.DDALKKAK_PROMPTS;
  const DRIVE = window.DDALKKAK_DRIVE || { prompts: [] };
  const ALL = [...DATA, ...DRIVE.prompts];
  const CAT_LABEL = Object.fromEntries(CATS.map((c) => [c.key, c.label]));

  /* 성능 예산(ms). 개선 작업 때 숫자를 낮춰 가며 기준을 올린다. */
  const BUDGET = {
    search50: 2,      // 기본 카드 전체를 한 번 검색
    search5k: 40,     // 5,000장에서 한 번 검색(색인 생성 후)
    index5k: 400,     // 5,000장 첫 색인 생성
    boot: 150,        // 앱 첫 화면 렌더
    dupAll: 150,      // 기본 + 드라이브 카드 전체 쌍 중복 검사
  };

  let sections, current;
  const section = (title) => { current = { title, items: [] }; sections.push(current); };
  const results = [];

  class Skip extends Error {}
  const skip = (why) => { throw new Skip(why); };

  function eq(a, b, msg) {
    const A = JSON.stringify(a), B = JSON.stringify(b);
    if (A !== B) throw new Error(`${msg ? msg + "\n" : ""}기대: ${B}\n실제: ${A}`);
  }
  function ok(v, msg) { if (!v) throw new Error(msg || "참이어야 함"); }

  const queue = [];
  const test = (name, fn) => queue.push({ sec: current, name, fn });

  function time(fn, repeat = 1) {
    const t0 = performance.now();
    for (let i = 0; i < repeat; i++) fn();
    return (performance.now() - t0) / repeat;
  }

  function define() {
    sections = [];

    /* 1. 데이터 검사 */
    section("1. 데이터 검사");
    test(`기본 카드 ${DATA.length}장 로드`, () => ok(DATA.length >= 50, `50장 이상이어야 함 (현재 ${DATA.length})`));
    test("id 중복 없음", () => {
      const seen = new Set(), dup = [];
      DATA.forEach((p) => (seen.has(p.id) ? dup.push(p.id) : seen.add(p.id)));
      eq(dup, [], "중복 id");
    });
    test("제목 중복 없음", () => {
      const seen = new Set(), dup = [];
      DATA.forEach((p) => (seen.has(p.title) ? dup.push(p.title) : seen.add(p.title)));
      eq(dup, [], "중복 제목");
    });
    test("모든 카드가 수록 규칙 통과 (필수 항목·분류·근거·https 출처·{{ }} 짝)", () => {
      const bad = DATA.map((p) => ({ id: p.id, e: DK.validateCard(p, CATS, TYPES) })).filter((x) => x.e.length);
      if (bad.length) throw new Error(bad.map((x) => `${x.id}: ${x.e.join(", ")}`).join("\n"));
    });
    test("모든 분류에 카드가 3장 이상", () => {
      const thin = CATS.filter((c) => DATA.filter((p) => p.cat === c.key).length < 3).map((c) => c.label);
      eq(thin, [], "카드가 부족한 분류");
    });
    test("모든 카드에 태그 2개 이상", () => {
      eq(DATA.filter((p) => (p.tags || []).length < 2).map((p) => p.id), []);
    });
    test("변수 이름에 공백·특수문자 없음 (밑줄 사용)", () => {
      const bad = [];
      DATA.forEach((p) => DK.varsOf(p.prompt).forEach((v) => { if (/[\s{}|]/.test(v)) bad.push(`${p.id}: ${v}`); }));
      eq(bad, []);
    });

    test("법률 카드는 지어내기 금지 지시를 담음 (환각 위험이 큰 분야)", () => {
      const NO_FAB = /지어내|지어낸|확인 필요|원문에 없는|확인되지 않은|근거 조항이 없는/;
      const legal = DATA.filter((p) => p.cat === "legal");
      ok(legal.length >= 3, `법률 카드 ${legal.length}장`);
      eq(legal.filter((p) => !NO_FAB.test(p.prompt)).map((p) => p.id), []);
    });

    /* 빈칸 기본 샘플 (js/data-samples.js) — 비워 두고 복사해도 의미 있는 결과가 나오게 */
    const SAMPLES = window.DDALKKAK_SAMPLES || {};
    test("빈칸 샘플: 없는 카드·없는 빈칸에 대한 샘플 없음", () => {
      const byId = Object.fromEntries(ALL.map((p) => [p.id, p]));
      const bad = [];
      for (const [id, vars] of Object.entries(SAMPLES)) {
        if (!byId[id]) { bad.push(`없는 카드: ${id}`); continue; }
        const vs = new Set(DK.varsOf(byId[id].prompt));
        Object.keys(vars).forEach((v) => { if (!vs.has(v)) bad.push(`${id}: 없는 빈칸 ${v}`); });
      }
      eq(bad, []);
    });
    test("빈칸 샘플: 기본·드라이브 카드의 모든 빈칸에 기본값 있음 (그대로 복사해도 쓸 수 있게)", () => {
      const miss = [];
      let n = 0;
      ALL.forEach((p) => {
        const d = DK.defaultsOf(p);
        DK.varsOf(p.prompt).forEach((v) => { n++; if (!d[v]) miss.push(`${p.id}: ${v}`); });
      });
      if (miss.length) throw new Error(`기본값 없는 빈칸 ${miss.length}개 (js/data-samples.js에 추가)\n${miss.join("\n")}`);
      return `빈칸 ${n}개`;
    });

    /* 1-2. 드라이브 수집 카드 */
    section(`1-2. 드라이브 수집 카드 (${DRIVE.prompts.length}장)`);
    test("드라이브 카드가 수록 규칙 통과", () => {
      const bad = DRIVE.prompts.map((p) => ({ id: p.id, e: DK.validateCard(p, CATS, TYPES) })).filter((x) => x.e.length);
      if (bad.length) throw new Error(bad.map((x) => `${x.id}: ${x.e.join(", ")}`).join("\n"));
    });
    test("형식: id는 drive- 로 시작, type은 drive, 원본 fileId 있음", () => {
      const bad = DRIVE.prompts.filter((p) => !/^drive-/.test(p.id) || p.type !== "drive" || !(p.drive && p.drive.fileId));
      eq(bad.map((p) => p.id), []);
    });
    test("출처: 내부 업로드 자료(구글 드라이브) 링크가 카드 출처에 없음", () => {
      const bad = ALL.filter((p) => (p.sources || []).some((s) => /drive\.google\.com|docs\.google\.com/.test(s.url || "")));
      eq(bad.map((p) => p.id), []);
    });
    test("링크: 앱 폴더 정보·작업 기록에 구글 드라이브 링크 없음", () => {
      const re = /drive\.google\.com|docs\.google\.com/;
      ok(!re.test((DRIVE.folder && DRIVE.folder.url) || ""), "DDALKKAK_DRIVE.folder.url");
      eq((window.DDALKKAK_EVENTS || []).filter((e) => re.test(e.where || "")).map((e) => e.what), []);
    });
    test("기본 카드와 id·제목이 겹치지 않음", () => {
      const ids = new Set(DATA.map((p) => p.id)), titles = new Set(DATA.map((p) => p.title));
      eq(DRIVE.prompts.filter((p) => ids.has(p.id) || titles.has(p.title)).map((p) => p.id), []);
    });
    test("드라이브 카드끼리 id 중복 없음", () => {
      const seen = new Set(), dup = [];
      DRIVE.prompts.forEach((p) => (seen.has(p.id) ? dup.push(p.id) : seen.add(p.id)));
      eq(dup, []);
    });
    test("반영 파일 수 ≤ 전체 파일 수, 원본 파일 수와 일치", () => {
      const files = new Set(DRIVE.prompts.map((p) => p.drive.fileId));
      ok(DRIVE.importedFiles <= DRIVE.totalFiles, "반영 > 전체");
      eq(files.size, DRIVE.importedFiles, "카드의 원본 파일 수");
    });

    /* 1-3. 중복 배제 — 기본·드라이브 카드 전체에서 본문이 거의 같은 카드 쌍을 찾는다.
     * 같은 프롬프트에 빈칸 이름·대소문자·문장 몇 개만 다른 경우 0.7 안팎이 나온다(실측 0.715).
     * 일부러 둘 다 두는 쌍은 DUP_ALLOW에 "id1|id2"로 적는다. */
    const DUP_LIMIT = 0.6;
    const DUP_ALLOW = new Set([]);
    section(`1-3. 중복 배제 (전체 ${ALL.length}장, 내용 유사도 ≥ ${DUP_LIMIT})`);
    test("본문이 거의 같은 카드 없음", () => {
      const hit = DK.nearDuplicates(ALL, DUP_LIMIT).filter((d) => !DUP_ALLOW.has(`${d.a}|${d.b}`) && !DUP_ALLOW.has(`${d.b}|${d.a}`));
      if (hit.length) throw new Error(hit.map((d) => `${d.a} ↔ ${d.b}: ${d.score}`).join("\n"));
      const top = DK.nearDuplicates(ALL, 0.3)[0];
      return top ? `가장 비슷한 쌍 ${top.score}` : "";
    });
    test("제목이 같은 카드 없음 (기본 + 드라이브)", () => {
      const seen = new Set(), dup = [];
      ALL.forEach((p) => (seen.has(p.title) ? dup.push(p.title) : seen.add(p.title)));
      eq(dup, []);
    });

    /* 1-4. 기록 (log.html이 보여 주는 데이터가 실제와 맞는지) */
    const RELEASES = window.DDALKKAK_RELEASES || [];
    const EVENTS = window.DDALKKAK_EVENTS || [];
    const MAN = window.DDALKKAK_MANIFEST;
    const ALL_IDS = new Set(ALL.map((p) => p.id));
    const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
    const verNum = (v) => v.split(".").map(Number).reduce((a, n) => a * 1000 + n, 0);
    section("1-4. 기록 (릴리즈·드라이브 동기화·작업 기록)");
    test("최신 릴리즈 버전 = 앱 버전 (버전을 올리면 js/releases.js 맨 위에 기록)", () => {
      ok(RELEASES.length, "릴리즈 기록 없음");
      eq(RELEASES[0].version, DK.VERSION);
    });
    test("릴리즈: 새 버전이 위, 날짜 형식, 제목·내용 있음", () => {
      const bad = RELEASES.filter((r, i) => !DATE_RE.test(r.date) || !r.title || !(r.changes || []).length
        || (i && verNum(RELEASES[i - 1].version) <= verNum(r.version)));
      eq(bad.map((r) => r.version), []);
    });
    test("릴리즈의 새 카드는 지금 있고, 지운 카드는 지금 없음", () => {
      const removedLater = new Set(RELEASES.flatMap((r) => r.removed || []));
      const missing = RELEASES.flatMap((r) => (r.added || []).filter((id) => !ALL_IDS.has(id) && !removedLater.has(id)).map((id) => `${r.version}: ${id}`));
      const still = RELEASES.flatMap((r) => (r.removed || []).filter((id) => ALL_IDS.has(id)).map((id) => `${r.version}: ${id}`));
      eq([...missing, ...still], []);
    });
    test("작업 기록: 날짜·종류·내용·결과 형식", () => {
      const KINDS = ["upload", "folder", "sync", "decision"], RES = ["ok", "fail", "check", "decided"];
      eq(EVENTS.filter((e) => !DATE_RE.test(e.date) || !KINDS.includes(e.kind) || !e.what || !RES.includes(e.result)).map((e) => e.what || "?"), []);
    });
    test("동기화 기록(data-manifest.js)이 드라이브 카드와 맞음", () => {
      ok(MAN && MAN.files, "js/data-manifest.js 없음 — drive/update-manifest.ps1 실행");
      const files = Object.entries(MAN.files);
      eq(files.length, DRIVE.totalFiles, "파일 수");
      eq(files.filter(([, f]) => f.status === "imported").length, DRIVE.importedFiles, "반영 파일 수");
      const listed = new Set(files.flatMap(([, f]) => f.cards || []));
      const errs = [];
      DRIVE.prompts.forEach((p) => {
        const f = MAN.files[p.drive.fileId];
        if (!f) errs.push(`${p.id}: manifest에 원본 없음`);
        else if (f.status !== "imported" || !listed.has(p.id)) errs.push(`${p.id}: manifest에 반영으로 기록 안 됨`);
      });
      listed.forEach((id) => { if (!ALL_IDS.has(id)) errs.push(`manifest의 카드 ${id}가 없음`); });
      eq(errs, []);
    });
    test("동기화 기록: source 폴더에 새로 넣은 파일(local:)은 이름이 키와 같고 폴더가 source", () => {
      const bad = Object.entries(MAN.files).filter(([k]) => k.startsWith("local:")).filter(([k, f]) => f.title !== k.slice(6) || f.folder !== "source");
      eq(bad.map(([k]) => k), []);
    });
    test("동기화 기록: 원본 폴더 정보에 구글 드라이브 링크 없음", () => {
      ok(!/drive\.google\.com|docs\.google\.com/.test(JSON.stringify(MAN.folder || {})), "manifest folder");
    });
    test("동기화 기록: 처리한 파일은 처리 날짜(syncedAt)·폴더가 있음", () => {
      const bad = Object.entries(MAN.files).filter(([, f]) => !f.folder || (f.status !== "pending" && !DATE_RE.test(f.syncedAt || "")));
      eq(bad.map(([, f]) => f.title), []);
    });

    /* 2. 로직 테스트 */
    section("2. 로직 테스트 (core.js)");
    test("유사도: 빈칸 이름·대소문자·문장부호 차이는 무시", () => {
      const a = "Make a poster of {{브랜드}} coffee, with soft light and a tiny forest inside the cup.";
      const b = "make a poster of {{가게_이름_예_X}} COFFEE with soft light — and a tiny forest inside the cup!";
      eq(DK.similarity(a, b), 1);
    });
    test("유사도: 전혀 다른 글은 0, 일부 겹치면 그 사이", () => {
      eq(DK.similarity("요약해 주세요 세 줄로 짧게", "코드 리뷰 보안 취약점 찾아 주세요"), 0);
      const s = DK.similarity("one two three four five six", "one two three four seven eight");
      ok(s > 0 && s < 1, String(s));
    });
    test("중복 찾기: 거의 같은 쌍만, 높은 순으로", () => {
      const base = "a b c d e f g h i j k l m n o p q r s t";
      const cards = [
        { id: "x", prompt: base },
        { id: "y", prompt: base + " u" },
        { id: "z", prompt: "전혀 다른 내용의 프롬프트 입니다 정말로" },
      ];
      const r = DK.nearDuplicates(cards, 0.8);
      eq(r.map((d) => `${d.a}|${d.b}`), ["x|y"]);
      ok(r[0].score >= 0.9, String(r[0].score));
    });
    test("비슷한 카드 찾기(similarTo): 기준 이상만", () => {
      const p = DATA[0];
      const r = DK.similarTo(p.prompt, DATA, 0.6);
      eq(r[0].id, p.id);
      ok(r.every((x) => x.score >= 0.6));
    });
    test("초성 변환", () => {
      eq(DK.choseong("딸깍사전"), "ㄸㄲㅅㅈ");
      eq(DK.choseong("CoT 추론"), "CoT ㅊㄹ");
    });
    test("색인 키: 쌍자음은 기본 초성, 영문·숫자는 A–Z", () => {
      eq(DK.initialOf("딸깍"), "ㄷ");
      eq(DK.initialOf("쌍"), "ㅅ");
      eq(DK.initialOf("CO-STAR"), "A–Z");
      eq(DK.initialOf("5 Whys"), "A–Z");
      eq(DK.initialOf(""), "A–Z");
    });
    test("초성 판별", () => {
      ok(DK.isChoseongOnly("ㅅㄱ"));
      ok(DK.isChoseongOnly("ㅅㄱ ㄷ"));
      ok(!DK.isChoseongOnly("사고"));
      ok(!DK.isChoseongOnly("ㅅa"));
    });
    test("변수 추출: 중복 제거·공백 허용·순서 유지", () => {
      eq(DK.varsOf("{{a}} {{ b }} {{a}} {{가_나}}"), ["a", "b", "가_나"]);
      eq(DK.varsOf("변수 없음 { 하나 }"), []);
    });
    test("변수 이름 분해 (_예_)", () => {
      eq(DK.varParts("문체_예_전문가_보고서체"), { name: "문체", ex: "전문가 보고서체" });
      eq(DK.varParts("대상_독자"), { name: "대상 독자", ex: "" });
    });
    test("채우기: 빈 값·공백 값은 {{ }} 유지", () => {
      eq(DK.fill("A={{a}}, B={{b}}, C={{c}}", { a: "1", b: "  " }), "A=1, B={{b}}, C={{c}}");
    });
    test("빈칸 기본값: 사용자 입력 → 카드 샘플 → _예_ 값 순서", () => {
      const p = { id: "t", prompt: "{{a}} {{b_예_기본}} {{c_예_기본}} {{d}}" };
      const S = { t: { a: "샘플A", c_예_기본: "샘플C" } };
      eq(DK.resolveValues(p, {}, S), { a: "샘플A", b_예_기본: "기본", c_예_기본: "샘플C" });
      eq(DK.resolveValues(p, { a: "내 값", b_예_기본: "  " }, S), { a: "내 값", b_예_기본: "기본", c_예_기본: "샘플C" });
      eq(DK.resolveVars(p, { a: "내 값" }, S).d, { value: "", source: "" });
      eq(DK.fill(p.prompt, DK.resolveValues(p, {}, S)), "샘플A 기본 샘플C {{d}}");
    });
    test("빈칸 기본값: 복제한 내 카드는 원본(from)의 샘플 사용", () => {
      const S = { orig: { x: "원본 샘플" } };
      eq(DK.defaultsOf({ id: "mine-1", from: "orig", prompt: "{{x}} {{y}}" }, S), { x: "원본 샘플" });
    });
    test("채우기: 값 안의 $ 문자 그대로", () => {
      eq(DK.fill("{{x}}", { x: "$1 $& 가격" }), "$1 $& 가격");
    });
    test("사용 옵션: 없으면 본문 그대로, 공백만 있어도 무시", () => {
      eq(DK.applyOptions("본문", {}, true), "본문");
      eq(DK.applyOptions("본문", { topic: "  ", extra: "" }, false), "본문");
      eq(DK.countOptions({ topic: " " }, true), 0);
    });
    test("사용 옵션: 이미지 카드는 비율·스타일·글자 금지를 영어로 덧붙임", () => {
      const t = DK.applyOptions("A cat.\n", { ratio: "9:16", style: "watercolor", noText: true, topic: "my dog" }, true);
      ok(t.startsWith("A cat.\n\n"), "본문 뒤 빈 줄 하나");
      ok(/Subject swap: .*my dog/.test(t), "주제 바꾸기");
      ok(/Aspect ratio: 9:16 \(about 1080×1920 px\)/.test(t), "비율");
      ok(/Visual style: delicate watercolor/.test(t), "스타일");
      ok(/Do not add any text/.test(t), "글자 금지");
      eq(DK.countOptions({ ratio: "9:16", style: "watercolor", noText: true, topic: "my dog" }, true), 4);
    });
    test("사용 옵션: Midjourney는 비율을 --ar 로 끝에", () => {
      const t = DK.applyOptions("A cat.", { ratio: "4:5", tool: "mj" }, true);
      ok(t.endsWith("--ar 4:5") && !/Aspect ratio:/.test(t), t);
      eq(DK.applyOptions("A cat.", { tool: "mj" }, true), "A cat.", "비율 없이 도구만 고르면 변화 없음");
    });
    test("사용 옵션: 이미지가 아닌 카드는 주제·추가 지시만 한국어로", () => {
      const t = DK.applyOptions("요약해 줘", { topic: "AI 규제", ratio: "1:1", style: "anime", extra: "표로" }, false);
      ok(/\[주제 바꾸기\].*AI 규제/.test(t) && /\[추가 지시\] 표로/.test(t), t);
      ok(!/Aspect|style/i.test(t), "이미지 옵션은 무시");
      eq(DK.countOptions({ topic: "AI 규제", ratio: "1:1" }, false), 1);
    });
    test("사용 옵션: 모르는 비율·스타일 값은 무시", () => {
      eq(DK.applyOptions("x", { ratio: "7:3", style: "nope" }, true), "x");
    });
    const ctx = { fav: new Set(), uses: {}, catLabel: CAT_LABEL, cats: CATS };
    const base = { q: "", view: "all", cat: null, type: null, initial: null };
    const ids = (list) => list.map((p) => p.id);
    test("검색: 단어 AND", () => {
      eq(ids(DK.filter(DATA, { ...base, q: "요약 밀도" }, ctx)), ["chain-of-density"]);
    });
    test("검색: 대소문자 무시", () => {
      ok(ids(DK.filter(DATA, { ...base, q: "cot" }, ctx)).includes("zero-shot-cot"));
    });
    test("검색: 분류 이름으로 찾기", () => {
      ok(DK.filter(DATA, { ...base, q: "이미지 생성" }, ctx).every((p) => p.cat === "image"));
    });
    test("검색: 초성은 필드 안에서만 (필드 경계 넘지 않음)", () => {
      // "인용 먼저"는 찾고, 결과는 모두 제목이나 태그 하나 안에 ㅇㅇㅁㅈ이 이어져 있어야 한다.
      // (카드가 늘면 '영어 문장'처럼 정당한 일치가 생기므로 결과 목록을 고정하지 않는다)
      const q = "ㅇㅇㅁㅈ";
      const r = DK.filter(DATA, { ...base, q }, ctx);
      ok(ids(r).includes("quote-first"), "인용 먼저를 찾아야 함");
      const cho = (s) => [...String(s)].map((ch) => {
        const c = ch.charCodeAt(0);
        return c >= 0xac00 && c <= 0xd7a3 ? "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor((c - 0xac00) / 588)] : ch;
      }).join("").replace(/\s/g, "");
      const bad = r.filter((p) => ![p.title, ...(p.tags || [])].some((f) => cho(f).includes(q)));
      eq(ids(bad), [], "필드 경계를 넘은 일치");
    });
    test("검색: 결과 없음", () => eq(DK.filter(DATA, { ...base, q: "존재하지않는검색어xyz" }, ctx).length, 0));
    test("필터: 분류 + 근거 + 색인 조합", () => {
      const r = DK.filter(DATA, { ...base, cat: "reasoning", type: "paper", initial: "ㄷ" }, ctx);
      ok(r.length > 0 && r.every((p) => p.cat === "reasoning" && p.type === "paper" && DK.initialOf(p.title) === "ㄷ"));
    });
    test("필터: skip 옵션은 해당 조건 무시", () => {
      const s = { ...base, cat: "image" };
      eq(DK.filter(DATA, s, ctx, { cat: true }).length, DATA.length);
    });
    test("보기: 즐겨찾기·써 본 카드", () => {
      const c = { ...ctx, fav: new Set(["bluf"]), uses: { "co-star": 3 } };
      eq(ids(DK.filter(DATA, { ...base, view: "fav" }, c)), ["bluf"]);
      eq(ids(DK.filter(DATA, { ...base, view: "used" }, c)), ["co-star"]);
    });
    test("정렬: 가나다 / 많이 쓴 순 / 원본 배열 변경 없음", () => {
      const before = ids(DATA);
      const byName = DK.sort(DATA, "name", ctx);
      ok(byName.every((p, i) => i === 0 || byName[i - 1].title.localeCompare(p.title, "ko") <= 0), "가나다순 아님");
      eq(DK.sort(DATA, "used", { ...ctx, uses: { bluf: 9, "co-star": 2 } }).slice(0, 2).map((p) => p.id), ["bluf", "co-star"]);
      eq(ids(DATA), before, "원본 배열이 바뀜");
    });
    test("관련 카드: 자기 자신 제외, 최대 6장", () => {
      const r = DK.related(DATA[0], DATA);
      ok(r.length <= 6 && !r.includes(DATA[0]));
    });
    test("카드 검증: 잘못된 카드 잡아냄", () => {
      const e = DK.validateCard({ id: "x", title: "t", prompt: "{{a}", cat: "nope", type: "paper", sources: [{ url: "http://a" }] }, CATS, TYPES);
      ok(e.some((m) => m.includes("분류")) && e.some((m) => m.includes("짝")) && e.some((m) => m.includes("https")), e.join(", "));
    });
    test("카드 검증: 내 카드는 출처 없어도 통과", () => {
      eq(DK.validateCard({ id: "mine-1", title: "t", prompt: "p", cat: "meta", type: "mine" }, CATS, TYPES), []);
    });

    /* 3. 성능 */
    section("3. 성능 측정");
    test(`기본 카드 검색 1회 < ${BUDGET.search50}ms`, () => {
      DK.filter(DATA, { ...base, q: "워밍업" }, ctx);
      const ms = time(() => DK.filter(DATA, { ...base, q: "요약 ㅇㅇ" }, ctx), 200);
      ok(ms < BUDGET.search50, `${ms.toFixed(3)}ms`);
      return `${ms.toFixed(3)}ms`;
    });
    const big = [];
    for (let i = 0; i < 100; i++) DATA.forEach((p) => big.push({ ...p, id: `${p.id}-${i}`, title: `${p.title} ${i}` }));
    test(`5,000장 첫 색인 생성 < ${BUDGET.index5k}ms`, () => {
      const ms = time(() => DK.filter(big, { ...base, q: "x" }, ctx));
      ok(ms < BUDGET.index5k, `${ms.toFixed(1)}ms`);
      return `${ms.toFixed(1)}ms`;
    });
    test(`5,000장 검색 1회 < ${BUDGET.search5k}ms`, () => {
      const ms = time(() => DK.filter(big, { ...base, q: "검증 ㅎㄱ" }, ctx), 20);
      ok(ms < BUDGET.search5k, `${ms.toFixed(2)}ms`);
      return `${ms.toFixed(2)}ms`;
    });
    test("5,000장 정렬", () => `${time(() => DK.sort(big, "name", ctx), 5).toFixed(1)}ms`);
    test(`전체 카드 중복 검사 < ${BUDGET.dupAll}ms`, () => {
      const ms = time(() => DK.nearDuplicates(ALL, DUP_LIMIT), 3);
      ok(ms < BUDGET.dupAll, `${ms.toFixed(1)}ms`);
      return `${ms.toFixed(1)}ms`;
    });

    /* 4. 화면 연기 테스트 */
    section("4. 화면 연기 테스트 (index.html · log.html)");
    test(`앱이 뜨고 카드가 그려짐 · 첫 렌더 < ${BUDGET.boot}ms`, smoke);
    test("상세 창: 비워 둔 빈칸이 예시 값으로 미리보기에 채워짐", () => inFrame("index.html?test=1#json-output", (doc) => {
      ok(doc.querySelector("#detail").open, "#json-output 주소로 열면 상세 창이 떠야 함");
      const empty = doc.querySelectorAll("#d-preview .v-empty").length;
      const sample = doc.querySelectorAll("#d-preview .v-sample").length;
      const filled = doc.querySelectorAll("#d-preview .v-filled").length;
      eq(empty, 0, "[빈칸 이름]으로 남은 곳");
      ok(sample + filled === 2, `빈칸 2개가 채워져야 함 (예시 ${sample} · 입력 ${filled})`);
      return `예시 값 ${sample}개 · 직접 입력 ${filled}개`;
    }));
    test("기록 페이지(log.html)가 뜨고 세 탭이 채워짐", () => inFrame("log.html#drive", (doc) => {
      const rel = doc.querySelectorAll("#releases details").length;
      const rows = doc.querySelectorAll("#drive tbody tr").length;
      const ev = doc.querySelectorAll("#events tbody tr").length;
      eq(rel, RELEASES.length, "릴리즈 수");
      eq(rows, Object.keys(MAN.files).length, "동기화 표 행 수");
      eq(ev, EVENTS.length, "작업 기록 수");
      ok(!doc.querySelector("#p-drive").hidden, "#drive 주소로 열면 드라이브 탭이 보여야 함");
      return `릴리즈 ${rel} · 파일 ${rows} · 작업 ${ev}`;
    }));
  }

  /* 숨은 iframe으로 페이지를 띄워 check(doc, win)를 실행한다. 파일로 직접 열면 건너뜀. */
  function inFrame(src, check) {
    return new Promise((resolve, reject) => {
      const f = document.createElement("iframe");
      f.className = "hidden-frame";
      f.src = src;
      const timer = setTimeout(() => { f.remove(); reject(new Error("10초 안에 로드되지 않음")); }, 10000);
      f.onload = () => {
        clearTimeout(timer);
        let doc;
        try { doc = f.contentDocument; if (!doc) throw 0; } catch {
          f.remove();
          return reject(new Skip("파일로 직접 열면 브라우저 보안 때문에 iframe 안을 볼 수 없어요. serve.ps1(로컬 서버)로 열면 실행됩니다."));
        }
        try { resolve(check(doc, f.contentWindow)); } catch (e) { reject(e); } finally { f.remove(); }
      };
      document.body.append(f);
    });
  }

  function smoke() {
    return new Promise((resolve, reject) => {
      const f = document.createElement("iframe");
      f.className = "hidden-frame";
      f.src = "index.html?test=1";
      const timer = setTimeout(() => { f.remove(); reject(new Error("10초 안에 로드되지 않음")); }, 10000);
      f.onload = () => {
        clearTimeout(timer);
        let doc;
        try { doc = f.contentDocument; if (!doc) throw 0; } catch {
          f.remove();
          return reject(new Skip("파일로 직접 열면 브라우저 보안 때문에 iframe 안을 볼 수 없어요. serve.ps1(로컬 서버)로 열면 실행됩니다."));
        }
        try {
          const w = f.contentWindow;
          const cards = doc.querySelectorAll("#grid .card").length;
          ok(cards === ALL.length, `카드 ${cards}장 (기대 ${ALL.length})`);
          const errs = doc.querySelectorAll("#empty:not([hidden])").length;
          ok(!errs, "빈 결과 화면이 보임");
          const boot = w.DK_BOOT_MS;
          ok(typeof boot === "number", "DK_BOOT_MS 없음");
          ok(boot < BUDGET.boot, `첫 렌더 ${boot}ms`);
          resolve(`카드 ${cards}장 · 첫 렌더 ${boot}ms`);
        } catch (e) { reject(e); } finally { f.remove(); }
      };
      document.body.append(f);
    });
  }

  async function run() {
    results.length = 0;
    queue.length = 0;
    define();
    for (const t of queue) {
      const t0 = performance.now();
      let status = "pass", detail = "", note = "";
      try {
        const r = await t.fn();
        if (typeof r === "string") note = r;
      } catch (e) {
        status = e instanceof Skip ? "skip" : "fail";
        detail = e.message;
      }
      t.sec.items.push({ name: t.name, status, detail, note, ms: performance.now() - t0 });
      results.push(status);
    }
    draw();
  }

  function draw() {
    const n = (s) => results.filter((r) => r === s).length;
    document.getElementById("ver").textContent = `v${DK.VERSION}`;
    const stat = (cls, v, label) => `<div class="stat ${cls}"><b>${v}</b><span>${label}</span></div>`;
    document.getElementById("summary").innerHTML =
      stat(n("fail") ? "bad" : "ok", n("fail") ? "실패" : "통과", "전체 결과") +
      stat("ok", n("pass"), "통과") + stat(n("fail") ? "bad" : "", n("fail"), "실패") + stat(n("skip") ? "warn" : "", n("skip"), "건너뜀") +
      stat("", DATA.length, "기본 카드") + stat("", DRIVE.prompts.length, "수집 카드");
    const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    document.getElementById("out").innerHTML = sections.map((s) => {
      const f = s.items.filter((i) => i.status === "fail").length;
      return `<section><h2>${s.title}<span>${s.items.length - f}/${s.items.length}</span></h2><ul>${s.items.map((i) =>
        `<li class="${i.status}"><span class="i">${{ pass: "✓", fail: "✕", skip: "–" }[i.status]}</span><span>${esc(i.name)}</span><span class="ms">${esc(i.note || i.ms.toFixed(1) + "ms")}</span>${i.detail ? `<span class="d">${esc(i.detail)}</span>` : ""}</li>`
      ).join("")}</ul></section>`;
    }).join("");
    document.title = `${n("fail") ? "✕" : "✓"} 딸깍사전 자가 점검`;
    window.DK_TEST_RESULT = { pass: n("pass"), fail: n("fail"), skip: n("skip") };
  }

  document.getElementById("rerun").onclick = run;
  run();
})();
