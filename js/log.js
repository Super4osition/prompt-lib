/* 딸깍사전 릴리즈·기록 페이지 (log.html)
 * 데이터: js/releases.js(릴리즈·작업 기록), js/data-manifest.js(드라이브 동기화 기록), 카드 데이터(제목 표시용)
 * 모든 글자는 textContent로 넣는다 (드라이브 파일 이름 등 외부 글자가 HTML로 해석되지 않게). */
(() => {
  "use strict";
  const DK = window.DK;
  const RELEASES = window.DDALKKAK_RELEASES || [];
  const EVENTS = window.DDALKKAK_EVENTS || [];
  const MAN = window.DDALKKAK_MANIFEST || { files: {} };
  const DRIVE = window.DDALKKAK_DRIVE || { prompts: [] };
  const ALL = [...(window.DDALKKAK_PROMPTS || []), ...DRIVE.prompts];
  const BY_ID = new Map(ALL.map((p) => [p.id, p]));
  const $ = (s) => document.querySelector(s);

  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach((c) => c != null && n.append(c instanceof Node ? c : document.createTextNode(String(c))));
    return n;
  }

  const STATUS = { imported: "반영", skipped: "건너뜀", pending: "대기", removed: "사라짐" };
  const RESULT = { ok: "확인됨", fail: "실패", check: "확인 필요", decided: "결정" };
  const KIND = { upload: "업로드", folder: "폴더", sync: "동기화", decision: "결정" };
  const badge = (cls, text) => el("span", { class: `badge b-${cls}`, text });
  const cardLink = (id) => {
    const p = BY_ID.get(id);
    return p ? el("a", { class: "chip", href: `index.html#${encodeURIComponent(id)}`, title: id, text: p.title })
             : el("span", { class: "chip gone", title: "지금은 없는 카드", text: id });
  };
  const driveUrl = (id) => `https://drive.google.com/open?id=${encodeURIComponent(id)}`;

  /* 파일 목록 (manifest) */
  const files = Object.entries(MAN.files || {}).map(([id, f]) => ({ id, ...f, folder: f.folder || "AI_Prompt", cards: f.cards || [] }));
  const count = (s) => files.filter((f) => f.status === s).length;

  /* 요약 */
  function renderSummary() {
    $("#ver").textContent = `v${DK.VERSION}`;
    const stats = [
      [`v${DK.VERSION}`, "현재 버전"],
      [String((window.DDALKKAK_PROMPTS || []).length), "기본 카드"],
      [String(DRIVE.prompts.length), "드라이브 카드"],
      [`${count("imported")} / ${files.length}`, `드라이브 파일 반영 (건너뜀 ${count("skipped")} · 대기 ${count("pending")})`],
      [MAN.lastSync || "-", `마지막 동기화 · ${(MAN.folder && MAN.folder.title) || ""}`],
    ];
    $("#summary").replaceChildren(...stats.map(([b, s]) => el("div", { class: "stat" }, el("b", { text: b }), el("span", { text: s }))));
    $("#n-releases").textContent = RELEASES.length;
    $("#n-drive").textContent = files.length;
    $("#n-events").textContent = EVENTS.length;
  }

  /* 릴리즈 */
  function renderReleases() {
    const out = RELEASES.map((r, i) => {
      const s = r.stats || {};
      const meta = [s.base != null && `기본 ${s.base}`, s.drive != null && `드라이브 ${s.drive}`, s.tests && `점검 ${s.tests}`].filter(Boolean).join(" · ");
      const chips = [];
      if ((r.added || []).length) chips.push(el("div", { class: "chips" }, el("h4", { text: `새 카드 ${r.added.length}장` }), r.added.map(cardLink)));
      if ((r.removed || []).length) chips.push(el("div", { class: "chips" }, el("h4", { text: `지운 카드 ${r.removed.length}장` }),
        r.removed.map((id) => el("span", { class: "chip gone", text: id }))));
      return el("details", { class: "box", open: i < 3 },
        el("summary", {},
          el("span", { class: "ver", text: `v${r.version}` }),
          i === 0 ? badge("new", "최신") : null,
          el("span", { class: "date", text: r.date }),
          el("span", { class: "ttl", text: r.title }),
          el("span", { class: "meta", text: meta })),
        el("div", { class: "body" }, el("ul", {}, (r.changes || []).map((c) => el("li", { text: c }))), chips));
    });
    $("#releases").replaceChildren(...(out.length ? out : [el("p", { class: "empty", text: "릴리즈 기록이 없습니다." })]));
  }

  /* 드라이브 동기화 */
  function renderDrive() {
    const q = $("#f-q").value.trim().toLowerCase();
    const st = $("#f-status").value, fo = $("#f-folder").value;
    const hit = files.filter((f) => {
      if (st && f.status !== st) return false;
      if (fo && f.folder !== fo) return false;
      if (!q) return true;
      const hay = [f.title, f.note, f.folder, ...f.cards, ...f.cards.map((c) => (BY_ID.get(c) || {}).title || "")].join(" ").toLowerCase();
      return hay.includes(q);
    });
    // 처리 날짜별 묶음: 대기(날짜 없음)를 맨 위, 그다음 최신 날짜 순
    const groups = new Map();
    hit.forEach((f) => { const k = f.syncedAt || ""; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f); });
    const keys = [...groups.keys()].sort((a, b) => (a === "" ? -1 : b === "" ? 1 : b.localeCompare(a)));
    const latest = files.map((f) => f.syncedAt || "").filter(Boolean).sort().pop();
    const out = keys.map((k) => {
      const list = groups.get(k).sort((a, b) => (a.status === b.status ? a.title.localeCompare(b.title, "ko") : a.status.localeCompare(b.status)));
      const tally = Object.keys(STATUS).map((s) => [s, list.filter((f) => f.status === s).length]).filter(([, n]) => n)
        .map(([s, n]) => `${STATUS[s]} ${n}`).join(" · ");
      const cardsN = list.reduce((n, f) => n + f.cards.length, 0);
      return el("div", { class: "box" },
        el("div", { class: "group-h" },
          el("b", { text: k ? `${k} 처리` : "처리 대기" }),
          k && k === latest ? badge("new", "새로 추가된 기록") : null,
          el("span", { text: `파일 ${list.length}개 (${tally})${cardsN ? ` → 카드 ${cardsN}장` : ""}` })),
        el("table", {},
          el("thead", {}, el("tr", {}, ["파일", "폴더", "상태", "만든 카드", "메모"].map((h) => el("th", { text: h })))),
          el("tbody", {}, list.map((f) => el("tr", {},
            el("td", { class: "file" }, el("a", { href: driveUrl(f.id), target: "_blank", rel: "noopener", text: f.title })),
            el("td", { text: f.folder }),
            el("td", {}, badge(f.status, STATUS[f.status] || f.status)),
            el("td", { class: "cards" }, f.cards.length ? f.cards.map(cardLink) : "—"),
            el("td", { class: "note", text: f.note || "" }))))));
    });
    $("#drive").replaceChildren(...(out.length ? out : [el("p", { class: "empty", text: "조건에 맞는 파일이 없습니다." })]));
  }

  /* 작업 기록 */
  function renderEvents() {
    const rows = [...EVENTS].sort((a, b) => b.date.localeCompare(a.date)).map((e) => {
      const where = /^https:\/\//.test(e.where || "") ? el("a", { href: e.where, target: "_blank", rel: "noopener", text: "열기" }) : e.where || "—";
      return el("tr", {},
        el("td", { class: "date", text: e.date }),
        el("td", { text: KIND[e.kind] || e.kind }),
        el("td", { text: e.what }),
        el("td", { class: "file" }, where),
        el("td", {}, badge(e.result, RESULT[e.result] || e.result)),
        el("td", { class: "note", text: e.note || "" }));
    });
    $("#events").replaceChildren(rows.length
      ? el("div", { class: "box" }, el("table", {},
          el("thead", {}, el("tr", {}, ["날짜", "종류", "내용", "위치", "결과", "메모"].map((h) => el("th", { text: h })))),
          el("tbody", {}, rows)))
      : el("p", { class: "empty", text: "작업 기록이 없습니다." }));
  }

  /* 탭 (주소 #releases / #drive / #events 로 바로 열 수 있음) */
  function showTab(name) {
    if (!["releases", "drive", "events"].includes(name)) name = "releases";
    document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
    document.querySelectorAll(".panel").forEach((p) => (p.hidden = p.id !== `p-${name}`));
    if (location.hash !== `#${name}`) history.replaceState(null, "", `#${name}`);
  }
  document.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => showTab(b.dataset.tab)));
  window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));

  const folders = [...new Set(files.map((f) => f.folder))].sort();
  $("#f-folder").append(...folders.map((f) => el("option", { value: f, text: f })));
  ["#f-q", "#f-status", "#f-folder"].forEach((s) => $(s).addEventListener("input", renderDrive));

  renderSummary();
  renderReleases();
  renderDrive();
  renderEvents();
  showTab(location.hash.slice(1));
})();
