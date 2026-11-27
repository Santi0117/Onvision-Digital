import { site } from "./site";

export const digitalShowreel = {
  title: "onvision",
  cta: {
    label: "Saber más",
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, quiero una demo de Onvision Digital.")}`,
  },
  items: [
    {
      id: "web",
      label: "Sitios web",
      body: "Páginas web modernas que hacen que tu negocio destaque digitalmente.",
      poster: "/digital/web-pro-bafesa-cut2.png",
    },
    {
      id: "shop",
      label: "Tiendas en línea",
      body: "Catálogo, carrito, pagos en línea y panel admin. Con utilidades que las hacen únicas y personalizables.",
      poster: "/digital/ecom-firstdown-tienda-cut2.png",
    },
    {
      id: "saas",
      label: "Software a medida",
      body: "Paneles, reservas, inventario y flujos propios. Todo lo que tu operación necesite.",
      poster: "/digital/saas-clinicos-inventario-cut2.png",
    },
    {
      id: "mobile",
      label: "Apps móviles",
      body: "iPhone y Android a medida cuando el negocio necesita estar en el bolsillo del cliente.",
      poster: "/digital/mobile-run-cut5.png",
    },
  ],
} as const;

export const digitalMeeting = {
  label: "02 — Agendar",
  title: "Agenda una reunión.",
  lead: "Elige fecha y hora y cuéntanos qué necesitas. Te confirmamos por correo o WhatsApp.",
  weekdays: ["D", "L", "M", "M", "J", "V", "S"],
  months: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
  steps: {
    date: "Fecha",
    time: "Hora",
    service: "Servicio",
    details: "Tus datos",
  },
  timeLabel: "¿A qué hora?",
  /** De 9:00 a.m. a 9:00 p.m., cada hora (hora de Costa Rica). */
  times: [
    { label: "9:00 a.m.", hour: 9, minute: 0 },
    { label: "10:00 a.m.", hour: 10, minute: 0 },
    { label: "11:00 a.m.", hour: 11, minute: 0 },
    { label: "12:00 p.m.", hour: 12, minute: 0 },
    { label: "1:00 p.m.", hour: 13, minute: 0 },
    { label: "2:00 p.m.", hour: 14, minute: 0 },
    { label: "3:00 p.m.", hour: 15, minute: 0 },
    { label: "4:00 p.m.", hour: 16, minute: 0 },
    { label: "5:00 p.m.", hour: 17, minute: 0 },
    { label: "6:00 p.m.", hour: 18, minute: 0 },
    { label: "7:00 p.m.", hour: 19, minute: 0 },
    { label: "8:00 p.m.", hour: 20, minute: 0 },
    { label: "9:00 p.m.", hour: 21, minute: 0 },
  ],
  serviceLabel: "¿Qué quieres conversar?",
  services: [
    "Sitio web",
    "Tienda en línea",
    "Software a medida",
    "App móvil",
    "Consulta general",
  ],
  detailsLabel: "Tus datos",
  fields: {
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    phone: "Número",
    phonePlaceholder: "8888 8888",
    email: "Correo",
    emailPlaceholder: "hola@empresa.com",
    note: "Nota (opcional)",
    notePlaceholder: "Cuéntanos brevemente qué necesitas…",
  },
  submit: "Confirmar reunión",
  /** Solo se puede elegir de lunes a viernes (el calendario y /api/booking lo cuidan). */
  hint: "Lunes a viernes · hora de Costa Rica (GMT-6)",
} as const;

