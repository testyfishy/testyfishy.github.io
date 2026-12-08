/* PREVIEW ONLY, never published: compares font pairings on the real page. Open index.html?fontlab.
   Loads the candidates from Google Fonts for this preview; the published site will self-host the chosen
   files (no third-party requests for visitors). */
(function () {
  var sets = {
    A: { name: "A  Signal: Oxanium + IBM Plex", d: "Oxanium", b: "IBM Plex Sans", m: "IBM Plex Mono",
         q: "family=Oxanium:wght@500;600;700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@400;500;600" },
    B: { name: "B  Terminal: Chakra Petch + Plex Mono", d: "Chakra Petch", b: "IBM Plex Sans", m: "IBM Plex Mono",
         q: "family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@400;500;600" },
    C: { name: "C  Megacorp: Michroma + Inter + JetBrains Mono", d: "Michroma", b: "Inter", m: "JetBrains Mono",
         q: "family=Michroma&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;500;600" },
    D: { name: "D  Brutalist: Big Shoulders + Space Grotesk + Space Mono", d: "Big Shoulders Display", b: "Space Grotesk", m: "Space Mono",
         q: "family=Big+Shoulders+Display:wght@600;700;800&family=Space+Grotesk:wght@400;600&family=Space+Mono:wght@400;700" }
  };
  var l = document.createElement("link"); l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?" + Object.keys(sets).map(function (k) { return sets[k].q; }).join("&") + "&display=swap";
  document.head.appendChild(l);
  function apply(k) {
    var s = sets[k], r = document.documentElement.style;
    r.setProperty("--font-display", '"' + s.d + '", sans-serif');
    r.setProperty("--font-body", '"' + s.b + '", sans-serif');
    r.setProperty("--font-mono", '"' + s.m + '", monospace');
    document.querySelectorAll(".fontlab button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.k === k); });
    try { history.replaceState(null, "", "?fontlab=" + k + location.hash); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div"); bar.className = "fontlab";
    bar.setAttribute("style", "position:fixed;right:12px;bottom:12px;z-index:99;display:grid;gap:6px;padding:10px;background:#000;border:1px solid #2f6bff;font:12px/1.3 ui-monospace,monospace");
    bar.innerHTML = '<div style="color:#6b95ff;letter-spacing:.15em">FONT PREVIEW</div>';
    Object.keys(sets).forEach(function (k) {
      var b = document.createElement("button"); b.dataset.k = k; b.textContent = sets[k].name;
      b.setAttribute("style", "text-align:left;background:#04060b;color:#dfe4ee;border:1px solid #1f3a7a;padding:6px 8px;cursor:pointer;font:inherit");
      b.onclick = function () { apply(k); }; bar.appendChild(b);
    });
    document.body.appendChild(bar);
    var m = /fontlab=([A-D])/.exec(location.search); apply(m ? m[1] : "A");
  });
})();
