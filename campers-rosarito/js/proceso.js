/* Carrusel de proceso: cada slide es un trabajo con sus etapas (Antes → Proceso → Después) */
SITE.servicios
  .filter((s) => s.trabajos && s.trabajos.length)
  .forEach((s) => {
    const art = document.getElementById(s.id),
      viejo = art && art.querySelector(".car");
    if (!viejo) return;
    const T = s.trabajos,
      n = T.length;
    const box = document.createElement("div");
    box.className = "proc";
    box.setAttribute("role", "region");
    box.setAttribute("aria-roledescription", "carrusel");
    box.setAttribute("aria-label", `Proceso de trabajos: ${s.titulo}`);
    box.innerHTML = `<div class="proc-track" tabindex="0">${T.map(
      (t, j) => `<article class="proc-slide" aria-label="${t.titulo}">
<div class="proc-head"><h4>${t.titulo}</h4>${n > 1 ? `<div class="proc-nav"><span>${j + 1} / ${n}</span><button class="proc-btn proc-prev" aria-label="Trabajo anterior">‹</button><button class="proc-btn proc-next" aria-label="Trabajo siguiente">›</button></div>` : ""}</div>
<ol class="proc-steps" style="--n:${Math.min(t.etapas.length, 4)};--m:${t.etapas.length > 3 ? 2 : t.etapas.length}">${t.etapas.map((e, k) => `<li><button class="proc-ph" data-t="${j}" data-e="${k}" aria-label="Ampliar: ${e.etiqueta}, ${t.titulo}">${img(e.src, `${t.titulo}: ${e.etiqueta}`)}<span class="proc-tag">${k + 1} · ${e.etiqueta}</span></button></li>`).join("")}</ol></article>`,
    ).join("")}</div>`;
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
          t.etapas.map((e) => ({
            src: e.src,
            alt: `${t.titulo}: ${e.etiqueta}`,
          })),
          +b.dataset.e,
          { titulo: t.titulo, thumbs: true },
        );
      }
    });
    viejo.replaceWith(box);
  });
