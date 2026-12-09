// Messianic Prophecy Scoreboard — ledger rendering, filters, search, count-up.
(function () {
  "use strict";

  var data = window.PROPHECIES || [];
  var cats = window.CATEGORIES || [];
  var state = { cat: "all", q: "" };

  var ledger = document.getElementById("ledger");
  var chips = document.getElementById("chips");
  var search = document.getElementById("search");
  var results = document.getElementById("results");
  var ledgerCount = document.getElementById("ledger-count");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function catLabel(id) {
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].label;
    return id;
  }

  function countFor(id) {
    if (id === "all") return data.length;
    return data.filter(function (p) { return p.cat === id; }).length;
  }

  function norm(s) {
    return String(s).toLowerCase().replace(/[–—]/g, "-");
  }

  function matches(p) {
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = norm([p.title, p.ot, p.nt, p.quote, p.fulfillment, catLabel(p.cat)].join(" "));
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function card(p, n) {
    return (
      '<article class="card">' +
        '<div class="card-top">' +
          '<div><span class="card-idx">#' + String(n).padStart(2, "0") + '</span> · <span class="cat">' + esc(catLabel(p.cat)) + "</span></div>" +
          '<span class="badge">✓ FULFILLED</span>' +
        "</div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<div class="refs">' +
          '<div class="ref"><span class="ref-k">Prophecy · Old Testament</span><span class="ref-v">' + esc(p.ot).replace(/([^;]+;?)\s*/g, '<span class="nowrap">$1</span> ') + "</span></div>" +
          '<div class="ref ref--nt"><span class="ref-k">Fulfillment · New Testament</span><span class="ref-v">' + esc(p.nt).replace(/([^;]+;?)\s*/g, '<span class="nowrap">$1</span> ') + "</span></div>" +
        "</div>" +
        "<blockquote>“" + esc(p.quote) + "”<cite>" + esc(p.ot).replace(/([^;]+;?)\s*/g, '<span class="nowrap">$1</span> ') + " (KJV)</cite></blockquote>" +
        '<p class="fulfill">' + esc(p.fulfillment) + "</p>" +
      "</article>"
    );
  }

  function render() {
    var html = "";
    var shown = 0;
    data.forEach(function (p, i) {
      if (!matches(p)) return;
      shown++;
      html += card(p, i + 1);
    });
    ledger.innerHTML = shown ? html : '<p class="empty">No prophecies match your search.</p>';
    results.textContent = "Showing " + shown + " of " + data.length + " fulfilled prophecies";
  }

  function renderChips() {
    chips.innerHTML = cats
      .map(function (c) {
        return (
          '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
          esc(c.label) + '<span class="n">' + countFor(c.id) + "</span></button>"
        );
      })
      .join("");
  }

  chips.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cat]");
    if (!b) return;
    state.cat = b.getAttribute("data-cat");
    renderChips();
    render();
  });

  search.addEventListener("input", function () {
    state.q = norm(search.value.trim());
    render();
  });

  if (ledgerCount) ledgerCount.textContent = data.length;
  renderChips();
  render();
})();
