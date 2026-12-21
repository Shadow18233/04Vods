// =====================================================================
//  ARCHIVO DE CONFIGURACIÓN ÚNICO
//  Aquí cambias el nombre, los textos de portada, tus redes, tus objetivos
//  y "Sobre mí". Después de editarlo, guarda y vuelve a subir el proyecto.
// =====================================================================

export const site = {
  // ---------- MARCA ----------
  name: "04Vods",
  tagline: "VOD reviews y mejora competitiva en Fortnite",
  logoImage: "",
  avatarImage: "",

  // Tu dirección web final, sin barra al final (para el sitemap y los enlaces de
  // compartir). Ejemplo: "https://04vods.netlify.app"
  url: "",

  // ---------- PORTADA ----------
  hero: {
    eyebrow: "Fortnite competitivo · en trío",
    title: "Aprendemos de cada partida: VOD reviews para mejorar juntos.",
    subtitle:
      "Aquí subimos las VOD reviews que hacemos con mi trío: qué salió bien, qué hay que mejorar y qué vamos a cambiar en la siguiente sesión.",
    primaryCta: { label: "Ver VOD Reviews", to: "/vod-reviews" },
    secondaryCta: { label: "Objetivos 2027", to: "/sobre-mi" },
    latestLabel: "Lo más reciente",
  },

  // ---------- CONTENIDO DE EJEMPLO ----------
  // El contenido marcado como "sample" es de ejemplo. Cuando subas el tuyo,
  // pon esto en false y los ejemplos desaparecen de toda la web de golpe.
  showSamples: false,

  // ---------- ESTADÍSTICAS ----------
  // Se calculan solas contando lo que publicas (los ejemplos no cuentan).
  // Mientras no haya contenido real, esta franja se oculta.
  showStats: true,

  // ---------- OBJETIVOS ----------
  // Cambia "current" cuando avances y sube el cambio: la barra se actualiza sola.
  // Los datos reales los ves en tu perfil de Fortnite Tracker (enlace de abajo).
  goalsTitle: "Objetivos 2027",
  trackerUrl:
    "https://fortnitetracker.com/fortnite/profile/epic/shaad%C3%B8w%20%CF%9F/epic-events/overview",
  goals: [
    {
      title: "Llegar a 1000 PR",
      current: 145, // <- PR actual (Europa)
      target: 1000,
      unit: "PR",
      note: "Meta del año. Se actualiza a mano con los datos del tracker.",
    },
    {
      title: "Días de torneo jugados",
      current: 0, // <- días de torneo que llevas en 2027
      target: 40, // <- OBJETIVO PROVISIONAL: cámbialo por el tuyo
      unit: "días",
      note: "Se cuentan con el historial de eventos de Fortnite Tracker.",
    },
  ],

  // ---------- LLAMADA FINAL ----------
  finalCta: {
    title: "¿Quieres comentar una review o unirte a la comunidad?",
    text: "Pásate por Discord o escríbeme por X. Siempre hay algo que aprender de otra partida.",
    button: { label: "Contactar", to: "/contacto" },
  },

  // ---------- SOBRE MÍ ----------
  about: {
    title: "Sobre mí",
    intro:
      "Esta web es nuestro sitio para aprender con mi trío. Subimos las VOD reviews que hacemos para que cualquiera pueda verlas, y apuntamos las cosas que hay que mejorar. El gran objetivo de 2027 es llegar a 1000 PR.",
    experience: [] as string[],
    content: [
      "VOD reviews de nuestras partidas, con errores y aciertos.",
      "Notas de qué cambiar en la siguiente sesión.",
      "Seguimiento de los objetivos de la temporada.",
    ],
    helps: [
      "Mi trío: revisamos juntos cada partida.",
      "Cualquiera que quiera aprender viendo las reviews y los errores que se repiten.",
    ],
    method: [
      "Grabamos la partida y la vemos juntos.",
      "Apuntamos errores, decisiones correctas y cosas a mejorar.",
      "Las convertimos en una o dos tareas para la siguiente sesión.",
    ],
  },

  // ---------- TESTIMONIOS (lista vacía = no se muestra la sección) ----------
  testimonials: [] as { name: string; role: string; text: string }[],

  // ---------- REDES (deja "" en las que no uses y no aparecerán) ----------
  socials: {
    youtube: "",
    twitch: "",
    tiktok: "",
    x: "https://x.com/Shadowwww333",
    discord: "https://discord.gg/yWEuWZWpA",
    discord2: "https://discord.gg/kGYeppYbj",
  },

  // ---------- ANALÍTICAS (opcional) ----------
  // Para saber cuánta gente visita la web, gratis y sin banner de cookies:
  // crea una cuenta en https://www.goatcounter.com y pon aquí tu código
  // (la parte antes de ".goatcounter.com"). Déjalo vacío para no usar analíticas.
  goatcounter: "",

  // ---------- CONTACTO ----------
  // Si no pones ni clave ni email, la página de contacto muestra solo tus redes.
  contact: {
    // Formulario gratis: https://web3forms.com (te mandan la clave por email)
    web3formsKey: "",
    email: "shadowww3021@gmail.com",
  },
};

export type Site = typeof site;
