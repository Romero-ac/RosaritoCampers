/* Componentes compartidos: cabecera, pie, visor de imágenes, animaciones y enlaces */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const img = (foto, alt = "") => {
  const src = typeof foto === "string" ? foto : foto.src;
  const posicion = typeof foto === "object" ? foto.posicion : null;

  return `
    <img 
      src="assets/img/${src}" 
      alt="${alt}" 
      loading="lazy" 
      decoding="async"
      style="${posicion ? `object-position: ${posicion};` : ""}"
      onerror="this.onerror=null;this.src='assets/img/placeholder.svg'"
    >
  `;
};
const wa = (m) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(m || "Hola, me gustaría pedir información.")}`;
const ext = (a) => {
  a.target = "_blank";
  a.rel = "noopener";
};
const NAV = [
  ["Inicio", "index.html"],
  ["Servicios", "index.html#servicios"],
  ["Galería", "galeria.html"],
  ["Contacto", "index.html#contacto"],
  ["Nosotros", "nosotros.html"],
  ["Ubicación", "index.html#direccion"],
];
const here = location.pathname.split("/").pop() || "index.html";

/* Iconos */
document.documentElement.classList.add("js");
document.body.insertAdjacentHTML(
  "afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-wa" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></symbol>
<symbol id="i-tel" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>
<symbol id="i-fb" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>
<symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></symbol></svg>`,
);
const ico = (n) =>
  `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* Cabecera */
$("#site-header").innerHTML = `<div class="wrap nav">
<a class="badge" href="index.html" aria-label="Campers Rosarito, inicio"><img src="assets/img/logo.png" alt="Logotipo de Campers Rosarito" width="88" height="88"></a>
<button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span></button>
<ul id="menu">${NAV.map(([t, h]) => `<li><a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></div>`;
const burger = $(".burger"),
  menu = $("#menu");
const closeMenu = () => {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
};
burger.onclick = () =>
  burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
menu.onclick = (e) => {
  if (e.target.matches("a")) closeMenu();
};

/* Pie */
$("#site-footer").innerHTML = `<div class="wrap"><div class="ft">
<div><img class="ft-logo" src="assets/img/logo.png" alt="Logotipo de Campers Rosarito" width="96" height="96"><p>Campers, racks y carrocería para pickups.</p></div>
<div><h4>Navegación</h4><ul>${NAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
<div><h4>Contacto</h4><ul><li><a data-wa>WhatsApp</a></li><li><a data-fb>Facebook</a></li><li><a data-tel><span data-site="telefono"></span></a></li><li data-site="direccion"></li></ul></div>
</div><p class="copy">© ${new Date().getFullYear()} Campers Rosarito. Todos los derechos reservados.</p></div>`;

/* Botón flotante de WhatsApp */
document.body.insertAdjacentHTML(
  "beforeend",
  `<a class="fab" data-wa aria-label="Escribir por WhatsApp">${ico("wa")}</a>`,
);

/* Visor de imágenes (lo usan los carruseles y la galería) */
const LB = (() => {
  const d = document.createElement("dialog");
  d.className = "lb";
  d.setAttribute("aria-label", "Visor de imágenes");
  d.innerHTML = `<img alt=""><button class="lb-x" aria-label="Cerrar">✕</button><button class="lb-p" aria-label="Foto anterior">‹</button><button class="lb-n" aria-label="Foto siguiente">›</button><span class="lb-c"></span><div class="lb-t"></div>`;
  document.body.append(d);
  const th = $(".lb-t", d);
  let L = [],
    i = 0,
    x0 = 0,
    cap = "";
  const show = (n) => {
    i = (n + L.length) % L.length;
    const im = $("img", d);
    im.onerror = () => {
      im.onerror = null;
      im.src = "assets/img/placeholder.svg";
    };
    im.src = "assets/img/" + L[i].src;
    im.alt = L[i].alt;
    $(".lb-c", d).textContent =
      `${cap ? cap + " · " : ""}${i + 1} / ${L.length}`;
    $$("button", th).forEach((b, k) => b.setAttribute("aria-current", k === i));
  };
  $(".lb-x", d).onclick = () => d.close();
  $(".lb-p", d).onclick = () => show(i - 1);
  $(".lb-n", d).onclick = () => show(i + 1);
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  d.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), {
    passive: true,
  });
  d.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });
  th.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) show([...th.children].indexOf(b));
  };
  return {
    open(list, n, o = {}) {
      L = list;
      cap = o.titulo || "";
      th.innerHTML = o.thumbs
        ? list
            .map(
              (p, k) =>
                `<button aria-label="Ver foto ${k + 1}"><img src="assets/img/${p.src}" alt="" onerror="this.onerror=null;this.src='assets/img/placeholder.svg'"></button>`,
            )
            .join("")
        : "";
      show(n);
      d.showModal();
    },
  };
})();

/* Aparición suave al desplazarse */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 },
);
const observe = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));

/* Conecta WhatsApp, Facebook, teléfono, textos y mapa con SITE */
const bind = (r = document) => {
  $$("[data-wa]", r).forEach((a) => {
    a.href = wa(a.dataset.wa);
    ext(a);
  });
  $$("[data-fb]", r).forEach((a) => {
    a.href = SITE.facebook;
    ext(a);
  });
  $$("[data-tel]", r).forEach((a) =>
    SITE.telefono
      ? (a.href = "tel:" + SITE.telefono.replace(/[^\d+]/g, ""))
      : a.removeAttribute("href"),
  );
  $$("[data-site]", r).forEach(
    (e) => (e.textContent = SITE[e.dataset.site] || "Por definir"),
  );
  $$("[data-dir]", r).forEach((a) => {
    a.href =
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(SITE.mapa);
    ext(a);
  });
  const m = $("#mapa", r);
  if (m && !m.src)
    m.src =
      "https://www.google.com/maps?q=" +
      encodeURIComponent(SITE.mapa) +
      "&t=m&z=15&output=embed";
};
bind();
observe();
