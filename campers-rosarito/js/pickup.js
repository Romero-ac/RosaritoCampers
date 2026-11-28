/* Hero: la animación espera a que las imágenes estén listas y se pausa cuando el Hero no se ve */
(() => {
  const pk = document.querySelector(".pickup");
  if (!pk) return;
  const imgs = [...pk.querySelectorAll("img")];
  const listo = () => pk.classList.add("is-ready");
  Promise.allSettled(
    imgs.map((i) => (i.decode ? i.decode() : Promise.resolve())),
  ).then(listo);
  setTimeout(listo, 2500); // por si alguna imagen tarda demasiado
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([e]) => pk.classList.toggle("is-off", !e.isIntersecting),
      { threshold: 0.05 },
    ).observe(pk);
  }
})();
