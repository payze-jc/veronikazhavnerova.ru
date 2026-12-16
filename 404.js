(function () {
  var path = location.pathname;
  if (path === "/en" || path.indexOf("/en/") === 0) {
    document.documentElement.lang = "en";
    document.title = "Page not found — Veronika Zhavnerova";
    var h = document.querySelector("h1");
    var p = document.querySelector("p");
    var a = document.querySelector("a.btn");
    var img = document.querySelector("img");
    if (h) h.textContent = "Page not found";
    if (p) p.textContent = "This page does not exist. All information is on the home page.";
    if (a) { a.textContent = "Home"; a.href = "https://veronikazhavnerova.ru/"; }
    if (img) img.alt = "Veronika Zhavnerova";
  }
})();
