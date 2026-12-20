/* 딸깍사전 핵심 로직 (DOM과 무관한 순수 함수)
 * app.js(화면)와 tests.html(테스트)이 함께 쓴다. 여기 바꾸면 tests.html로 바로 확인할 것.
 */
(function (global) {
  "use strict";

  const VERSION = "1.12.2";

  /* ── 한글 초성 ── */
  const CHO = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  const BASE_CHO = { "ㄲ": "ㄱ", "ㄸ": "ㄷ", "ㅃ": "ㅂ", "ㅆ": "ㅅ", "ㅉ": "ㅈ" };
  const INDEX_KEYS = ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ","A–Z"];
  const isHangul = (c) => c >= 0xac00 && c <= 0xd7a3;

  function choseong(str) {
    let out = "";
    for (const ch of String(str)) {
      const c = ch.charCodeAt(0);
      out += isHangul(c) ? CHO[Math.floor((c - 0xac00) / 588)] : ch;
    }
    return out;
  }

  /** 색인 키: 한글이면 기본 초성(ㄲ→ㄱ), 그 밖은 "A–Z" */
  function initialOf(title) {
    const first = String(title || "").trim()[0] || "";
    const c = first.charCodeAt(0);
    if (isHangul(c)) {
      const cho = CHO[Math.floor((c - 0xac00) / 588)];
      return BASE_CHO[cho] || cho;
    }
    return "A–Z";
  }
  const isChoseongOnly = (s) => /^[ㄱ-ㅎ\s]+$/.test(s);

  /* ── 변수 ── */
  const VAR_RE = /\{\{\s*([^{}]+?)\s*\}\}/g;
  const varsOf = (text) => [...new Set([...String(text).matchAll(VAR_RE)].map((m) => m[1]))];
  /** "문체_예_전문가_보고서체" → { name: "문체", ex: "전문가 보고서체" } */
  function varParts(v) {
    const [name, ex] = String(v).split(/_예_/);
    return { name: name.replace(/_/g, " "), ex: ex ? ex.replace(/_/g, " ") : "" };
  }
  const fill = (text, values = {}) =>
    String(text).replace(VAR_RE, (m, name) => (values[name] && values[name].trim() ? values[name] : m));

  /* ── 빈칸 기본값 ──
   * 비워 둔 빈칸도 의미 있는 결과가 나오게 기본값을 채운다.
   * 순서: 사용자 입력 → 카드 샘플(js/data-samples.js, 복제한 내 카드는 원본 카드 것) → 변수 이름 속 `_예_` 값.
   */
  const samplesOf = (p, samples = (typeof window !== "undefined" && window.DDALKKAK_SAMPLES) || {}) =>
    (p && (samples[p.id] || (p.from && samples[p.from]))) || {};
  /** { 변수: 기본값 } — 기본값이 없는 변수는 빠진다 */
  function defaultsOf(p, samples) {
    const own = samplesOf(p, samples);
    const out = {};
    for (const v of varsOf(p.prompt)) {
      const s = own[v] != null && String(own[v]).trim() ? own[v] : varParts(v).ex;
      if (s) out[v] = s;
    }
    return out;
  }
  /** 변수마다 { value, source: "user" | "sample" | "" } */
  function resolveVars(p, values = {}, samples) {
    const d = defaultsOf(p, samples);
    const out = {};
    for (const v of varsOf(p.prompt)) {
      const u = values[v];
      out[v] = u && u.trim() ? { value: u, source: "user" } : d[v] ? { value: d[v], source: "sample" } : { value: "", source: "" };
    }
    return out;
  }
  /** fill에 바로 넣을 값: 사용자 입력이 없으면 기본값 */
  const resolveValues = (p, values, samples) =>
    Object.fromEntries(Object.entries(resolveVars(p, values, samples)).filter(([, r]) => r.value).map(([k, r]) => [k, r.value]));

  /* ── 검색 색인 ──
   * 카드마다 검색용 문자열을 한 번만 만들어 둔다(키 입력마다 다시 만들지 않음).
   * 카드 객체가 바뀌면(수정) 새 객체가 되므로 WeakMap 캐시가 자연스럽게 갱신된다.
   */
  const indexCache = new WeakMap();
  function indexOf(p, catLabel = {}) {
    let ix = indexCache.get(p);
    if (!ix) {
      ix = {
        hay: [p.title, p.en, catLabel[p.cat], p.summary, p.when, p.original, p.tip, (p.tags || []).join(" "), p.prompt]
          .filter(Boolean).join(" \n ").toLowerCase(),
        cho: [p.title, ...(p.tags || [])].map((f) => choseong(f).replace(/\s/g, "")),
        initial: initialOf(p.title),
      };
      indexCache.set(p, ix);
    }
    return ix;
  }

  const terms = (q) => String(q || "").trim().split(/\s+/).filter(Boolean);

  /** 모든 검색어를 만족해야 참(AND). 초성만 쓴 검색어는 제목·태그 각각의 초성에서 찾는다. */
  function matches(p, qTerms, catLabel) {
    if (!qTerms.length) return true;
    const ix = indexOf(p, catLabel);
    return qTerms.every((t) =>
      isChoseongOnly(t)
        ? ix.cho.some((f) => f.includes(t.replace(/\s/g, "")))
        : ix.hay.includes(t.toLowerCase())
    );
  }

  /**
   * 필터링. state = { q, view, cat, type, initial }, ctx = { fav:Set, uses:{}, catLabel:{} }
   * skip = { cat, type, initial } 를 주면 해당 필터를 무시(사이드바 개수 계산용).
   */
  function filter(list, state, ctx, skip = {}) {
    const qt = terms(state.q);
    return list.filter((p) => {
      if (state.view === "fav" && !ctx.fav.has(p.id)) return false;
      if (state.view === "mine" && p.type !== "mine") return false;
      if (state.view === "used" && !ctx.uses[p.id]) return false;
      if (!skip.cat && state.cat && p.cat !== state.cat) return false;
      if (!skip.type && state.type && p.type !== state.type) return false;
      if (!skip.initial && state.initial && indexOf(p, ctx.catLabel).initial !== state.initial) return false;
      return matches(p, qt, ctx.catLabel);
    });
  }

  const collator = new Intl.Collator("ko");
  function sort(list, by, ctx) {
    const ko = (a, b) => collator.compare(a.title, b.title);
    const out = list.slice();
    if (by === "used") return out.sort((a, b) => (ctx.uses[b.id] || 0) - (ctx.uses[a.id] || 0) || ko(a, b));
    if (by === "cat") {
      const order = Object.fromEntries((ctx.cats || []).map((c, i) => [c.key, i]));
      return out.sort((a, b) => (order[a.cat] ?? 99) - (order[b.cat] ?? 99) || ko(a, b));
    }
    return out.sort(ko);
  }

  /** 함께 보면 좋은 카드: 공유 태그 ×2 + 같은 분류 ×1 */
  function related(p, list, n = 6) {
    const tags = new Set(p.tags || []);
    return list
      .filter((o) => o.id !== p.id)
      .map((o) => ({ o, s: (o.tags || []).filter((t) => tags.has(t)).length * 2 + (o.cat === p.cat ? 1 : 0) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, n)
      .map((x) => x.o);
  }

  /* ── 카드 검증 ── (가져오기와 tests.html이 같은 규칙을 쓴다) */
  function validateCard(p, cats, types) {
    const errs = [];
    if (!p || typeof p !== "object") return ["객체가 아님"];
    if (!p.id || typeof p.id !== "string") errs.push("id 없음");
    if (!p.title || typeof p.title !== "string") errs.push("title 없음");
    if (!p.prompt || typeof p.prompt !== "string") errs.push("prompt 없음");
    if (cats && !cats.some((c) => c.key === p.cat)) errs.push(`알 수 없는 분류: ${p.cat}`);
    if (types && !types[p.type]) errs.push(`알 수 없는 근거 유형: ${p.type}`);
    if (typeof p.prompt === "string") {
      const open = (p.prompt.match(/\{\{/g) || []).length;
      const close = (p.prompt.match(/\}\}/g) || []).length;
      if (open !== close) errs.push(`{{ }} 짝이 안 맞음 (${open}/${close})`);
    }
    if (p.type !== "mine") {
      /* 드라이브 카드는 내부 업로드 자료라 공개 출처가 없을 수 있다 (있으면 https 검사) */
      if (!Array.isArray(p.sources) || (!p.sources.length && p.type !== "drive")) errs.push("출처 없음");
      else p.sources.forEach((s, i) => { if (!/^https:\/\//.test(s.url || "")) errs.push(`출처 ${i + 1} URL이 https가 아님`); });
      if (!p.summary) errs.push("summary 없음");
    }
    return errs;
  }

  /* ── 사용 옵션 ──
   * 카드 본문은 그대로 두고, 복사할 때 끝에 '옵션 블록'을 덧붙인다.
   * 이미지 카드는 영어 지시(모델이 영어에서 더 정확), 그 밖의 카드는 한국어 지시.
   * opts = { topic, ratio, style, tool, noText, extra }  (빈 값은 무시)
   */
  const RATIOS = [
    { key: "1:1", label: "1:1 정사각 · 인스타 피드", px: "1080×1080" },
    { key: "4:5", label: "4:5 세로 · 인스타 피드", px: "1080×1350" },
    { key: "9:16", label: "9:16 세로 · 릴스·스토리·쇼츠", px: "1080×1920" },
    { key: "3:4", label: "3:4 세로 · 포스터", px: "1536×2048" },
    { key: "2:3", label: "2:3 세로 · 사진 인화", px: "1024×1536" },
    { key: "16:9", label: "16:9 가로 · 유튜브 썸네일", px: "1920×1080" },
    { key: "3:2", label: "3:2 가로 · 사진", px: "1536×1024" },
    { key: "21:9", label: "21:9 가로 · 시네마 와이드", px: "2560×1080" },
  ];
  const STYLES = [
    { key: "photo", label: "실사 사진", en: "photorealistic photography, natural lighting, realistic skin and material textures, shot on a full-frame camera with a 50mm lens" },
    { key: "film", label: "필름 사진", en: "analog 35mm film photograph, soft film grain, slightly faded colors, natural light leaks" },
    { key: "cinematic", label: "시네마틱", en: "cinematic movie still, dramatic lighting, anamorphic lens look, color-graded teal and orange" },
    { key: "3d", label: "3D 렌더", en: "high-quality stylized 3D render, soft global illumination, smooth materials, studio lighting" },
    { key: "clay", label: "클레이·스톱모션", en: "handmade clay stop-motion style, visible fingerprints, soft studio lighting" },
    { key: "anime", label: "애니메이션", en: "modern anime illustration, clean cel shading, crisp line art, vibrant colors" },
    { key: "watercolor", label: "수채화", en: "delicate watercolor painting on textured paper, soft color bleeds, loose brush strokes" },
    { key: "oil", label: "유화", en: "classical oil painting, visible brush strokes, rich canvas texture" },
    { key: "sketch", label: "연필 스케치", en: "detailed graphite pencil sketch on white paper, cross-hatching, hand-drawn lines" },
    { key: "vector", label: "미니멀 벡터", en: "minimal flat vector illustration, clean geometric shapes, limited color palette" },
    { key: "pixel", label: "픽셀 아트", en: "retro 16-bit pixel art, crisp pixels, limited palette" },
  ];
  const TOOLS = [
    { key: "", label: "일반 (ChatGPT·Gemini 등 문장 지시)" },
    { key: "mj", label: "Midjourney (--ar 뒤붙임)" },
  ];

  const OPT_KEYS = ["topic", "ratio", "style", "tool", "noText", "extra"];
  const clean = (v) => (typeof v === "string" ? v.trim() : v);
  /** 실제로 효과가 있는 옵션 수 (이미지 전용 옵션은 이미지 카드에서만 센다) */
  function countOptions(opts = {}, isImage = false) {
    const imageOnly = new Set(["ratio", "style", "tool", "noText"]);
    return OPT_KEYS.filter((k) => clean(opts[k]) && (isImage || !imageOnly.has(k)) && !(k === "tool" && !opts.ratio)).length;
  }

  /** 옵션 블록(덧붙일 줄들). 없으면 빈 문자열. */
  function optionBlock(opts = {}, isImage = false) {
    const o = Object.fromEntries(OPT_KEYS.map((k) => [k, clean(opts[k])]));
    const lines = [];
    if (isImage) {
      if (o.topic) lines.push(`Subject swap: apply everything above to this subject instead — ${o.topic}. Keep the composition, style, lighting and format described above.`);
      const r = RATIOS.find((x) => x.key === o.ratio);
      if (r && o.tool !== "mj") lines.push(`Aspect ratio: ${r.key} (about ${r.px} px). This overrides any aspect ratio mentioned above.`);
      const s = STYLES.find((x) => x.key === o.style);
      if (s) lines.push(`Visual style: ${s.en}. This overrides any conflicting style mentioned above.`);
      if (o.noText) lines.push("Do not add any text, letters, logos or watermarks unless the prompt above explicitly asks for specific text.");
      if (o.extra) lines.push(`Additional instruction: ${o.extra}`);
    } else {
      if (o.topic) lines.push(`[주제 바꾸기] 위 프롬프트의 구조·형식·규칙은 그대로 두고, 주제(대상)만 다음으로 바꿔 적용하세요: ${o.topic}`);
      if (o.extra) lines.push(`[추가 지시] ${o.extra}`);
    }
    let block = lines.join("\n");
    if (isImage && o.tool === "mj" && RATIOS.some((x) => x.key === o.ratio)) block += `${block ? "\n" : ""}--ar ${o.ratio}`;
    return block;
  }

  /** 완성 프롬프트 = 본문 + (빈 줄) + 옵션 블록 */
  function applyOptions(text, opts = {}, isImage = false) {
    const block = optionBlock(opts, isImage);
    return block ? `${String(text).replace(/\s+$/, "")}\n\n${block}` : String(text);
  }

  /* ── 내용 유사도 (중복 배제) ──
   * 빈칸 {{…}}은 모두 같은 표시로 바꾸고, 문장부호·대소문자를 지운 뒤
   * 연속 단어 k개 묶음(shingle) 집합의 자카드 유사도를 잰다. 0~1. */
  function normalizeText(text) {
    return String(text || "")
      .replace(VAR_RE, " _v_ ")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_]+/gu, " ")
      .trim();
  }
  function shingles(text, k = 3) {
    const w = normalizeText(text).split(" ").filter(Boolean);
    const set = new Set();
    if (w.length < k) { if (w.length) set.add(w.join(" ")); return set; }
    for (let i = 0; i + k <= w.length; i++) set.add(w.slice(i, i + k).join(" "));
    return set;
  }
  function jaccard(A, B) {
    if (!A.size && !B.size) return 1;
    const [s, l] = A.size <= B.size ? [A, B] : [B, A];
    let n = 0;
    s.forEach((x) => { if (l.has(x)) n++; });
    return n / (A.size + B.size - n);
  }
  const similarity = (a, b, k = 3) => jaccard(shingles(a, k), shingles(b, k));

  /** 프롬프트 본문이 threshold 이상 겹치는 카드 쌍. 높은 순. [{a, b, score}] */
  function nearDuplicates(cards, threshold = 0.8, k = 3) {
    const sets = cards.map((p) => shingles(p.prompt, k));
    const out = [];
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const A = sets[i], B = sets[j];
        // 크기 차이만으로 threshold에 못 미치면 건너뜀 (자카드 상한 = 작은 쪽/큰 쪽)
        if (Math.min(A.size, B.size) < threshold * Math.max(A.size, B.size)) continue;
        const score = jaccard(A, B);
        if (score >= threshold) out.push({ a: cards[i].id, b: cards[j].id, score: Math.round(score * 1000) / 1000 });
      }
    }
    return out.sort((x, y) => y.score - x.score);
  }

  /** 새 프롬프트와 가장 비슷한 카드들 (내 카드 저장 전 확인용). [{id, title, score}] */
  function similarTo(text, cards, threshold = 0.6, k = 3) {
    const A = shingles(text, k);
    return cards
      .map((p) => ({ id: p.id, title: p.title, score: jaccard(A, shingles(p.prompt, k)) }))
      .filter((x) => x.score >= threshold)
      .sort((x, y) => y.score - x.score);
  }

  global.DK = {
    VERSION, CHO, INDEX_KEYS, VAR_RE,
    normalizeText, shingles, similarity, nearDuplicates, similarTo,
    choseong, initialOf, isChoseongOnly,
    varsOf, varParts, fill, samplesOf, defaultsOf, resolveVars, resolveValues,
    terms, matches, filter, sort, related, indexOf,
    validateCard,
    RATIOS, STYLES, TOOLS, countOptions, optionBlock, applyOptions,
  };
})(window);
