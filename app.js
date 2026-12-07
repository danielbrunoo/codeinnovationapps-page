(function () {
  var P = "https://play.google.com/store/apps/details?id=br.com.codeinnovationapps.";
  var apps = [
    { id: "despesas", name: "Minhas Despesas", color: "#5b7cff", icon: "expenses-icon.png", url: P + "expenses",
      tag: "Saiba para onde o seu dinheiro vai.",
      text: "Anote cada gasto em poucos segundos, separe por categoria e acompanhe o resumo do mês. Sem planilha, sem cadastro complicado.",
      items: ["Registro rápido de despesas", "Categorias para organizar", "Resumo mensal dos gastos"] },
    { id: "som", name: "Limpador de Alto-Falante", color: "#3aa0ff", icon: "speaker-cleaner-icon.png", url: P + "speaker_cleaner",
      tag: "Som abafado depois de molhar o celular?",
      text: "Reproduz sons e frequências pensados para ajudar a expulsar água e poeira do alto-falante e devolver a clareza do áudio.",
      items: ["Ajuda a tirar água do alto-falante", "Funciona com um toque", "Leve e sem anúncios invasivos"] },
    { id: "agua", name: "Beba Água", color: "#2fd4bf", icon: "drink-water-icon.png", url: P + "drink_water",
      tag: "Um lembrete gentil, na hora certa.",
      text: "Defina sua meta diária e receba avisos ao longo do dia. Registre cada copo e veja se você está no caminho.",
      items: ["Meta diária de água", "Lembretes durante o dia", "Acompanhamento do consumo"] },
    { id: "obra", name: "ObraSmart", color: "#ffb938", icon: "obrasmart-icon.png", url: P + "obrasmart",
      tag: "Calcule a obra antes de comprar o material.",
      text: "Estime quantidades de material e custos em reais para sua obra ou reforma, e evite compras a mais ou a menos.",
      items: ["Cálculo de materiais", "Estimativa de custos em R$", "Pensado para obra e reforma"] },
    { id: "sorteio", name: "Sorteio Fácil", color: "#b06bff", icon: "easy-raffle-icon.png", url: P + "easy_raffle",
      tag: "Decidiu no acaso? Decida direito.",
      text: "Sorteie nomes ou números em segundos, para o amigo secreto, a rifa do grupo ou quem paga a conta.",
      items: ["Sorteio de nomes e números", "Resultado na hora", "Simples para qualquer idade"] },
    { id: "music", name: "Music Player", color: "#e0679f", icon: "music-player-icon.png", url: P + "music_player",
      tag: "Suas músicas, do jeito que você gosta.",
      text: "Toque as músicas que já estão no seu aparelho em uma interface limpa, sem complicação e sem precisar de internet.",
      items: ["Toca as músicas do aparelho", "Interface limpa", "Funciona offline"] }
  ];
  var img = "assets/images/";
  var chev = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20.5V3.5c0-.6.5-1 1.1-.6l16 8.5c.5.3.5 1.1 0 1.4l-16 8.5c-.6.4-1.1 0-1.1-.8Z"/></svg>';

  document.getElementById("dock").innerHTML = apps.map(function (a) {
    return '<li><a href="#vitrine" data-id="' + a.id + '" style="--c:' + a.color + '" aria-label="' + a.name + '">' +
      '<img src="' + img + a.icon + '" alt="" width="52" height="52"><span>' + a.name + '</span></a></li>';
  }).join("");

  var arrow = function (d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var slidesHtml = apps.map(function (a, k) {
    return '<section class="stage" id="' + a.id + '" style="--c:' + a.color + '" role="group" aria-roledescription="slide" aria-label="' + (k + 1) + ' de ' + apps.length + '">' +
      '<div class="stage__art"><img src="' + img + a.icon + '" alt="Ícone do app ' + a.name + '" width="220" height="220"></div>' +
      '<div class="stage__body"><p class="stage__tag">' + a.tag + '</p><h2>' + a.name.replace(/\S+-\S+/g, '<span class="nb">$&</span>') + '</h2>' +
      '<p class="stage__text">' + a.text + '</p><ul>' + a.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul>' +
      '<a class="btn" href="' + a.url + '" target="_blank" rel="noopener noreferrer">' + chev + 'Baixar ' + a.name + ' na Google Play</a></div></section>';
  }).join("");
  var dotsHtml = apps.map(function (a, k) {
    return '<button type="button" style="--c:' + a.color + '" aria-label="Ver ' + a.name + '"></button>';
  }).join("");

  document.getElementById("apps").innerHTML =
    '<div class="showcase" id="vitrine" role="region" aria-roledescription="carousel" aria-label="Vitrine de aplicativos">' +
    '<button type="button" class="nav nav--prev" aria-label="App anterior">' + arrow("M15 5l-7 7 7 7") + '</button>' +
    '<div class="showcase__view" aria-live="polite"><div class="showcase__track">' + slidesHtml + '</div></div>' +
    '<button type="button" class="nav nav--next" aria-label="Próximo app">' + arrow("M9 5l7 7-7 7") + '</button>' +
    '<div class="dots">' + dotsHtml + '</div></div>';

  document.getElementById("footer-links").innerHTML = apps.map(function (a) {
    return '<li><a href="' + a.url + '" target="_blank" rel="noopener noreferrer">' + a.name + '</a></li>';
  }).join("");
  document.getElementById("year").textContent = new Date().getFullYear();

  var root = document.documentElement, i = 0;
  var box = document.getElementById("vitrine");
  var track = box.querySelector(".showcase__track");
  var slides = box.querySelectorAll(".stage");
  var dots = box.querySelectorAll(".dots button");
  var links = document.querySelectorAll(".dock a");

  var fadeTimer;
  function place() { track.style.transform = "translateX(" + (-i * 100) + "%)"; }

  function go(n) {
    var target = (n + apps.length) % apps.length;
    var far = Math.abs(target - i) > 1;
    i = target;
    clearTimeout(fadeTimer);
    if (far) {
      track.classList.add("is-fading");
      fadeTimer = setTimeout(function () {
        track.style.transition = "none";
        place();
        void track.offsetWidth;
        track.style.transition = "";
        track.classList.remove("is-fading");
      }, 220);
    } else {
      track.classList.remove("is-fading");
      place();
    }
    root.style.setProperty("--tint", apps[i].color);
    slides.forEach(function (s, k) {
      if (k === i) { s.removeAttribute("inert"); s.removeAttribute("aria-hidden"); }
      else { s.setAttribute("inert", ""); s.setAttribute("aria-hidden", "true"); }
    });
    dots.forEach(function (d, k) { k === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"); });
    links.forEach(function (l, k) { k === i ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"); });
  }

  box.querySelector(".nav--prev").addEventListener("click", function () { go(i - 1); });
  box.querySelector(".nav--next").addEventListener("click", function () { go(i + 1); });
  dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
  links.forEach(function (l, k) {
    l.addEventListener("click", function (e) {
      e.preventDefault();
      go(k);
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === "ArrowRight") go(i + 1);
  });
  var x0 = null;
  box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
  go(0);
})();