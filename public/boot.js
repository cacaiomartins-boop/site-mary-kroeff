// Decide, antes de a página aparecer, se haverá animação e abertura.
(function () {
  var d = document.documentElement;
  var forcar = /[?&]motion=1/.test(location.search);
  var reduzir = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzir && !forcar) return;
  d.classList.add("motion");
  var visto = false;
  try { visto = !!sessionStorage.getItem("mk_intro"); } catch (e) {}
  // a abertura só aparece na página inicial (quem chega num artigo vai direto ao texto)
  if ((!visto && location.pathname === "/") || /[?&]intro=1/.test(location.search)) {
    d.classList.add("intro");
    // trava de segurança: se algo falhar, a abertura nunca fica presa
    setTimeout(function () { d.classList.remove("intro"); }, 7000);
  }
})();