export const digitalPlans = {
  label: "02 — Precios",
  title: "Planes claros. Al alcance de tu negocio.",
  description:
    "Páginas web, tiendas, software, apps y marketing. Elige lo que necesitas, revisa qué incluye y paga mes a mes o en un solo pago.",
  period: "/ mes",
  /** Las campañas de Google y Meta: un solo pago, sin mensualidad. */
  oncePeriod: "pago único",
  onceAltSuffix: "pagando en colones",
  /** "o $180 un solo mes, sin mínimo" (Redes). */
  oneMonthLabel: "un solo mes, sin mínimo",
  /** "Por separado: $185 al mes + $80" (Packs). */
  separatelyLabel: "Por separado:",
  yearLabel: "al año",
  /** Delante del % que se ahorra pagando el año (se calcula con el precio de cada plan). */
  yearSave: "ahorras",
  /** El precio en colones es fijo (no es una conversión): lo que cobra Onvo si pagas en colones. */
  altPrefix: "o",
  altSuffix: "al mes pagando en colones",
  onceLabel: "en un solo pago",
  /** Software y apps arrancan en ese precio y suben según el alcance. */
  fromLabel: "desde",
  mostChosen: "El más elegido",
  payMonthlyCta: "Empezar con este plan",
  /** Debajo del botón de pagar, en los planes que tienen mínimo (sitios y tiendas). */
  minimumNote: "Plan mensual con mínimo de 5 meses. Después cancelas cuando quieras.",
  paySheet: {
    title: "Continuar al pago",
    categorySeparator: " · ",
    monthlyLabel: "Mensualidad",
    companyNameLabel: "Nombre de tu empresa (opcional)",
    companyNamePlaceholder: "Ej. Mi negocio S.A.",
    note: "Vas a pagar la mensualidad con Onvo (tarjeta, SINPE y más). Si prefieres pagar una sola vez, escríbenos.",
    /** Las campañas de un solo pago (Google Ads y Meta Ads). */
    onceLabel: "Pago único",
    onceNote: "Vas a pagar con Onvo (tarjeta, SINPE y más). Es un solo pago: la inversión en anuncios la pagas aparte, directo a Google o Meta.",
    /** Planes que se cobran en colones: el monto exacto, para que no haya sorpresas. */
    colonesLabel: "Se cobra en colones:",
    colonesNote: "al mes. Es un precio fijo: no cambia con el tipo de cambio.",
    colonesOnceNote: "en un solo pago. Es un precio fijo: no cambia con el tipo de cambio.",
    continueCta: "Pagar",
    continueLoading: "Abriendo el pago…",
    cancelCta: "Cancelar",
    closeAria: "Cerrar",
    errorGeneric: "No se pudo abrir el pago. Intenta de nuevo o escríbenos por WhatsApp.",
  },
  quoteCta: "Tengo una pregunta",
  /** Software y apps: primero se cotizan, después se paga. */
  meetingCta: "Agendar reunión",
  meetingHref: "#agendar",
  onceAskPrefix: "¿Prefieres pagar una sola vez?",
  onceAskLink: "Escríbenos",
  customQuotePrefix: "¿Tu proyecto necesita algo más?",
  customQuoteLink: "Pide una cotización a tu medida →",
  quoteHref: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, quiero cotizar un plan de Onvision Digital.")}`,
  /** Las pestañas (iguales al menú y al pie). */
  tabs: {
    web: "Páginas web",
    shop: "Tiendas en línea",
    software: "Software a medida",
    mobile: "Apps móviles",
    marketing: "Marketing digital",
    packs: "Packs",
  },
  /** La etiqueta sobre "Planes claros", según la pestaña. */
  eyebrows: {
    web: "Páginas web",
    shop: "Tiendas en línea",
    software: "Software",
    mobile: "Apps móviles",
    marketing: "Marketing digital",
    packs: "Packs",
  },
  groups: {
    web: {
      description:
        "Desde una página sencilla hasta un sitio completo con herramientas. Paga mes a mes o, si prefieres, en un solo pago.",
      plans: [
        {
          name: "Página estándar",
          tagline: "Para que tu negocio se vea profesional en internet.",
          price: "$35",
          priceAlt: "₡15.000",
          priceYear: "$350",
          priceFull: "$550",
          condition: "Mínimo 5 meses. Después cancelas cuando quieras.",
          checkoutId: "web-standard",
          features: [
            "Página de 1 a 3 secciones con tu marca",
            "Se ve perfecta en celular y computadora",
            "Botón de WhatsApp para recibir consultas",
            "Onvi, tu asistente con IA, atendiendo 24/7",
            "Hosting incluido; el dominio va aparte (unos $11 al año)",
            "Aparece en Google desde el primer día",
            "Formulario de contacto y enlaces a tus redes",
            "Animaciones a la medida de tu marca",
            "Carga rápida, sin esperas",
            "Panel Onvi para ver mensajes y pedir cambios",
            "La publicamos por ti, sin costo extra",
            "Soporte y cambios pequeños incluidos cada mes",
          ],
        },
        {
          name: "Página Pro",
          tagline: "Para negocios que quieren vender, recibir reservas y crecer desde su página.",
          price: "$55",
          priceAlt: "₡25.000",
          priceYear: "$550",
          priceFull: "$750",
          condition: "Mínimo 5 meses. Después cancelas cuando quieras.",
          checkoutId: "web-pro",
          highlighted: true,
          includesPrevious: "Todo lo de Página estándar, más:",
          features: [
            "Sitio de varias páginas, hecho a medida",
            "Reservas, calculadoras, filtros o mapas",
            "Onvi entrenado con la información de tu empresa",
            "Blog o noticias que tú mismo actualizas",
            "Soporte prioritario y mejoras cada mes",
            "Animaciones e interacciones más elaboradas",
            "Estadísticas de visitas y formularios conectados",
            "Diseño pensado para convertir visitas en clientes",
            "Capacitación para que manejes tu página",
          ],
        },
      ],
    },
    shop: {
      description:
        "Vende por internet con tu catálogo, carrito y pagos en línea. Paga mes a mes o en un solo pago.",
      plans: [
        {
          name: "Tienda estándar",
          tagline: "Para empezar a vender en línea.",
          price: "$50",
          priceAlt: "₡22.000",
          priceYear: "$500",
          priceFull: "$750",
          condition: "Mínimo 5 meses. Después cancelas cuando quieras.",
          checkoutId: "shop-standard",
          features: [
            "Catálogo de productos con fotos y filtros",
            "Pedidos por WhatsApp o carrito de compras",
            "Cobros con tarjeta, transferencia o SINPE",
            "Aviso de cada pedido por correo o WhatsApp",
            "Panel para cambiar precios e inventario",
            "Se ve perfecta en celular y computadora",
            "Galería de fotos en cada producto",
            "Tus productos aparecen en Google",
            "Hosting, sitio seguro y soporte cada mes",
            "Carga rápida, sin esperas",
            "La publicamos por ti, sin costo extra",
            "Panel Onvi incluido",
            "Una ronda de cambios antes de publicar",
          ],
        },
        {
          name: "Tienda Pro",
          tagline: "Tu tienda completa, lista para crecer.",
          price: "$65",
          priceAlt: "₡30.000",
          priceYear: "$650",
          priceFull: "$950",
          condition: "Mínimo 5 meses. Después cancelas cuando quieras.",
          checkoutId: "shop-pro",
          highlighted: true,
          includesPrevious: "Todo lo de Tienda estándar, más:",
          features: [
            "Productos ilimitados, con tallas, colores y variantes",
            "Carrito y pago pensados para vender más",
            "Funciones a medida: armar outfits, filtrar por liga, personalizar productos",
            "Cupones y descuentos desde tu panel",
            "Reportes de ventas y estadísticas",
            "Soporte prioritario y mejoras cada mes",
            "Capacitación para que manejes tu tienda",
            "Dos rondas de cambios antes de publicar",
          ],
        },
      ],
    },
    software: {
      description:
        "Sistemas como ClinicOS, UniLearn o Sistema Gan, hechos para tu negocio. Paga mes a mes o pide una cotización.",
      /** Se cotiza primero: el botón principal es cotizar y el otro, agendar. */
      quoteCta: "Cotizar mi sistema",
      plans: [
        {
          name: "Software a medida",
          tagline: "Un sistema hecho para cómo trabaja tu negocio.",
          price: "$130",
          priceYear: "$1.300",
          priceFull: "$1.750",
          checkoutId: "software-saas",
          highlighted: true,
          badge: "Hecho a tu medida",
          startsAt: true,
          features: [
            "Módulos a tu medida: ventas, inventario, clientes, rutas y más",
            "Usuario y contraseña para cada persona de tu equipo",
            "Permisos por usuario y conexión con otras herramientas",
            "Panel de administración hecho para ti",
            "Reportes y gráficos que puedes descargar",
            "Cobros en línea, si tu negocio los necesita",
            "Avisos por correo y dentro del sistema",
            "Tus datos protegidos y cifrados",
            "En la nube: crece contigo sin cambiar de sistema",
            "Hosting, copias de seguridad y monitoreo 24/7",
            "Capacitación y manuales para tu equipo",
            "Soporte prioritario y mejoras continuas",
            "Panel Onvi incluido",
          ],
        },
      ],
    },
    mobile: {
      description: "Apps para iPhone y Android hechas a tu medida. Paga mes a mes o en un solo pago.",
      quoteCta: "Cotizar mi app",
      plans: [
        {
          name: "App móvil",
          tagline: "Tu negocio en el celular de tus clientes.",
          price: "$150",
          priceYear: "$1.100",
          priceFull: "$1.600",
          checkoutId: "mobile-app",
          highlighted: true,
          badge: "Hecha a tu medida",
          startsAt: true,
          features: [
            "App para iPhone y Android con tu marca",
            "Te ayudamos a publicarla en App Store y Google Play",
            "Pedidos, reservas o lo que tu negocio necesite",
            "Notificaciones al instante en el celular",
            "Registro, inicio de sesión y recuperar contraseña",
            "Diseño hecho a la medida de tus clientes",
            "Funciona sin internet y se actualiza al conectarse",
            "Conectada a tu sistema o panel de administración",
            "Pagos y suscripciones dentro de la app (si aplica)",
            "Estadísticas de uso y aviso de errores",
            "Enlaces para compartir productos o contenido",
            "Capacitación, manuales y soporte cada mes",
            "Panel Onvi incluido",
          ],
        },
      ],
    },
    /**
     * Marketing: las campañas de Google y Meta se pagan una vez (con un mes de
     * ajustes y después corren solas); las redes, mes a mes con mínimo de 3.
     */
    marketing: {
      description:
        "Campañas en Google, Facebook e Instagram con un solo pago, y tus redes siempre al día. La inversión en anuncios la pagas directo a Google o Meta: no cobramos comisión sobre ella.",
      /** Las dos líneas de debajo de las tarjetas (en vez de las de siempre). */
      pie: [
        {
          antes: "¿Necesitas varias campañas u otra red?",
          enlace: "Pide una cotización a tu medida →",
          href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, quiero cotizar una campaña de marketing con Onvision Digital.")}`,
        },
        { antes: "¿Quieres una campaña nueva cada mes?", enlace: "Mira los Packs o escríbenos", linea: "packs" },
      ],
      plans: [
        {
          name: "Google Ads",
          tagline: "Que te encuentren justo cuando buscan lo que vendes.",
          icon: "lupa",
          price: "$80",
          priceAlt: "₡35.000",
          oneTime: true,
          includes: "1 mes de ajustes",
          includesAfter: "después corre sola",
          payCta: "Crear mi campaña",
          payNote: "Un solo pago, sin mensualidad. La inversión en anuncios la pagas aparte, directo a Google.",
          checkoutId: "ads-google",
          features: [
            "Campaña creada desde cero para tu negocio",
            "Palabras clave de lo que tus clientes buscan",
            "Anuncios que llevan a tu WhatsApp, página o llamada",
            "Medimos cuántas consultas te llegan del anuncio",
            "Un mes de ajustes hasta dejarla dando resultados",
            "Reporte de resultados al cerrar el mes",
            "La cuenta de anuncios queda a tu nombre",
            "Te decimos cuánto invertir según tu zona y tu competencia",
            "Después sigue corriendo sola, sin pagos extra",
          ],
        },
        {
          name: "Meta Ads",
          tagline: "Anuncios en Facebook e Instagram que llevan clientes a tu WhatsApp.",
          icon: "megafono",
          price: "$70",
          priceAlt: "₡30.000",
          oneTime: true,
          includes: "1 mes de ajustes",
          includesAfter: "después corre sola",
          payCta: "Crear mi campaña",
          payNote: "Un solo pago, sin mensualidad. La inversión en anuncios la pagas aparte, directo a Meta.",
          checkoutId: "ads-meta",
          features: [
            "Campaña en Facebook e Instagram para tu negocio",
            "Diseños de anuncio con tu marca",
            "Público elegido por zona, edad e intereses",
            "Anuncios que llevan a tu WhatsApp, página o tienda",
            "Un mes de ajustes hasta dejarla dando resultados",
            "Reporte de resultados al cerrar el mes",
            "Medimos las ventas que llegan a tu página o tienda",
            "La cuenta de anuncios queda a tu nombre",
            "Después sigue corriendo sola, sin pagos extra",
          ],
        },
        {
          name: "Redes estándar",
          tagline: "Tus redes activas y con buena imagen, sin pensar qué publicar.",
          icon: "chat",
          price: "$150",
          priceAlt: "₡67.000",
          priceYear: "$1.500",
          priceOneMonth: "$180",
          minimumNote: "Plan mensual con mínimo de 3 meses. Después cancelas cuando quieras.",
          checkoutId: "social-standard",
          features: [
            "Instagram y Facebook manejados por nosotros",
            "Contenido del mes planeado según tus metas, temporadas y promociones",
            "Calendario del mes que apruebas antes de publicar",
            "Textos y hashtags pensados para tu negocio",
            "Historias para mantener tu perfil activo durante la semana",
            "Reporte mensual de alcance y seguidores",
            "Diseños con tus colores y tu logo",
            "Reels editados con las fotos y videos que nos envías",
            "Una ronda de cambios en cada publicación",
          ],
        },
        {
          name: "Redes Pro",
          tagline: "Contenido, anuncios y mensajes: tu marketing completo en un plan.",
          icon: "corazon",
          price: "$250",
          priceAlt: "₡112.000",
          priceYear: "$2.500",
          priceOneMonth: "$300",
          minimumNote: "Plan mensual con mínimo de 3 meses. Después cancelas cuando quieras.",
          checkoutId: "social-pro",
          highlighted: true,
          badge: "Incluye Meta Ads",
          includesPrevious: "Todo lo de Redes estándar, más:",
          features: [
            "Instagram, Facebook y TikTok",
            "Más contenido y reels en las temporadas en que quieres vender más",
            "Una campaña nueva de Meta Ads cada mes (inversión aparte)",
            "Respondemos comentarios y mensajes de lunes a viernes",
            "Historias frecuentes para estar siempre presente",
            "Te decimos qué grabar con guiones para tus videos",
            "Reunión mensual de resultados y plan del próximo mes",
            "Soporte prioritario",
          ],
        },
      ],
    },
    /** Packs: página o tienda, redes y anuncios juntos, por menos que por separado. */
    packs: {
      description:
        "Tu página, tus redes y tus anuncios en una sola mensualidad, y juntos pagas menos que por separado.",
      pie: [
        {
          antes: "¿Tienes software o app con nosotros?",
          enlace: "Súmale marketing con 10% de descuento →",
          href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, tengo software o app con Onvision Digital y quiero sumar marketing con el 10% de descuento.")}`,
        },
        {
          antes: "¿Quieres armar tu propio pack?",
          enlace: "Escríbenos",
          href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, quiero armar mi propio pack con Onvision Digital.")}`,
        },
      ],
      plans: [
        {
          name: "Pack Presencia",
          tagline: "Para empezar: tu página, tus redes y tu negocio en Google.",
          icon: "web",
          price: "$160",
          priceAlt: "₡72.000",
          priceYear: "$1.600",
          separately: "$185 al mes + $80",
          minimumNote: "Plan mensual con mínimo de 6 meses. Después cancelas cuando quieras.",
          checkoutId: "pack-presencia",
          features: [
            "Página estándar, con Onvi y el Panel incluidos",
            "Redes estándar: el contenido del mes planeado para ti",
            "Tu campaña de Google Ads con 1 mes de ajustes, gratis",
            "Una sola mensualidad y una sola persona a cargo",
            "Reporte mensual de tu página y tus redes",
            "Hosting, sitio seguro y soporte cada mes",
          ],
        },
        {
          name: "Pack Ventas",
          tagline: "Para vender en línea: tienda, anuncios y redes trabajando juntos.",
          icon: "tienda",
          price: "$230",
          priceAlt: "₡103.000",
          priceYear: "$2.300",
          separately: "$270 al mes",
          minimumNote: "Plan mensual con mínimo de 6 meses. Después cancelas cuando quieras.",
          checkoutId: "pack-ventas",
          highlighted: true,
          badge: "Recomendado",
          features: [
            "Tienda estándar con cobros con tarjeta o SINPE",
            "Redes estándar: el contenido del mes planeado para ti",
            "Una campaña nueva de Meta Ads cada mes",
            "Anuncios que llevan clientes directo a tu tienda",
            "Medimos cuántas ventas llegan por los anuncios",
            "Reporte mensual de ventas, anuncios y redes",
            "Soporte prioritario",
          ],
        },
        {
          name: "Pack Crecimiento",
          tagline: "Para crecer: sitio Pro, Google, Meta y redes completas.",
          icon: "crecimiento",
          price: "$340",
          priceAlt: "₡153.000",
          priceYear: "$3.400",
          separately: "$395 al mes",
          minimumNote: "Plan mensual con mínimo de 6 meses. Después cancelas cuando quieras.",
          checkoutId: "pack-crecimiento",
          features: [
            "Página Pro o Tienda Pro, a tu elección",
            "Redes Pro: más contenido, reels y atención de mensajes",
            "Una campaña nueva de Meta Ads cada mes",
            "Una campaña nueva de Google Ads cada mes",
            "Respondemos comentarios y mensajes",
            "Reunión mensual de resultados",
            "Soporte prioritario y mejoras cada mes",
          ],
        },
      ],
    },
  },
} as const;

