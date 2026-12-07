/* Pragati Masale - runs first, in <head>.
   1) Marks the page as "framed" inside the Claude artifact viewer (maps can't load there).
   2) Always opens a page at the top, or at its #section if the link has one. */
(function () {
  var root = document.documentElement;
  try { if (self !== top) root.classList.add('framed'); } catch (e) { root.classList.add('framed'); }
})();
(function () {try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}function top() { var h = location.hash.slice(1), t = h && document.getElementById(h); if (t) { t.scrollIntoView(); return; } var el = document.scrollingElement || document.documentElement; el.scrollTop = 0; document.body && (document.body.scrollTop = 0); window.scrollTo(0, 0); }top();document.addEventListener("DOMContentLoaded", top);window.addEventListener("load", function () { top(); setTimeout(top, 60); setTimeout(top, 400); });window.addEventListener("pageshow", top);})();
