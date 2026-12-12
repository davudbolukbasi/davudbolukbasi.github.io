// Shows one language at a time. ?lang=tr|en wins; any other ?lang value falls back to English;
// without ?lang the browser language decides (Turkish -> tr, anything else -> en).
// Also sets <html lang>, the page title and the meta description from data-title-<lang> / data-desc-<lang>.
// Without JavaScript both languages stay visible.
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "en").toLowerCase();
  var lang;
  if (q !== null) lang = q === "tr" ? "tr" : "en";
  else lang = nav.indexOf("tr") === 0 ? "tr" : "en";
  var root = document.documentElement;
  root.lang = lang;
  document.body.classList.add("lang-" + lang);
  var title = root.getAttribute("data-title-" + lang);
  if (title) document.title = title;
  var desc = root.getAttribute("data-desc-" + lang);
  var meta = document.querySelector('meta[name="description"]');
  if (desc && meta) meta.setAttribute("content", desc);
  var links = document.querySelectorAll(".langs a");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("data-lang") === lang) links[i].classList.add("on");
  }
  // Keep the chosen language when moving between pages.
  var inner = document.querySelectorAll("a[data-keep-lang]");
  for (var j = 0; j < inner.length; j++) {
    var href = inner[j].getAttribute("href");
    if (href.indexOf("?") < 0) inner[j].setAttribute("href", href + "?lang=" + lang);
  }
})();