export type DigitalPlanGroupKey = keyof typeof digitalPlans.groups;

export const digitalFaq = {
  label: "01 — Preguntas frecuentes",
  title: "Lo que todos preguntan antes de empezar",
  description:
    "Las dudas más comunes sobre la mensualidad, el dominio y qué pasa si quieres cancelar.",
  itemPrefix: "",
  items: [
    {
      q: "¿El sitio es mío o de ustedes?",
      a: "Tuyo. Con el pago único queda a tu nombre desde que se entrega. Con la mensualidad también es tuyo, mientras la mensualidad esté al día.",
    },
    {
      q: "Si eliges la mensualidad, ¿cuál es el mínimo antes de poder cancelar?",
      a: "En sitios web y tiendas, el mínimo son 5 meses. Después de eso puedes cancelar en cualquier momento, e incluso pedir la devolución de esa mensualidad si la usaste menos de la mitad del mes. Software y apps móviles no tienen ese mínimo.",
    },
    {
      q: "¿Qué pasa si cancelo o me atraso con el pago?",
      a: "Tienes 5 días para ponerte al día antes de que se desactiven la página y los demás servicios. Ten en cuenta que la mensualidad no cubre solo la página web: incluye el mantenimiento, el pago del servicio de IA y tu espacio promocional en nuestro sitio.",
    },
    {
      q: "¿Qué cubre exactamente el soporte incluido?",
      a: "La mensualidad cubre dos cosas distintas. Por un lado, cambios sobre el sitio, que coordinamos según lo que vaya necesitando tu negocio:",
      groups: [
        {
          title: "Cambios sobre el sitio",
          points: [
            "Cambios de diseño y estructura según las necesidades del negocio.",
            "Creación y adición de nuevas secciones dentro de la página.",
            "Actualización de contenido, imágenes y elementos visuales.",
          ],
        },
        {
          title: "Y de forma ilimitada",
          points: [
            "Mantenimiento técnico y solución de errores o fallos que puedan presentarse.",
            "Atención ante posibles ataques cibernéticos o problemas de seguridad de la página.",
            "Supervisión general para mantener la página funcionando correctamente.",
          ],
        },
      ],
    },
    {
      q: "¿A nombre de quién queda el dominio?",
      a: "A tu nombre. El dominio no va incluido en la mensualidad: lo pagas tú y ronda los $11 al año (unos ₡5.000 colones). Nosotros lo dejamos comprado, configurado y apuntando a tu sitio.",
    },
    {
      q: "¿Cuánto tarda desde que pago?",
      a: "Depende bastante de qué tan rápido fluya la información de tu lado, porque el sitio es 100% personalizado. El tiempo promedio es de una semana: la idea es entregar de forma eficiente, sin bajarle a la calidad.",
    },
    {
      q: "Ya tengo página, ¿la pueden migrar?",
      a: "Sí, y sin ningún costo adicional.",
    },
    {
      q: "¿Por qué mensualidad y no un solo pago?",
      a: "La mensualidad se añadió para darle la oportunidad a los negocios de tener un servicio digital de manera más accesible. Aun así, puedes elegir la que te sirva: el pago único aparece en cada plan.",
    },
  ],
  footerText: "¿Te quedó otra duda? ",
  footerCta: "Escríbenos",
  footerHref: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, tengo una duda sobre Onvision Digital.")}`,
} as const;

