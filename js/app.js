/* 딸깍사전 앱 로직 — 빌드 도구 없이 index.html을 바로 열어 쓴다. */
(() => {
  "use strict";

  const CATS = window.DDALKKAK_CATEGORIES;
  const TYPES = window.DDALKKAK_SOURCE_TYPES;
  const DRIVE = window.DDALKKAK_DRIVE || { prompts: [] };
  const BUILTIN = [...window.DDALKKAK_PROMPTS, ...DRIVE.prompts];
  const CAT_LABEL = Object.fromEntries(CATS.map((c) => [c.key, c.label]));

  /* ── 저장소 ── */
  const KEY = { fav: "dk.fav", custom: "dk.custom", uses: "dk.uses", vars: "dk.vars", opts: "dk.opts", expand: "dk.expand" };
  const load = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const save = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { toast("브라우저 저장소에 저장하지 못했어요"); }
  };
  const store = {
    fav: new Set(load(KEY.fav, [])),
    custom: load(KEY.custom, []),
    uses: load(KEY.uses, {}),
    vars: load(KEY.vars, {}),
    opts: load(KEY.opts, {}),
  };
  const persist = {
    fav: () => save(KEY.fav, [...store.fav]),
    custom: () => save(KEY.custom, store.custom),
    uses: () => save(KEY.uses, store.uses),
    vars: () => save(KEY.vars, store.vars),
    opts: () => save(KEY.opts, store.opts),
  };

  const allPrompts = () => [...BUILTIN, ...store.custom];
  const byId = (id) => allPrompts().find((p) => p.id === id);

  const { INDEX_KEYS, VAR_RE, initialOf, isChoseongOnly, varsOf, varParts, fill } = window.DK;
  const varLabel = (v) => varParts(v).name;

  /* ── 상태 ── */
  const state = { q: "", view: "all", cat: null, type: null, initial: null, sort: "name" };

  /* ── DOM 도우미 ── */
  const $ = (s, root = document) => root.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) n.append(kid.nodeType ? kid : document.createTextNode(kid));
    return n;
  };
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const highlight = (text, terms) => {
    const frag = document.createDocumentFragment();
    const ts = terms.filter((t) => t && !isChoseongOnly(t));
    if (!ts.length) { frag.append(text); return frag; }
    const re = new RegExp(`(${ts.map(escapeRe).join("|")})`, "gi");
    text.split(re).forEach((part, i) => frag.append(i % 2 ? el("mark", { text: part }) : part));
    return frag;
  };

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ── 검색 (로직은 core.js) ── */
  const ctx = () => ({ fav: store.fav, uses: store.uses, catLabel: CAT_LABEL, cats: CATS });
  const queryTerms = () => window.DK.terms(state.q);
  const baseFiltered = ({ skipCat, skipType, skipInitial } = {}) =>
    window.DK.filter(allPrompts(), state, ctx(), { cat: skipCat, type: skipType, initial: skipInitial });
  const sorted = (list) => window.DK.sort(list, state.sort, ctx());

  /* ── 사이드바 ── */
  function filterButton({ label, count, pressed, onclick, dot }) {
    return el("li", {},
      el("button", { "aria-pressed": String(pressed), onclick },
        el("span", {}, dot ? el("span", { class: "dot", style: `background:${dot}` }) : null, label),
        el("span", { class: "count", text: count })
      )
    );
  }

  function renderSidebar() {
    const all = allPrompts();
    const views = [
      { key: "all", label: "전체", n: all.length },
      { key: "fav", label: "즐겨찾기", n: all.filter((p) => store.fav.has(p.id)).length },
      { key: "used", label: "써 본 카드", n: all.filter((p) => store.uses[p.id]).length },
      { key: "mine", label: "내 프롬프트", n: store.custom.length },
    ];
    $("#views").replaceChildren(...views.map((v) => filterButton({
      label: v.label, count: v.n, pressed: state.view === v.key,
      onclick: () => { state.view = v.key; render(); },
    })));

    const forCat = baseFiltered({ skipCat: true });
    $("#cats").replaceChildren(
      filterButton({ label: "모든 분류", count: forCat.length, pressed: !state.cat, onclick: () => { state.cat = null; render(); } }),
      ...CATS.map((c) => filterButton({
        label: c.label, count: forCat.filter((p) => p.cat === c.key).length, pressed: state.cat === c.key,
        onclick: () => { state.cat = state.cat === c.key ? null : c.key; render(); },
      }))
    );

    const forType = baseFiltered({ skipType: true });
    const css = getComputedStyle(document.documentElement);
    $("#types").replaceChildren(
      ...Object.entries(TYPES)
        .filter(([k]) => k !== "mine" || store.custom.length)
        .map(([k, t]) => filterButton({
          label: t.label, count: forType.filter((p) => p.type === k).length, pressed: state.type === k,
          dot: css.getPropertyValue(`--t-${k}`).trim(),
          onclick: () => { state.type = state.type === k ? null : k; render(); },
        }))
    );
  }

  function renderIndexBar() {
    const available = new Set(baseFiltered({ skipInitial: true }).map((p) => initialOf(p.title)));
    $("#index-bar").replaceChildren(
      el("button", { class: "all", "aria-pressed": String(!state.initial), onclick: () => { state.initial = null; render(); } }, "전체"),
      ...INDEX_KEYS.map((k) => el("button", {
        "aria-pressed": String(state.initial === k),
        disabled: !available.has(k) && state.initial !== k,
        title: `${k}(으)로 시작하는 카드`,
        onclick: () => { state.initial = state.initial === k ? null : k; render(); },
      }, k))
    );
  }

  /* ── 카드 ── */
  function typeBadge(type) {
    return el("span", { class: `badge type type-${type}`, title: TYPES[type]?.desc }, TYPES[type]?.label || type);
  }

  function renderCard(p, terms) {
    const nVars = varsOf(p.prompt).length;
    const isFav = store.fav.has(p.id);
    const card = el("article", {
      class: "card", tabindex: "0", role: "button", "aria-label": `${p.title} 열기`,
      onclick: () => openDetail(p.id),
      onkeydown: (e) => { if (e.key === "Enter" && e.target === card) openDetail(p.id); },
    },
      el("span", { class: "initial", "aria-hidden": "true" },
        initialOf(p.title) === "A–Z" ? (p.title.trim()[0] || "").toUpperCase() : initialOf(p.title)),
      el("div", { class: "badges" }, el("span", { class: "badge" }, CAT_LABEL[p.cat] || "기타"), typeBadge(p.type)),
      el("h3", {}, highlight(p.title, terms)),
      p.en ? el("p", { class: "en", title: p.en }, p.en) : null,
      el("p", { class: "summary" }, highlight(p.summary || "", terms)),
      el("div", { class: "tags" }, (p.tags || []).slice(0, 5).map((t) =>
        el("button", { class: "tag", onclick: (e) => { e.stopPropagation(); setQuery(t); } }, t)
      )),
      el("div", { class: "card-foot" },
        el("span", { class: "vars-n" }, nVars ? `빈칸 ${nVars}개` : "바로 사용", store.uses[p.id] ? ` · ${store.uses[p.id]}회 사용` : ""),
        el("button", {
          class: `icon-btn ${isFav ? "fav-on" : ""}`, "aria-label": isFav ? "즐겨찾기 해제" : "즐겨찾기",
          "aria-pressed": String(isFav),
          onclick: (e) => { e.stopPropagation(); toggleFav(p.id); },
        }, isFav ? "★" : "☆"),
        el("button", {
          class: "btn", title: "저장된 입력값으로 채워 복사",
          onclick: (e) => { e.stopPropagation(); quickCopy(p); },
        }, "딸깍")
      )
    );
    return card;
  }

  function renderGrid() {
    const list = sorted(baseFiltered());
    const terms = queryTerms();
    $("#grid").replaceChildren(...list.map((p) => renderCard(p, terms)));
    $("#empty").hidden = list.length > 0;
    const filters = [
      state.view !== "all" && { fav: "즐겨찾기", mine: "내 프롬프트", used: "써 본 카드" }[state.view],
      state.cat && CAT_LABEL[state.cat],
      state.type && TYPES[state.type].label,
      state.initial && `'${state.initial}'`,
      state.q && `“${state.q}”`,
    ].filter(Boolean);
    $("#result-count").replaceChildren(
      el("b", {}, `${list.length}장`),
      filters.length ? ` · ${filters.join(" · ")}` : ` · 전체 ${allPrompts().length}장 중`
    );
  }

  function render() {
    renderSidebar();
    renderIndexBar();
    renderGrid();
  }

  function setQuery(q) {
    $("#q").value = q;
    state.q = q;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ── 동작 ── */
  function toggleFav(id) {
    store.fav.has(id) ? store.fav.delete(id) : store.fav.add(id);
    persist.fav();
    render();
    if (current === id) renderDetailFav();
    toast(store.fav.has(id) ? "즐겨찾기에 담았어요" : "즐겨찾기에서 뺐어요");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 모달이 열려 있으면 body 밖은 비활성(inert)이라 선택이 안 되므로 열린 dialog 안에 붙인다.
      const ta = el("textarea", { style: "position:fixed;top:0;left:0;opacity:0", readonly: true });
      ta.value = text;
      (document.querySelector("dialog[open]") || document.body).append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  const isImage = (p) => p.cat === "image";
  /** 빈칸을 채우고 사용 옵션을 덧붙인 최종 프롬프트 */
  /* 비워 둔 빈칸은 예시 값(DK.resolveValues)으로 채워, 그대로 복사해도 바로 쓸 수 있게 한다 */
  const finalText = (p, values) =>
    window.DK.applyOptions(fill(p.prompt, window.DK.resolveValues(p, values)), store.opts[p.id] || {}, isImage(p));

  async function doCopy(p, values) {
    const text = finalText(p, values);
    if (!(await copyText(text))) { toast("복사하지 못했어요. 직접 선택해 복사해 주세요"); return; }
    store.uses[p.id] = (store.uses[p.id] || 0) + 1;
    persist.uses();
    const rs = Object.values(window.DK.resolveVars(p, values));
    const sample = rs.filter((r) => r.source === "sample").length;
    const left = rs.filter((r) => !r.source).length;
    toast(left ? `딸깍! 복사됨 · 빈칸 ${left}개는 {{ }} 그대로`
      : sample ? `딸깍! 복사됨 · 예시 값 ${sample}개 포함` : "딸깍! 복사됐어요");
    render();
    if (current === p.id) $("#d-uses").textContent = `${store.uses[p.id]}회 사용`;
  }
  const quickCopy = (p) => doCopy(p, store.vars[p.id] || {});

  /* ── 상세 ── */
  let current = null;
  const detail = $("#detail");

  function renderDetailFav() {
    const on = store.fav.has(current);
    const b = $("#d-fav");
    b.textContent = on ? "★" : "☆";
    b.classList.toggle("fav-on", on);
    b.setAttribute("aria-label", on ? "즐겨찾기 해제" : "즐겨찾기");
  }

  function renderPreview(p) {
    const resolved = window.DK.resolveVars(p, store.vars[p.id] || {});
    const pre = $("#d-preview");
    const frag = document.createDocumentFragment();
    let last = 0;
    for (const m of p.prompt.matchAll(VAR_RE)) {
      frag.append(p.prompt.slice(last, m.index));
      const r = resolved[m[1]] || {};
      frag.append(r.source === "user" ? el("span", { class: "v-filled" }, r.value)
        : r.source === "sample" ? el("span", { class: "v-sample", title: `예시 값 · '${varLabel(m[1])}'에 입력하면 바뀝니다` }, r.value)
        : el("span", { class: "v-empty" }, `[${varLabel(m[1])}]`));
      last = m.index + m[0].length;
    }
    frag.append(p.prompt.slice(last));
    const block = window.DK.optionBlock(store.opts[p.id] || {}, isImage(p));
    if (block) frag.append(el("span", { class: "v-opt", title: "사용 옵션으로 덧붙는 부분" }, block));
    pre.replaceChildren(frag);
  }

  /* ── 사용 옵션 ── */
  const optsForm = $("#d-opts-form");
  const optSelect = (name, items, empty) =>
    optsForm[name].replaceChildren(el("option", { value: "" }, empty), ...items.map((x) => el("option", { value: x.key }, x.label)));
  optSelect("ratio", window.DK.RATIOS, "원본 그대로");
  optSelect("style", window.DK.STYLES, "원본 그대로");
  optsForm.tool.replaceChildren(...window.DK.TOOLS.map((x) => el("option", { value: x.key }, x.label)));

  function renderOptsCount(p) {
    const n = window.DK.countOptions(store.opts[p.id] || {}, isImage(p));
    $("#d-opts-count").textContent = n ? `${n}개 적용 중` : "";
  }
  function renderOpts(p) {
    const o = store.opts[p.id] || {};
    $("#d-opts").classList.toggle("is-image", isImage(p));
    for (const name of ["topic", "ratio", "style", "tool", "extra"]) optsForm[name].value = o[name] || "";
    optsForm.noText.checked = !!o.noText;
    // 옵션이 이미 있으면 펼친다. 넓은 화면에서는 이미지 카드도 펼친다(좁은 화면은 미리보기가 밀려나지 않게 접어 둠).
    const wide = matchMedia("(min-width: 961px)").matches;
    $("#d-opts").open = window.DK.countOptions(o, isImage(p)) > 0 || (wide && isImage(p));
    renderOptsCount(p);
  }
  optsForm.addEventListener("input", () => {
    const p = byId(current);
    if (!p) return;
    const o = {
      topic: optsForm.topic.value, ratio: optsForm.ratio.value, style: optsForm.style.value,
      tool: optsForm.tool.value, noText: optsForm.noText.checked, extra: optsForm.extra.value,
    };
    if (window.DK.countOptions(o, true)) store.opts[p.id] = o; else delete store.opts[p.id];
    persist.opts();
    renderPreview(p);
    renderOptsCount(p);
  });
  optsForm.addEventListener("submit", (e) => e.preventDefault());
  $("#d-opts-reset").onclick = () => {
    const p = byId(current);
    if (!p) return;
    delete store.opts[p.id];
    persist.opts();
    renderOpts(p);
    renderPreview(p);
  };

  /* ── 크게 보기 ── */
  function setExpanded(on) {
    detail.classList.toggle("expanded", on);
    $("#d-expand").setAttribute("aria-pressed", String(on));
    $("#d-expand").textContent = on ? "⤡ 작게 보기" : "⤢ 크게 보기";
    save(KEY.expand, on);
  }
  $("#d-expand").onclick = () => setExpanded(!detail.classList.contains("expanded"));

  const relatedOf = (p) => window.DK.related(p, allPrompts());

  function openDetail(id) {
    const p = byId(id);
    if (!p) return;
    current = id;
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);

    $("#d-badges").replaceChildren(el("span", { class: "badge" }, CAT_LABEL[p.cat] || "기타"), typeBadge(p.type));
    $("#d-title").textContent = p.title;
    $("#d-en").textContent = p.en || "";
    $("#d-summary").textContent = p.summary || "";
    $("#d-when").textContent = p.when || "—";
    $("#d-original").hidden = !p.original;
    $("#d-original-text").textContent = p.original || "";
    $("#d-tip").hidden = !p.tip;
    $("#d-tip").textContent = p.tip || "";
    const sources = p.sources || [];
    $("#d-sources").replaceChildren(...(sources.length ? sources.map((s) =>
      el("li", {}, s.url ? el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer" }, s.name || s.url) : s.name)
    ) : [el("li", {}, "출처 없음")]));
    $("#d-tags").replaceChildren(...(p.tags || []).map((t) =>
      el("button", { class: "tag", onclick: () => { detail.close(); setQuery(t); } }, t)));
    const rel = relatedOf(p);
    $("#d-related-wrap").hidden = !rel.length;
    $("#d-related").replaceChildren(...rel.map((o) => el("button", { class: "chip", onclick: () => openDetail(o.id) }, o.title)));

    const vars = varsOf(p.prompt);
    const values = (store.vars[p.id] ||= {});
    $("#d-vars-wrap").hidden = !vars.length;
    const defaults = window.DK.defaultsOf(p);
    $("#d-var-count").textContent = vars.length
      ? `${vars.length}개${Object.keys(defaults).length ? " · 비워 두면 예시 값으로 복사" : ""}` : "";
    $("#d-vars").replaceChildren(...vars.map((v, i) => {
      const long = /(문서|원문|글|자료|코드|로그|내용|템플릿|스키마|프롬프트)/.test(v);
      const { name } = varParts(v);
      const ta = el("textarea", { rows: long ? 4 : 1, placeholder: defaults[v] ? `예시: ${defaults[v]}` : name, "data-var": v, id: `v-${i}` });
      ta.value = values[v] || "";
      ta.addEventListener("input", () => {
        values[v] = ta.value;
        persist.vars();
        renderPreview(p);
      });
      return el("label", { for: `v-${i}` }, varLabel(v), ta);
    }));
    renderOpts(p);
    renderPreview(p);
    setExpanded(!!load(KEY.expand, false));
    renderDetailFav();
    $("#d-uses").textContent = store.uses[p.id] ? `${store.uses[p.id]}회 사용` : "";
    $("#d-owner").hidden = p.type !== "mine";

    if (!detail.open) detail.showModal();
    $(".sheet-body", detail).scrollTop = 0;
    const first = $("#d-vars textarea");
    (first || $("#d-copy")).focus();
  }

  detail.addEventListener("close", () => {
    current = null;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  $("#d-close").onclick = () => detail.close();
  $("#d-fav").onclick = () => current && toggleFav(current);
  $("#d-copy").onclick = () => { const p = byId(current); if (p) doCopy(p, store.vars[p.id] || {}); };
  $("#d-clear").onclick = () => {
    const p = byId(current);
    if (!p) return;
    store.vars[p.id] = {};
    persist.vars();
    openDetail(p.id);
  };
  detail.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); $("#d-copy").click(); }
  });
  detail.addEventListener("click", (e) => { if (e.target === detail) detail.close(); });

  $("#d-edit").onclick = () => { const p = byId(current); detail.close(); openEditor(p); };
  $("#d-delete").onclick = () => {
    const p = byId(current);
    if (!p || !confirm(`'${p.title}' 카드를 삭제할까요? 되돌릴 수 없습니다.`)) return;
    store.custom = store.custom.filter((c) => c.id !== p.id);
    store.fav.delete(p.id);
    delete store.uses[p.id];
    delete store.vars[p.id];
    delete store.opts[p.id];
    persist.custom(); persist.fav(); persist.uses(); persist.vars(); persist.opts();
    detail.close();
    render();
    toast("삭제했어요");
  };
  $("#d-duplicate").onclick = () => {
    const p = byId(current);
    detail.close();
    openEditor({ ...p, id: null, type: "mine", title: `${p.title} (내 버전)` }, true, p.id);
  };

  /* ── 편집기 ── */
  const editor = $("#editor");
  const form = $("#e-form");
  let editingId = null;
  let copiedFrom = null; // 복제해 만든 카드는 원본과 같아도 경고하지 않음
  const SIMILAR_WARN = 0.6;
  $("#e-cat").replaceChildren(...CATS.map((c) => el("option", { value: c.key }, c.label)));

  function updateVarsHint() {
    const vs = varsOf(form.prompt.value);
    $("#e-vars-hint").textContent = vs.length ? `입력칸 ${vs.length}개: ${vs.map(varLabel).join(", ")}` : "{{변수}}가 없으면 바로 복사용 카드가 됩니다.";
  }
  form.prompt.addEventListener("input", updateVarsHint);

  function openEditor(p, asNew = false, from = null) {
    form.reset();
    editingId = p && !asNew ? p.id : null;
    copiedFrom = from;
    $("#e-title").textContent = editingId ? "카드 수정" : "새 카드";
    if (p) {
      form.title.value = p.title || "";
      form.en.value = p.en || "";
      form.cat.value = p.cat || CATS[0].key;
      form.tags.value = (p.tags || []).join(", ");
      form.summary.value = p.summary || "";
      form.when.value = p.when || "";
      form.prompt.value = p.prompt || "";
      form.tip.value = p.tip || "";
      const s = (p.sources || [])[0] || {};
      form.sourceName.value = s.name || "";
      form.sourceUrl.value = s.url || "";
    }
    updateVarsHint();
    editor.showModal();
    form.title.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const card = {
      id: editingId || `mine-${Date.now().toString(36)}`,
      title: f.title.trim(),
      en: f.en.trim(),
      cat: f.cat,
      type: "mine",
      summary: f.summary.trim(),
      when: f.when.trim(),
      prompt: f.prompt,
      tip: f.tip.trim(),
      tags: f.tags.split(",").map((t) => t.trim()).filter(Boolean),
      sources: f.sourceName.trim() || f.sourceUrl.trim() ? [{ name: f.sourceName.trim() || f.sourceUrl.trim(), url: f.sourceUrl.trim() }] : [],
    };
    // 중복 배제: 본문이 거의 같은 카드가 이미 있으면 저장 전에 묻는다
    const others = allPrompts().filter((p) => p.id !== card.id && p.id !== copiedFrom);
    const similar = DK.similarTo(card.prompt, others, SIMILAR_WARN).slice(0, 3);
    if (similar.length) {
      const list = similar.map((s) => `· ${s.title} (${Math.round(s.score * 100)}% 같음)`).join("\n");
      if (!confirm(`내용이 거의 같은 카드가 이미 있어요.\n${list}\n\n그래도 저장할까요?`)) return;
    }
    const i = store.custom.findIndex((c) => c.id === card.id);
    // 복제해 만든 카드는 원본 id를 기억해 원본의 빈칸 예시 값을 함께 쓴다
    const src = copiedFrom && byId(copiedFrom);
    const from = (src && (src.from || src.id)) || (i >= 0 && store.custom[i].from);
    if (from) card.from = from;
    i >= 0 ? (store.custom[i] = card) : store.custom.push(card);
    persist.custom();
    editor.close();
    render();
    toast(i >= 0 ? "수정했어요" : "내 카드로 저장했어요");
    openDetail(card.id);
  });
  $("#e-close").onclick = $("#e-cancel").onclick = () => editor.close();
  $("#btn-new").onclick = () => openEditor(null);

  /* ── 내보내기 / 가져오기 ── */
  $("#btn-export").onclick = () => {
    const data = { app: "ddalkkak-sajeon", version: 1, exportedAt: new Date().toISOString(),
      custom: store.custom, favorites: [...store.fav], uses: store.uses, vars: store.vars, opts: store.opts };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = el("a", { href: url, download: `ddalkkak-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $(".menu").open = false;
    toast("내 데이터를 내보냈어요");
  };

  $("#file-import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    $(".menu").open = false;
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const incoming = Array.isArray(data) ? data : data.custom || [];
      let added = 0;
      for (const c of incoming) {
        if (!c || typeof c.title !== "string" || typeof c.prompt !== "string") continue;        const card = {
          id: typeof c.id === "string" && c.id.startsWith("mine-") ? c.id : `mine-${Date.now().toString(36)}${added}`,
          title: c.title.slice(0, 60), en: String(c.en || ""), cat: CAT_LABEL[c.cat] ? c.cat : CATS[0].key, type: "mine",
          summary: String(c.summary || ""), when: String(c.when || ""), prompt: c.prompt, tip: String(c.tip || ""),
          tags: Array.isArray(c.tags) ? c.tags.map(String) : [],
          sources: Array.isArray(c.sources) ? c.sources.filter((s) => s && s.name).map((s) => ({
            name: String(s.name), url: /^https?:\/\//.test(s.url || "") ? s.url : "" })) : [],
        };
        const i = store.custom.findIndex((x) => x.id === card.id);
        i >= 0 ? (store.custom[i] = card) : store.custom.push(card);
        added++;
      }
      if (Array.isArray(data.favorites)) data.favorites.forEach((id) => typeof id === "string" && store.fav.add(id));
      if (data.uses && typeof data.uses === "object") for (const [k, v] of Object.entries(data.uses)) store.uses[k] = Math.max(store.uses[k] || 0, Number(v) || 0);
      if (data.vars && typeof data.vars === "object") Object.assign(store.vars, data.vars);
      if (data.opts && typeof data.opts === "object") Object.assign(store.opts, data.opts);
      persist.custom(); persist.fav(); persist.uses(); persist.vars(); persist.opts();
      render();
      toast(`카드 ${added}장을 가져왔어요`);
    } catch {
      toast("JSON 파일을 읽지 못했어요");
    }
  });

  /* ── 수록 기준 ── */
  const about = $("#about");
  $("#about-types").replaceChildren(...Object.entries(TYPES).filter(([k]) => k !== "mine").map(([k, t]) =>
    el("li", {}, typeBadge(k), " ", t.desc)));
  $("#btn-about").onclick = () => { $(".menu").open = false; about.showModal(); };
  $("#a-close").onclick = () => about.close();
  for (const d of [editor, about]) d.addEventListener("click", (e) => { if (e.target === d) d.close(); });

  /* ── 검색·정렬·단축키 ── */
  let qTimer;
  $("#q").addEventListener("input", (e) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = e.target.value; render(); }, 80);
  });
  $("#q").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const first = $("#grid .card"); if (first) first.click(); }
    if (e.key === "Escape") setQuery("");
  });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
  $("#btn-reset").onclick = () => {
    Object.assign(state, { q: "", view: "all", cat: null, type: null, initial: null });
    $("#q").value = "";
    render();
  };
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); $("#q").focus(); }
  });
  document.addEventListener("click", (e) => {
    const m = $(".menu");
    if (m.open && !m.contains(e.target)) m.open = false;
  });

  /* ── 시작 ── */
  $("#app-version").textContent = window.DK.VERSION;
  if (DRIVE.folder) {
    $("#drive-info").replaceChildren(
      "구글 드라이브 ",
      el("a", { href: DRIVE.folder.url, target: "_blank", rel: "noopener noreferrer" }, DRIVE.folder.title),
      ` 폴더: 파일 ${DRIVE.totalFiles}개 중 ${DRIVE.importedFiles}개 반영 · 카드 ${DRIVE.prompts.length}장 · 마지막 동기화 ${DRIVE.lastSync}`
    );
  }
  const t0 = performance.now();
  render();
  window.DK_BOOT_MS = Math.round(performance.now() - t0); // tests.html·콘솔에서 첫 화면 렌더 시간 확인용
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && byId(id) && current !== id) openDetail(id);
  };
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();
