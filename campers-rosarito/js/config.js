/* ============================================================
   DATOS EDITABLES — todo el sitio se actualiza desde aquí.
   Las fotos van en assets/img/<carpeta>/ con el nombre indicado.
   ============================================================ */

/* ---- Atajos para no escribir cada foto a mano ---- */
// nums("otros/", 3) -> ["otros/01.jpg", "otros/02.jpg", "otros/03.jpg"]
const nums = (prefijo, n, ext = "jpg") =>
  Array.from(
    { length: n },
    (_, i) => `${prefijo}${String(i + 1).padStart(2, "0")}.${ext}`,
  );

// n fotos sueltas con la misma categoría y descripción
const sueltas = (cat, alt, n, carpeta = cat) =>
  nums(carpeta + "/", n).map((src) => ({ src, cat, alt }));

// un grupo de n fotos del mismo trabajo (ej. campers/azul_01.jpg ... azul_03.jpg)
const grupo = (cat, titulo, prefijo, n) => ({
  src: nums(`${cat}/${prefijo}_`, n),
  cat,
  alt: titulo,
  titulo,
});

// proceso("carroceria/puerta", "Título") -> puerta_01.jpg, puerta_02.jpg, puerta_03.jpg con etiquetas Antes / Proceso / Después
const proceso = (
  prefijo,
  titulo,
  etiquetas = ["Antes", "Proceso", "Después"],
) => ({
  titulo,
  etapas: etiquetas.map((etiqueta, i) => ({
    src: `${prefijo}_${String(i + 1).padStart(2, "0")}.jpg`,
    etiqueta,
  })),
});

const SITE = {
  // ⚠ PROVISIONAL: reemplaza por los datos reales del negocio
  whatsapp: "6616162459", // formato internacional sin "+": 52XXXXXXXXXX
  telefono: "661 616 2459", // como quieres que se vea, ej. "661 000 0000"
  facebook:
    "https://www.facebook.com/profile.php?id=61580969190103&sk=followers&locale=es_LA", // pon aquí la URL de la página
  direccion:
    "colonia Lucio blanco Calle Guillermo Troncoso 2255, Rosarito, Mexico, 22710", // dirección física del taller
  horarios:
    "Lunes-Vernes (9:00am-5:00pm) \nSabado (9:00am-2:00pm) \nDomingo (Cerrado) ", // ej. "Lun–Sáb 9:00–18:00"
  mapa: "32.3708029, -117.0527551", // dirección o lugar para Google Maps

  // Categorías de la galería (los ids de servicios también cuentan como categorías)
  categorias: [
    { id: "campers", nombre: "Campers" },
    { id: "racks", nombre: "Racks" },
    { id: "carroceria", nombre: "Carrocería" },
    { id: "otros", nombre: "Otros proyectos" },
  ],

  // Para agregar un servicio: copia un bloque. Su carrusel y su galería se crean solos.
  servicios: [
    // Campers
    {
      id: "campers",
      titulo: "Campers",
      color: "#1a4a6b",
      texto:
        "Restauración e instalación de campers para camionetas pickup, en distintos diseños y configuraciones.",
      fotos: [
        "campers/galeria/01.jpg",
        "campers/galeria/02.jpg",
        "campers/02g_01.jpg",
        "campers/17g_01.jpg",
        "campers/13g_01.jpg",
        "campers/galeria/07.jpg",
      ],
    },
    // Racks
    {
      id: "racks",
      titulo: "Racks",
      color: "#1a4a6b",
      texto:
        "Restauración e instalación de racks para camionetas, en diferentes estructuras y configuraciones.",
      fotos: [
        "racks/galeria/10.jpg",
        "racks/galeria/03.jpg",
        "racks/galeria/05.jpg",
        "racks/galeria/11.jpg",
        "racks/galeria/09.jpg",
        "racks/09g_02.jpg",
      ],
    },
    // Otros Trabajos
    {
      id: "otros",
      titulo: "Otros trabajos",
      color: "#1a4a6b",
      texto: "Restauración e intalación de cualquier otro tipo de trabajo",
      fotos: [
        "otros/02g_03.jpg",
        "otros/07g_03.jpg",
        "otros/06g_02.jpg",
        "otros/04g_02.jpg",
        "otros/09g_01.jpg",
        "otros/03.jpg",
      ],
    },
    // Carrocería
    {
      id: "carroceria",
      titulo: "Trabajos de carrocería" /* ...lo que ya tienes... */,
      fotos: [],
      color: "#1a4a6b",
      trabajos: [
        proceso("carroceria/02g", "Reparación de puerta"),
        proceso("carroceria/01g", "Pintado de techo"),
        proceso("carroceria/03g", "Reparación de parte trasera del coche"),
        /*proceso("carroceria/puerta", "Puerta con pintura nueva", [
          "Antes",
          "Lijado",
          "Pintura",
          "Después",
        ]),*/
      ],
    },
  ],

  // Fotos extra solo para la galería
  galeriaExtra: [
    grupo("campers", "", "04g", 2),
    grupo("campers", "", "02g", 2),
    grupo("campers", "", "05g", 2),
    grupo("campers", "", "08g", 2),
    grupo("campers", "", "13g", 2),
    grupo("campers", "", "14g", 2),
    grupo("campers", "", "15g", 3),
    grupo("campers", "", "17g", 2),
    grupo("campers", "", "18g", 4),
    grupo("campers", "", "20g", 2),
    grupo("campers", "", "21g", 2),
    ...sueltas("campers", "Camper", 11, "campers/galeria"),

    ...sueltas("racks", "Racks", 11, "racks/galeria"),
    grupo("racks", "", "09g", 2),
    grupo("racks", "", "13g", 2),

    grupo("otros", "", "01g", 3),
    grupo("otros", "", "02g", 3),
    grupo("otros", "", "04g", 2),
    grupo("otros", "", "05g", 2),
    grupo("otros", "", "06g", 2),
    grupo("otros", "", "07g", 3),
    grupo("otros", "", "08g", 3),
    grupo("otros", "", "09g", 2),

    grupo("carroceria", "", "01g", 3),
    grupo("carroceria", "", "02g", 3),
    grupo("carroceria", "", "03g", 2),
  ],
};
