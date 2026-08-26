(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RingiGenerator = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* PAPER_CSS_START */
  const PAPER_FONT_URL = "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=IBM+Plex+Mono:wght@400;600&display=swap";
  const PAPER_CSS = "/* Ringi paper template: editorial layout with a vermilion approval seal. */\n\n:root{\n  --paper:#f4efe4;\n  --paper-2:#ebe4d3;\n  --ink:#1b1a17;\n  --ink-2:#4a463f;\n  --rule:#bfb7a3;\n  --shu:#c8301e;\n  --shu-soft:#f3d9d3;\n  --serif:\"Shippori Mincho\",\"Hiragino Mincho ProN\",\"Yu Mincho\",serif;\n  --sans:\"Zen Kaku Gothic New\",\"Hiragino Sans\",\"Yu Gothic\",sans-serif;\n  --mono:\"IBM Plex Mono\",ui-monospace,monospace;\n}\n\n*{box-sizing:border-box}\nhtml{-webkit-text-size-adjust:100%}\nbody{\n  margin:0;\n  background:var(--paper);\n  color:var(--ink);\n  font-family:var(--sans);\n  font-size:16px;\n  line-height:1.8;\n  background-image:radial-gradient(rgba(0,0,0,.035) 1px,transparent 1px);\n  background-size:6px 6px;\n}\n.sheet{max-width:960px;margin:0 auto;padding:40px 28px 72px}\n.masthead{\n  display:grid;\n  grid-template-columns:1fr auto;\n  gap:12px;\n  align-items:end;\n  padding:18px 0 12px;\n  border-top:4px double var(--ink);\n  border-bottom:1px solid var(--ink);\n}\n.masthead h1{\n  margin:0;\n  font-family:var(--serif);\n  font-size:clamp(30px,5vw,48px);\n  font-weight:800;\n  letter-spacing:.06em;\n  line-height:1.1;\n}\n.masthead .meta{\n  color:var(--ink-2);\n  font-family:var(--mono);\n  font-size:12px;\n  line-height:1.6;\n  text-align:right;\n  white-space:normal;\n  word-break:keep-all;\n  overflow-wrap:anywhere;\n}\n.kicker{color:var(--shu);font-family:var(--mono);font-size:12px;letter-spacing:.18em;text-transform:uppercase}\nh2{\n  margin:36px 0 10px;\n  padding-left:14px;\n  border-left:6px solid var(--shu);\n  font-family:var(--serif);\n  font-size:26px;\n  font-weight:700;\n  line-height:1.3;\n}\nh3{margin:24px 0 6px;font-family:var(--serif);font-size:19px}\np{margin:0 0 12px}\n.lead{font-family:var(--serif);font-size:18px;font-weight:500}\n.box,.note-box{margin:16px 0;padding:16px 20px;border:1px solid var(--rule);background:var(--paper-2);break-inside:avoid}\n.note-box{font-size:14px}\n.note-box b{color:var(--shu)}\n.ask-box{margin:16px 0;padding:14px 18px;border:2px solid var(--shu);background:var(--paper-2)}\n.ask-box b{color:var(--shu)}\n.ask-box ol{margin:6px 0;padding-left:1.4em}\n.ask-box li{margin:6px 0}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}\n.stat{padding-top:8px;border-top:2px solid var(--ink)}\n.stat b{display:block;font-family:var(--serif);font-size:34px;line-height:1}\n.stat span{color:var(--ink-2);font-size:13px}\n.table-scroll{max-width:100%;overflow-x:auto}\ntable{width:100%;margin:8px 0 16px;border-collapse:collapse;font-size:14px}\nth,td{padding:8px 10px;border-bottom:1px solid var(--rule);text-align:left;vertical-align:top}\nth{background:var(--paper-2);font-weight:700}\ntable.small{font-size:12.5px}\ntable.small caption{margin-bottom:6px;color:var(--ink-2);font-family:var(--mono);font-size:12px;text-align:left;caption-side:top}\ntable.small th,table.small td{white-space:nowrap}\ntable.small th[scope=\"row\"],table.small thead th:first-child{position:sticky;left:0;z-index:1;background:var(--paper-2)}\ntable.wrap th,table.wrap td{white-space:normal}\ntable.wrap th[scope=\"row\"],table.wrap thead th:first-child{position:static}\n.rec-col{background:var(--shu-soft)}\n.byline{color:var(--ink-2);font-family:var(--mono);font-size:12px}\n.options{counter-reset:option}\n.options>div{position:relative;margin:10px 0;padding:14px 16px;border:1px solid var(--rule);background:#fff8}\n.options>div.rec{border:2px solid var(--shu);background:var(--shu-soft)}\n.options>div::before{counter-increment:option;content:\"案\" counter(option);color:var(--shu);font-family:var(--mono);font-size:11px;letter-spacing:.2em}\n.options>div h3{margin-top:6px}\n.reason{color:var(--ink-2);font-size:14px}\n.reason::before{content:\"理由 \";color:var(--shu);font-family:var(--mono);font-size:11px}\n.approval{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:28px}\n.approval>div{display:grid;min-height:120px;padding:10px;border:1px solid var(--ink);align-content:space-between;font-size:12px}\n.hanko{\n  display:inline-grid;\n  place-items:center;\n  width:84px;\n  height:84px;\n  border:3px solid var(--shu);\n  border-radius:50%;\n  color:var(--shu);\n  box-shadow:inset 0 0 0 2px var(--paper),inset 0 0 0 4px var(--shu);\n  font-family:var(--serif);\n  font-size:22px;\n  font-weight:800;\n  letter-spacing:.1em;\n  opacity:.92;\n  transform:rotate(-8deg);\n}\n.foot{margin-top:48px;padding-top:10px;border-top:1px solid var(--ink);color:var(--ink-2);font-family:var(--mono);font-size:11px}\n.reveal{animation:up .6s cubic-bezier(.2,.7,.2,1) both}\n.reveal:nth-child(2){animation-delay:.08s}\n.reveal:nth-child(3){animation-delay:.16s}\n@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n\n@media (max-width:640px){\n  .sheet{padding:24px 16px 48px}\n  .masthead{grid-template-columns:1fr}\n  .masthead .meta{text-align:left}\n  .approval{grid-template-columns:1fr}\n  .approval>div{min-height:88px}\n  h2{font-size:22px}\n}\n\n@media print{\n  body{background:#fff}\n  .sheet{padding:0}\n  .reveal{animation:none}\n  h2,h3{break-after:avoid;page-break-after:avoid}\n  .box,.note-box,.ask-box,.approval>div{break-inside:avoid;page-break-inside:avoid}\n  table.small{font-size:11px;table-layout:auto}\n  table.small th,table.small td{padding:4px 5px;white-space:normal}\n  table.small th[scope=\"row\"],table.small thead th:first-child{position:static}\n  table.small tr{break-inside:avoid;page-break-inside:avoid}\n  table.small thead{display:table-header-group}\n  caption{break-after:avoid;page-break-after:avoid}\n}";
  /* PAPER_CSS_END */

  const STORAGE_KEY = "ringi-generator-draft-v1";
  const OPTION_COUNT = 4;
  const AXIS_COUNT = 6;

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function text(value, fallback) {
    const normalized = String(value == null ? "" : value).trim();
    return escapeHTML(normalized || fallback || "—").replace(/\r?\n/g, "<br>");
  }

  function normalizeData(input) {
    const source = input || {};
    const options = Array.from({ length: OPTION_COUNT }, (_, index) =>
      String((source.options && source.options[index]) || "").trim()
    );
    const axes = Array.from({ length: AXIS_COUNT }, (_, row) => ({
      name: String((source.axes && source.axes[row] && source.axes[row].name) || "").trim(),
      cells: Array.from({ length: OPTION_COUNT }, (_, column) =>
        String((source.axes && source.axes[row] && source.axes[row].cells && source.axes[row].cells[column]) || "").trim()
      )
    }));
    return Object.assign({}, source, { options, axes });
  }

  function renderComparison(data) {
    const activeColumns = data.options
      .map((name, index) => ({ name, index }))
      .filter((item) => item.name);
    if (!activeColumns.length) activeColumns.push({ name: "案1", index: 0 });
    const activeRows = data.axes.filter((axis) => axis.name);
    if (!activeRows.length) activeRows.push({ name: "評価", cells: [] });

    const headings = activeColumns.map((item, visibleIndex) =>
      `<th scope="col"${visibleIndex === 0 ? ' class="rec-col"' : ""}>${text(item.name)}</th>`
    ).join("");
    const rows = activeRows.map((axis) => {
      const cells = activeColumns.map((item, visibleIndex) =>
        `<td${visibleIndex === 0 ? ' class="rec-col"' : ""}>${text(axis.cells[item.index])}</td>`
      ).join("");
      return `<tr><th scope="row">${text(axis.name)}</th>${cells}</tr>`;
    }).join("");

    return `<div class="table-scroll">
      <table class="small wrap">
        <caption>候補を同じ評価軸で比較</caption>
        <thead><tr><th scope="col">評価軸</th>${headings}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }

  function renderDocument(input) {
    const data = normalizeData(input);
    const subject = text(data.subject, "件名未入力");
    const author = text(data.author, "未入力");
    return `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>稟議 ${text(data.number, "番号未入力")} ｜ ${subject}</title>
  <link rel="stylesheet" href="${PAPER_FONT_URL}">
  <style>${PAPER_CSS}</style>
</head>
<body>
<main class="sheet">
  <header class="masthead reveal">
    <div><div class="kicker">Ringi / 稟議書</div><h1>${subject}</h1></div>
    <div class="meta">${text(data.number, "番号未入力")}<br>起票 ${text(data.createdDate, "日付未入力")} ｜ 期限 ${text(data.deadline, "日付未入力")}<br>起票者: ${author} ｜ 種別: ${text(data.documentType, "未入力")}</div>
  </header>

  <section class="reveal">
    <h2>1. 承認してほしい事項</h2>
    <p class="lead">${text(data.approvalRequest)}</p>
  </section>

  <section class="reveal">
    <h2>2. 前提知識（初見のための解説）</h2>
    <p>${text(data.background)}</p>
  </section>

  <section class="reveal">
    <h2>3. 要点（何を・なぜ）</h2>
    <p class="lead">${text(data.summary)}</p>
    <div class="grid">
      <div class="stat"><b>${text(data.amount)}</b><span>初期費用または契約規模</span></div>
      <div class="stat"><b>${text(data.effect)}</b><span>期待する成果</span></div>
      <div class="stat"><b>${text(data.period)}</b><span>実施・評価の期間</span></div>
    </div>
    <div class="note-box"><b>補足</b> ${text(data.note)}</div>
  </section>

  <section class="reveal">
    <h2>4. 比較検討（選択肢 × 評価軸）</h2>
    ${renderComparison(data)}
  </section>

  <section class="reveal">
    <h2>5. 推奨と決定理由</h2>
    <div class="options">
      <div class="rec"><h3>推奨案</h3><p>${text(data.recommendation)}</p><p class="reason">${text(data.recommendationReason)}</p></div>
      <div><h3>代替案</h3><p>${text(data.alternative)}</p><p class="reason">${text(data.alternativeReason)}</p></div>
      <div><h3>見送り案</h3><p>${text(data.rejected)}</p><p class="reason">${text(data.rejectedReason)}</p></div>
    </div>
    <div class="ask-box"><b>承認者が記録すること</b> 採用案と、最終的にその案を選んだ理由を記載してください。</div>
  </section>

  <section class="reveal">
    <h2>6. 費用・やらない場合</h2>
    <p><b>費用:</b> ${text(data.cost)}</p>
    <p><b>やらない場合:</b> ${text(data.noAction)}</p>
    <p><b>主なリスク:</b> ${text(data.risk)}</p>
  </section>

  <section>
    <h2>承認欄</h2>
    <div class="approval">
      <div><span>起票者</span><span class="byline">${author} ${text(data.createdDate, "日付未入力")}</span></div>
      <div><span>確認者所見</span><span class="byline">確認済み / 差し戻し・理由</span></div>
      <div><span>承認者の判断・理由</span><span class="hanko">承認</span></div>
    </div>
    <p class="byline">決定日: __________ ｜ 決定理由: 承認者の言葉で記録</p>
  </section>

  <footer class="foot">Ringi Template ｜ Author: {{AUTHOR}} (KADO)</footer>
</main>
</body>
</html>`;
  }

  function formToData(form) {
    const fields = {};
    new FormData(form).forEach((value, key) => { fields[key] = value; });
    fields.options = Array.from({ length: OPTION_COUNT }, (_, index) => fields[`option${index}`] || "");
    fields.axes = Array.from({ length: AXIS_COUNT }, (_, row) => ({
      name: fields[`axis${row}`] || "",
      cells: Array.from({ length: OPTION_COUNT }, (_, column) => fields[`cell${row}-${column}`] || "")
    }));
    return fields;
  }

  function restoreForm(form, data) {
    Object.keys(data || {}).forEach((key) => {
      const control = form.elements.namedItem(key);
      if (control && typeof data[key] !== "object") control.value = data[key];
    });
    (data.options || []).forEach((value, index) => {
      const control = form.elements.namedItem(`option${index}`);
      if (control) control.value = value;
    });
    (data.axes || []).forEach((axis, row) => {
      const axisControl = form.elements.namedItem(`axis${row}`);
      if (axisControl) axisControl.value = axis.name || "";
      (axis.cells || []).forEach((value, column) => {
        const cell = form.elements.namedItem(`cell${row}-${column}`);
        if (cell) cell.value = value;
      });
    });
  }

  function safeStorage(method, value) {
    try {
      if (method === "get") return localStorage.getItem(STORAGE_KEY);
      if (method === "set") localStorage.setItem(STORAGE_KEY, value);
      if (method === "remove") localStorage.removeItem(STORAGE_KEY);
    } catch (_error) {
      return null;
    }
    return true;
  }

  function init() {
    const form = document.getElementById("ringi-form");
    if (!form) return;
    const preview = document.getElementById("preview");
    const status = document.getElementById("save-status");
    let saveTimer = 0;

    const stored = safeStorage("get");
    if (stored) {
      try { restoreForm(form, JSON.parse(stored)); } catch (_error) { safeStorage("remove"); }
    } else if (!form.elements.createdDate.value) {
      form.elements.createdDate.value = new Date().toISOString().slice(0, 10);
    }

    function updatePreview() {
      preview.srcdoc = renderDocument(formToData(form));
    }

    function saveDraft() {
      const saved = safeStorage("set", JSON.stringify(formToData(form)));
      status.textContent = saved ? "下書きを保存しました" : "下書きを保存できませんでした";
    }

    form.addEventListener("input", function () {
      updatePreview();
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(saveDraft, 300);
    });

    document.getElementById("download-button").addEventListener("click", function () {
      const html = renderDocument(formToData(form));
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeName = String(form.elements.subject.value || "ringi").replace(/[\\/:*?"<>|]+/g, "-").slice(0, 80);
      link.href = url;
      link.download = `${safeName || "ringi"}.html`;
      link.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("print-button").addEventListener("click", function () {
      if (preview.contentWindow) preview.contentWindow.print();
    });

    document.getElementById("clear-button").addEventListener("click", function () {
      if (!window.confirm("保存された下書きと現在の入力を消去しますか？")) return;
      safeStorage("remove");
      form.reset();
      form.elements.createdDate.value = new Date().toISOString().slice(0, 10);
      status.textContent = "下書きを消去しました";
      updatePreview();
    });

    updatePreview();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }

  return { escapeHTML, normalizeData, renderComparison, renderDocument };
});
