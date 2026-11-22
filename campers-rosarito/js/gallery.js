/* Galería con filtros, grupos de fotos y visor */

// Fotos extra (solo galería). src como texto = foto suelta; como lista = grupo
const extra = SITE.galeriaExtra.map((e) => {
  const l = [].concat(e.src);
  return {
    cat: e.cat,
    alt: e.alt,
    titulo: e.titulo,
    fotos: l.map((src, j) => ({
      src,
      alt: l.length > 1 ? `${e.titulo || e.alt}, vista ${j + 1}` : e.alt,
    })),
  };
});

// Si una foto ya está en galeriaExtra (por ejemplo dentro de un grupo), no se repite la del carrusel
const usadas = new Set(extra.flatMap((p) => p.fotos.map((f) => f.src)));
const deServicios = SITE.servicios
  .flatMap((s) =>
    s.fotos.map((f, j) => {
      const alt = `${s.titulo}: trabajo ${j + 1}`;
      return { cat: s.id, alt, fotos: [{ src: f, alt }] };
    }),
  )
  .filter((p) => !usadas.has(p.fotos[0].src));
const ALL = [...deServicios, ...extra];

let cat = "todos";
const hash = location.hash.slice(1); // ej. galeria.html#racks abre el filtro Racks
if (SITE.categorias.some((c) => c.id === hash)) cat = hash;
const bar = $("#filtros"),
  grid = $("#grid");
bar.innerHTML = [{ id: "todos", nombre: "Todos" }, ...SITE.categorias]
  .map(
    (c) =>
      `<button class="chip" data-c="${c.id}" aria-pressed="${c.id === cat}">${c.nombre}</button>`,
  )
  .join("");

function draw() {
  const L = cat === "todos" ? ALL : ALL.filter((p) => p.cat === cat);
  const singles = L.filter((p) => p.fotos.length === 1).map((p) => p.fotos[0]);
  grid.innerHTML = L.map((p, k) => {
    const g = p.fotos.length > 1,
      name = p.titulo || p.alt;
    return `<button class="g-item${g ? " g-group" : ""}" data-i="${k}" aria-label="${g ? `Ver grupo de ${p.fotos.length} fotos: ${name}` : `Ampliar: ${name}`}">${img(p.fotos[0].src, p.fotos[0].alt)}${g ? `<span class="g-badge">${ico("layers")}${p.fotos.length} fotos</span>` : ""}${g && p.titulo ? `<span class="g-cap">${p.titulo}</span>` : ""}</button>`;
  }).join("");
  grid.onclick = (e) => {
    const b = e.target.closest(".g-item");
    if (!b) return;
    const p = L[+b.dataset.i];
    if (p.fotos.length > 1)
      LB.open(p.fotos, 0, { titulo: p.titulo, thumbs: true });
    else LB.open(singles, singles.indexOf(p.fotos[0]));
  };
}
bar.onclick = (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  cat = b.dataset.c;
  location.replace("#" + (cat === "todos" ? "" : cat));
  $$(".chip", bar).forEach((x) => x.setAttribute("aria-pressed", x === b));
  draw();
};
draw();
if (cat !== "todos") bar.scrollIntoView();
