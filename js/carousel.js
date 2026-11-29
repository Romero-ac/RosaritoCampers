/* Carrusel reutilizable (scroll-snap: táctil nativo) + render de servicios */
function initCarousel(root, items) {
  const t = $(".car-track", root),
    dots = $(".dots", root),
    n = items.length;
  let i = 0;
  t.innerHTML = items
    .map(
      (p, k) =>
        `<button class="car-slide" data-i="${k}" aria-label="Ampliar foto ${k + 1} de ${n}">${img(p.src, p.alt)}</button>`,
    )
    .join("");
  dots.innerHTML = items
    .map((_, k) => `<button aria-label="Ir a la foto ${k + 1}"></button>`)
    .join("");
  const go = (k) =>
    t.scrollTo({ left: ((k + n) % n) * t.clientWidth, behavior: "smooth" });
  const mark = () => {
    i = Math.round(t.scrollLeft / t.clientWidth);
    $$("button", dots).forEach((b, k) =>
      b.setAttribute("aria-current", k === i),
    );
  };
  t.addEventListener("scroll", mark, { passive: true });
  mark();
  $(".car-prev", root).onclick = () => go(i - 1);
  $(".car-next", root).onclick = () => go(i + 1);
  $$("button", dots).forEach((b, k) => (b.onclick = () => go(k)));
  t.onclick = (e) => {
    const s = e.target.closest(".car-slide");
    if (s) LB.open(items, +s.dataset.i);
  };
}

const lista = $("#servicios-lista");
if (lista) {
  lista.innerHTML = SITE.servicios
    .map(
      (s) => `<article class="svc reveal" id="${s.id}" style="--acc:${s.color}">
<div class="svc-info"><div><h3>${s.titulo}</h3><p>${s.texto}</p></div>
<a class="btn btn-dark" href="galeria.html#${s.id}">Ver en la galería →</a></div>
<div class="car" role="region" aria-roledescription="carrusel" aria-label="Fotos de ${s.titulo}">
<div class="car-track" tabindex="0"></div>
<button class="car-btn car-prev" aria-label="Foto anterior">‹</button><button class="car-btn car-next" aria-label="Foto siguiente">›</button>
<div class="dots"></div></div></article>`,
    )
    .join("");
  $$(".svc", lista).forEach((el, k) => {
    const s = SITE.servicios[k];
    initCarousel(
      el,
      s.fotos.map((f, j) => ({ src: f, alt: `${s.titulo}: trabajo ${j + 1}` })),
    );
  });
  bind(lista);
  observe();
}

/* Carrusel circular con fotos vecinas visibles (laptop y escritorio) */
document.querySelectorAll(".car").forEach((car) => {
  const track = car.querySelector(".car-track");
  const reales = [...car.querySelectorAll(".car-slide")];
  const n = reales.length;
  if (n < 2) return;
  const dots = [...car.querySelectorAll(".dots button")];

  // Copias de las 2 últimas fotos al inicio y de las 2 primeras al final (efecto circular)
  const copia = (s) => {
    const c = s.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.tabIndex = -1;
    return c;
  };
  track.prepend(...[reales[(n - 2 + n) % n], reales[n - 1]].map(copia));
  track.append(...[reales[0], reales[1 % n]].map(copia));
  const todas = [...track.querySelectorAll(".car-slide")];

  let p = 2,
    t; // p = posición actual dentro de "todas" (las reales empiezan en 2)
  const izq = (k) =>
    todas[k].offsetLeft - (track.clientWidth - todas[k].offsetWidth) / 2;
  const ir = (k, suave = true) =>
    track.scrollTo({ left: izq(k), behavior: suave ? "smooth" : "instant" });
  const centroDe = (s) => s.offsetLeft + s.offsetWidth / 2;
  const marcar = () => {
    const c = track.scrollLeft + track.clientWidth / 2;
    p = todas.reduce(
      (m, s, k) =>
        Math.abs(centroDe(s) - c) < Math.abs(centroDe(todas[m]) - c) ? k : m,
      0,
    );
    todas.forEach((s, k) => s.classList.toggle("on", k === p));
    dots.forEach((d, k) =>
      d.setAttribute("aria-current", k === (((p - 2) % n) + n) % n),
    );
    clearTimeout(t);
    t = setTimeout(() => {
      // al detenerse sobre una copia, salta a la foto real sin animación
      if (p < 2) ir(p + n, false);
      else if (p >= n + 2) ir(p - n, false);
    }, 150);
  };
  car.querySelector(".car-prev").onclick = () => ir(Math.max(0, p - 1));
  car.querySelector(".car-next").onclick = () => ir(Math.min(n + 3, p + 1));
  dots.forEach((d, k) => (d.onclick = () => ir(k + 2)));
  // Clic en una foto lateral: la centra. Clic en la activa: se amplía (lo hace tu código original)
  track.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest(".car-slide"),
        k = todas.indexOf(s);
      if (s && k !== p && matchMedia("(min-width:1024px)").matches) {
        e.stopPropagation();
        ir(k);
      }
    },
    true,
  );
  track.addEventListener("scroll", marcar, { passive: true });
  addEventListener("resize", () => ir(p, false));
  ir(2, false);
  marcar();
});
