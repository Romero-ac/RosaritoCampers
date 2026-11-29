/* Carrusel de proceso: cada slide es un trabajo con sus fotos; la última lleva la etiqueta "Resultado" */
const MAX_FOTOS = 6;
const num = (pre, i) => `${pre}_${String(i + 1).padStart(2, "0")}.jpg`;
const existe = (src) =>
  new Promise((ok) => {
    const im = new Image();
    im.onload = () => ok(true);
    im.onerror = () => ok(false);
    im.src = "assets/img/" + src;
  });

// Fotos de un trabajo: lista manual, cantidad fija o detección automática (01, 02, 03… hasta la primera que falte)
async function fotosDe(t) {
  if (t.etapas) return t.etapas.map((e) => ({ src: e.src || e }));
  if (t.n)
    return Array.from({ length: t.n }, (_, i) => ({ src: num(t.prefijo, i) }));
  const hay = await Promise.all(
    Array.from({ length: MAX_FOTOS }, (_, i) => existe(num(t.prefijo, i))),
  );
  const fotos = [];
  for (let i = 0; i < MAX_FOTOS && hay[i]; i++)
    fotos.push({ src: num(t.prefijo, i) });
  return fotos;
}

SITE.servicios
  .filter((s) => s.trabajos && s.trabajos.length)
  .forEach(async (s) => {
    const art = document.getElementById(s.id),
      viejo = art && art.querySelector(".car");
    if (!viejo) return;
    viejo.style.display = "none"; // oculta el carrusel normal mientras se arma este
    const T = (
      await Promise.all(
        s.trabajos.map(async (t) => ({ ...t, fotos: await fotosDe(t) })),
      )
    ).filter((t) => t.fotos.length);
    if (!T.length) {
      viejo.style.display = "";
      return;
    } // sin fotos: se queda el carrusel normal
    const n = T.length;
    const alt = (t, k) =>
      `${t.titulo}: ${k === t.fotos.length - 1 ? "resultado" : "foto " + (k + 1)}`;
    const box = document.createElement("div");
    box.className = "proc";
    box.setAttribute("role", "region");
    box.setAttribute("aria-roledescription", "carrusel");
    box.setAttribute("aria-label", `Proceso de trabajos: ${s.titulo}`);
    box.innerHTML = `<div class="proc-track" tabindex="0">${T.map((t, j) => {
      const len = t.fotos.length;
      return `<article class="proc-slide" aria-label="${t.titulo}">
<div class="proc-head"><h4>${t.titulo}</h4>${n > 1 ? `<div class="proc-nav"><span>${j + 1} / ${n}</span><button class="proc-btn proc-prev" aria-label="Trabajo anterior">‹</button><button class="proc-btn proc-next" aria-label="Trabajo siguiente">›</button></div>` : ""}</div>
<ol class="proc-steps" style="--n:${Math.min(len, 4)};--m:${len > 3 ? 2 : len};--ar:${len < 3 ? "3/2" : "4/3"}">${t.fotos.map((f, k) => `<li><button class="proc-ph" data-t="${j}" data-e="${k}" aria-label="Ampliar: ${alt(t, k)}">${img(f.src, alt(t, k))}${k === len - 1 ? '<span class="proc-tag">Resultado</span>' : ""}</button></li>`).join("")}</ol></article>`;
    }).join("")}</div>`;
    const track = box.querySelector(".proc-track");
    const actual = () => Math.round(track.scrollLeft / track.clientWidth);
    const ir = (k) =>
      track.scrollTo({
        left: ((k + n) % n) * track.clientWidth,
        behavior: "smooth",
      });
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("proc-prev")) ir(actual() - 1);
      else if (b.classList.contains("proc-next")) ir(actual() + 1);
      else if (b.classList.contains("proc-ph")) {
        const t = T[+b.dataset.t];
        LB.open(
          t.fotos.map((f, k) => ({ src: f.src, alt: alt(t, k) })),
          +b.dataset.e,
          { titulo: t.titulo, thumbs: true },
        );
      }
    });
    viejo.replaceWith(box);
  });