/**
 * Las preguntas de /planes (textos de Daniel). Donde su documento dejaba un
 * dato por confirmar, va solo lo que el sitio ya dice en las preguntas de
 * Servicios: tiempos, cancelación, dominio, dueño y forma de pago.
 */
export const planesFaq = {
  label: "Antes de elegir",
  title: "Preguntas frecuentes",
  description: "Lo que más nos preguntan sobre los tiempos, el pago, el dominio y qué pasa si cancelas.",
  itemPrefix: "",
  items: [
    {
      q: "¿Cuánto tarda mi página?",
      a: "En promedio, una semana desde que nos envías tus textos, fotos y logo; depende de qué tan rápido fluya la información de tu lado. Las tiendas y el software dependen del proyecto: te damos la fecha exacta en la propuesta.",
    },
    {
      q: "¿Qué pasa si quiero cancelar?",
      a: "Las páginas y tiendas con plan mensual tienen un mínimo de 5 meses. Después cancelas cuando quieras, sin multas. Si cancelas o te atrasas con el pago, tienes 5 días antes de que se desactiven la página y los demás servicios. El software y las apps no tienen ese mínimo.",
    },
    {
      q: "¿El dominio está incluido?",
      a: "No: el dominio (tunegocio.com) va aparte, queda a tu nombre y cuesta alrededor de $11 al año (unos ₡5.000). Nosotros lo dejamos comprado, configurado y apuntando a tu sitio.",
    },
    {
      q: "¿Me conviene pagar mensual o una sola vez?",
      a: "Mensual si quieres empezar sin un pago grande: el hosting, el soporte y las actualizaciones van incluidos. Pago único ($550 la Página estándar, $750 la Pro) si prefieres pagar una vez.",
    },
    {
      q: "¿Puedo pagar en colones?",
      a: "Sí. La Página estándar sale en ₡15.000 al mes y la Pro en ₡25.000, un precio fijo que no cambia con el tipo de cambio. La mensualidad se paga con Onvo: tarjeta, SINPE y más.",
    },
    {
      q: "¿Tengo que saber de tecnología?",
      a: "No. Nosotros diseñamos, construimos y mantenemos todo. Tú ves tus mensajes y pedidos desde el Panel Onvi.",
    },
    {
      q: "¿De quién es la página?",
      a: "Tuya. Con el pago único queda a tu nombre desde que se entrega. Con la mensualidad también es tuya, mientras la mensualidad esté al día.",
    },
  ],
  footerText: "¿Te quedó otra duda? ",
  footerCta: "Escríbenos",
  footerHref: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola, tengo una duda sobre los planes de Onvision Digital.")}`,
} as const;
