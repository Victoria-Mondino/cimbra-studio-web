/** Páginas de servicio (en español). Cada una apunta a una búsqueda distinta en Google. */
import type { ProjectId } from "./config";
import type { Faq } from "./types";
import { moreServices } from "./services-more";

export type ServicePage = {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  wa: string;
  project: { id: ProjectId; text: string };
  signs: { title: string; items: ReadonlyArray<string> };
  includes: { title: string; items: ReadonlyArray<{ title: string; text: string }> };
  sections: ReadonlyArray<{ title: string; body: ReadonlyArray<string> }>;
  faqs: ReadonlyArray<Faq>;
};

const mainServices: ReadonlyArray<ServicePage> = [
  {
    slug: "tiendas-online",
    name: "Tiendas online",
    seo: {
      title: "Diseño de tiendas online en Argentina",
      description: "Diseño de tiendas online con catálogo, carrito, pagos y envíos para negocios de Argentina y Latinoamérica. Pedí tu presupuesto por WhatsApp.",
    },
    h1: "Diseño de tiendas online para vender sin estar pendiente del chat",
    intro: "Tus clientes ven los productos, eligen, pagan y te llega el pedido listo para preparar. Vos dejás de contestar “¿precio?” veinte veces por día.",
    wa: "¡Hola! Quiero un presupuesto para una tienda online.",
    project: { id: "namy", text: "Ñamy, tienda de alimento para mascotas: catálogo con filtros por edad, carrito y promociones." },
    signs: {
      title: "Te conviene si…",
      items: [
        "Vendés por Instagram o WhatsApp y ya no das abasto con los mensajes.",
        "Tenés un local y querés vender también fuera de tu ciudad.",
        "Vendés por mayor y necesitás que tus clientes armen el pedido solos.",
        "Ya tenés una tienda, pero es lenta o la gente abandona el carrito.",
      ],
    },
    includes: {
      title: "Qué puede tener tu tienda",
      items: [
        { title: "Catálogo fácil de recorrer", text: "Categorías, buscador, filtros y variantes como talle, color o peso." },
        { title: "Pagos de tu país", text: "Mercado Pago, transferencia u otro medio que usen tus clientes." },
        { title: "Envíos y retiro", text: "Costos por zona, envío gratis desde un monto o retiro en el local." },
        { title: "Promociones", text: "Descuentos, cupones y combos." },
        { title: "Panel para administrarla", text: "Cargás productos, cambiás precios y ves los pedidos." },
        { title: "Fichas preparadas para Google", text: "Cada producto con su título, descripción y datos de precio y stock." },
      ],
    },
    sections: [
      {
        title: "¿WooCommerce o tienda a medida?",
        body: [
          "WooCommerce funciona sobre WordPress. Conviene cuando querés un panel conocido, muchas extensiones disponibles y la posibilidad de que otra persona la mantenga en el futuro.",
          "Una tienda a medida conviene cuando la velocidad es clave o cuando la forma de comprar es particular: productos que se arman, precios por cliente o pedidos por mayor.",
          "Antes de presupuestar te decimos cuál elegiríamos para tu caso y por qué.",
        ],
      },
      {
        title: "Qué hace que una tienda venda",
        body: [
          "Que se entienda en el celular, que cargue rápido y que el costo total aparezca antes del último paso. También que la persona sepa cuándo llega, cómo cambia un producto y a quién le escribe si tiene un problema.",
          "Diseñamos la tienda alrededor de esas respuestas, no de los adornos.",
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto cuesta una tienda online en Argentina?", a: "Depende de la cantidad de productos, las variantes, los medios de pago y envío y si hay que cargar todo de cero. Con esos datos te pasamos un presupuesto por escrito. Aparte del desarrollo, tené en cuenta el dominio, el alojamiento y la comisión del medio de pago." },
      { q: "¿Qué necesito tener para empezar?", a: "La lista de productos con precio, fotos y tu logo si ya lo tenés. Si te falta algo, arrancamos con lo que haya y te decimos cómo conseguir el resto." },
      { q: "¿Puedo vender a otros países?", a: "Se puede preparar para eso: moneda, medio de pago y envíos de cada país. Lo vemos según a dónde quieras llegar." },
      { q: "¿La tienda se conecta con Instagram y Facebook?", a: "Sí, se puede sincronizar el catálogo con Meta para etiquetar productos y usarlo en anuncios. La aprobación final de la cuenta la da Meta." },
    ],
  },
  {
    slug: "landing-pages",
    name: "Landing pages",
    seo: {
      title: "Diseño de landing pages que convierten",
      description: "Diseño de landing pages para campañas, lanzamientos y servicios en Argentina y Latinoamérica. Una página, un objetivo. Pedí tu presupuesto.",
    },
    h1: "Diseño de landing pages: una página, un solo objetivo",
    intro: "Si pagás anuncios y los mandás a tu Instagram o a una portada llena de links, perdés gente en el camino. Una landing los lleva directo a comprar, reservar o escribirte.",
    wa: "¡Hola! Quiero un presupuesto para una landing page.",
    project: { id: "hierro", text: "Hierro, hamburguesería: la hamburguesa se arma al bajar y termina en el pedido." },
    signs: {
      title: "Te conviene si…",
      items: [
        "Vas a hacer publicidad en Instagram, Facebook o Google.",
        "Lanzás un producto, un curso o un evento con fecha.",
        "Ofrecés un servicio y querés recibir consultas, no visitas.",
        "Querés probar una idea antes de invertir en un sitio completo.",
      ],
    },
    includes: {
      title: "Qué lleva una buena landing",
      items: [
        { title: "Una promesa clara", text: "En la primera pantalla se entiende qué ofrecés, para quién y qué hacer." },
        { title: "Pruebas", text: "Fotos, trabajos, opiniones de tus clientes y respuestas a las dudas de siempre." },
        { title: "Un botón que se repite", text: "WhatsApp, formulario, reserva o pago. Uno solo, el que te sirva." },
        { title: "Medición", text: "Sabés cuánta gente entró y cuánta tocó el botón." },
        { title: "Carga rápida", text: "Pensada para quien entra desde un anuncio con datos móviles." },
        { title: "El mismo mensaje que el anuncio", text: "Lo que prometiste afuera es lo primero que se lee adentro." },
      ],
    },
    sections: [
      {
        title: "Landing page o página web: cuál elegir",
        body: [
          "La landing sirve para una acción puntual y suele recibir gente desde anuncios. No tiene menú con diez opciones porque cada salida es una distracción.",
          "La página web cuenta todo tu negocio y trabaja a largo plazo en Google. Muchas veces conviven: el sitio para que te encuentren y una landing para cada campaña.",
        ],
      },
      {
        title: "Antes de poner plata en publicidad",
        body: [
          "Probá la página desde tu celular, con datos y no con wifi. Pedile a alguien que no conozca tu negocio que la mire cinco segundos y te diga qué vendés. Si duda, el problema no es el anuncio.",
          "Esa prueba la hacemos con vos antes de publicar.",
        ],
      },
    ],
    faqs: [
      { q: "¿Necesito un dominio propio?", a: "Es lo recomendable, porque da confianza y te queda para siempre. Si ya tenés uno, la landing puede ir en una dirección como tudominio.com/promo." },
      { q: "¿Ustedes escriben los textos?", a: "Sí, con la información que nos des. Vos conocés a tus clientes; nosotros ordenamos el mensaje." },
      { q: "¿Manejan los anuncios de Meta o Google?", a: "Nos ocupamos de la página y de dejarla lista para medir campañas. Si ya trabajás con alguien que hace los anuncios, coordinamos con esa persona." },
      { q: "¿Puedo cambiarla después?", a: "Sí. Lo habitual es ajustarla cuando se ve qué mira la gente y dónde se va." },
    ],
  },
  {
    slug: "paginas-web",
    name: "Páginas web",
    seo: {
      title: "Diseño de páginas web para empresas y pymes",
      description: "Diseño de páginas web para empresas, pymes y profesionales de Argentina y Latinoamérica. En WordPress o a medida. Pedí tu presupuesto.",
    },
    h1: "Diseño de páginas web para empresas, pymes y profesionales",
    intro: "Antes de llamarte, te buscan. Tu página tiene que responder en un minuto qué hacés, dónde, para quién y cómo contactarte.",
    wa: "¡Hola! Quiero un presupuesto para una página web.",
    project: { id: "cabanas", text: "Cabañas Altas Cumbres: ficha de cada cabaña, galería, ubicación y actividades para decidir la escapada." },
    signs: {
      title: "Te conviene si…",
      items: [
        "Solo tenés redes sociales y te preguntan si tenés página.",
        "Tu sitio quedó viejo o no se ve bien en el celular.",
        "Te buscan en Google y aparece tu competencia.",
        "Tenés mucho para mostrar: propiedades, cabañas, servicios o trabajos.",
      ],
    },
    includes: {
      title: "Qué puede tener tu página",
      items: [
        { title: "Diseño propio", text: "Con tu marca, tus fotos y tu forma de hablar." },
        { title: "Una sección por servicio", text: "Para que cada uno tenga su lugar en Google." },
        { title: "Fichas y filtros", text: "Para propiedades, cabañas, profesionales o cualquier listado." },
        { title: "Contacto directo", text: "WhatsApp, mapa y formulario a un toque." },
        { title: "Más de un idioma", text: "Si recibís clientes o turistas de otros países." },
        { title: "Panel de edición", text: "Para cambiar textos y fotos cuando quieras." },
      ],
    },
    sections: [
      {
        title: "¿WordPress o a medida?",
        body: [
          "WordPress conviene si vas a publicar seguido, querés editar todo y preferís una herramienta que conoce mucha gente. Trabajamos con Elementor y con JetEngine cuando hay listados con filtros.",
          "A medida conviene si buscás máxima velocidad, un diseño muy particular o una función que no viene hecha.",
        ],
      },
      {
        title: "Si ya tenés un sitio",
        body: [
          "No siempre hace falta tirarlo. A veces alcanza con mejorar la velocidad, reordenar la portada o reescribir las páginas principales.",
          "Cuando sí hay que rehacerlo, cuidamos las direcciones que ya existen y las redirigimos, para no perder lo que ganaste en Google.",
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto cuesta hacer una página web?", a: "Depende de cuántas secciones tenga, si hay listados o funciones especiales y si los textos y las fotos ya están. Contanos tu caso y te pasamos un presupuesto por escrito." },
      { q: "¿El dominio y el alojamiento están incluidos?", a: "Se detallan aparte en el presupuesto, para que sepas qué pagás una vez y qué se renueva. El dominio queda a tu nombre." },
      { q: "¿Se va a ver bien en el celular?", a: "Sí. Empezamos el diseño por el celular, porque es desde donde entra la mayoría." },
      { q: "¿Pueden rehacer mi página actual?", a: "Sí. Primero la revisamos y te decimos si conviene rehacerla o mejorar lo que hay." },
    ],
  },
  {
    slug: "sistemas-de-turnos",
    name: "Sistemas de turnos",
    seo: {
      title: "Sistema de turnos online para tu negocio",
      description: "Sistemas de turnos online para consultorios, estéticas, peluquerías y servicios. Tus clientes reservan desde el celular. Pedí tu presupuesto.",
    },
    h1: "Sistema de turnos online para que tus clientes reserven solos",
    intro: "Eligen el servicio, ven los horarios libres y confirman desde el celular, incluso cuando estás atendiendo o durmiendo.",
    wa: "¡Hola! Quiero un presupuesto para un sistema de turnos.",
    project: { id: "clinica", text: "Clínica Dental Aurora: los próximos horarios libres de cada profesional se ven al entrar y se reservan con un toque." },
    signs: {
      title: "Te conviene si…",
      items: [
        "Cortás la atención para contestar “¿tenés lugar mañana?”.",
        "Anotás turnos en papel y a veces se superponen.",
        "Tus clientes te escriben fuera de horario.",
        "Trabajan varias personas y cada una tiene su agenda.",
      ],
    },
    includes: {
      title: "Qué puede tener tu sistema",
      items: [
        { title: "Servicios con duración y precio", text: "Cada reserva ocupa el tiempo que corresponde." },
        { title: "Horarios reales", text: "Solo aparecen los turnos libres, sin superposiciones." },
        { title: "Agenda por profesional", text: "Cada persona con sus días, horarios y feriados." },
        { title: "Avisos y recordatorios", text: "Para confirmar el turno y reducir ausencias." },
        { title: "Consulta y cancelación", text: "El cliente resuelve sin llamarte." },
        { title: "Seña online", text: "Si querés cobrar una parte al reservar." },
      ],
    },
    sections: [
      {
        title: "Para qué rubros sirve",
        body: [
          "Consultorios, odontólogos, psicólogos, peluquerías, estéticas, estudios de uñas y pestañas, talleres, canchas, clases particulares. Cualquier negocio que venda tiempo.",
          "También armamos sistemas con otras lógicas, como trámites, reclamos o reservas por noche.",
        ],
      },
      {
        title: "¿Una aplicación mensual o un sistema propio?",
        body: [
          "Las aplicaciones de agenda por suscripción sirven para empezar rápido. Lo que cambia con un sistema propio es que lleva tu marca, funciona como trabajás vos y se integra con tu página.",
          "Si una aplicación existente te alcanza, te lo vamos a decir.",
        ],
      },
    ],
    faqs: [
      { q: "¿Mis clientes tienen que descargar una aplicación?", a: "No. Se abre desde un link en el navegador del celular. Lo podés poner en Instagram, en WhatsApp o en tu página." },
      { q: "¿Puedo bloquear días u horarios?", a: "Sí, el sistema se hace para que manejes feriados, vacaciones y horarios especiales." },
      { q: "¿Manda recordatorios por WhatsApp?", a: "Se puede integrar. WhatsApp cobra por los mensajes automáticos, así que lo incluimos en el presupuesto para que decidas." },
      { q: "¿Los datos de los clientes están protegidos?", a: "Se guardan con acceso restringido y solo pedimos lo necesario para el turno. En salud somos especialmente cuidadosos con qué información se carga." },
    ],
  },
  {
    slug: "posicionamiento-google-ia",
    name: "Google e inteligencia artificial",
    seo: {
      title: "Posicionamiento en Google e IA (SEO)",
      description: "Posicionamiento web para aparecer en Google, ChatGPT y Gemini. SEO técnico, contenido y SEO local para Argentina y Latinoamérica.",
    },
    h1: "Posicionamiento en Google y en respuestas de inteligencia artificial",
    intro: "Cuando alguien pregunta por lo que vendés, en un buscador o en un chat, tu negocio tiene que ser fácil de encontrar, entender y citar.",
    wa: "¡Hola! Quiero que mi negocio aparezca en Google y en la IA.",
    project: { id: "hierro", text: "En cada proyecto cuidamos lo que un buscador lee primero: qué es, dónde está y qué ofrece." },
    signs: {
      title: "Te conviene si…",
      items: [
        "Buscás tu servicio en Google y no aparecés.",
        "Aparecés solo cuando buscan tu nombre.",
        "Dependés de la publicidad: cuando la cortás, se cortan las ventas.",
        "Le preguntás a ChatGPT por tu rubro y recomienda a otros.",
      ],
    },
    includes: {
      title: "En qué trabajamos",
      items: [
        { title: "Revisión técnica", text: "Que Google pueda entrar, leer e indexar cada página." },
        { title: "Búsquedas reales", text: "Qué escribe tu cliente y con qué intención, país por país." },
        { title: "Páginas que responden", text: "Contenido claro por servicio, producto y pregunta." },
        { title: "Velocidad", text: "Tiempos de carga y uso en el celular." },
        { title: "Datos estructurados", text: "Información que las máquinas entienden sin adivinar." },
        { title: "Google en tu zona", text: "Perfil de negocio completo, con categorías, fotos y reseñas." },
      ],
    },
    sections: [
      {
        title: "Cómo se aparece en ChatGPT, Gemini y las respuestas de Google",
        body: [
          "Estas herramientas buscan en la web y arman una respuesta con las páginas que encuentran y entienden. No hay un botón para anotarse ni un truco secreto.",
          "Ayuda que la página responda la pregunta de forma directa, que los datos del negocio sean iguales en todos lados y que otros sitios te mencionen: clientes, medios, cámaras, directorios de tu rubro.",
        ],
      },
      {
        title: "Qué esperar y en cuánto tiempo",
        body: [
          "Los arreglos técnicos se notan primero. Competir por búsquedas difíciles lleva meses y depende de cuánta competencia haya, de la antigüedad de tu dominio y de quién te menciona.",
          "Por eso conviene empezar por búsquedas concretas, como un servicio puntual o tu ciudad, y crecer desde ahí. Medimos con Google Search Console, que muestra datos de Google y no estimaciones nuestras.",
        ],
      },
    ],
    faqs: [
      { q: "¿Pueden garantizarme el primer lugar?", a: "No. El orden lo decide Google y cambia según quién busca y desde dónde. Lo que garantizamos es el trabajo acordado y que vas a ver los datos." },
      { q: "¿Es lo mismo que pagar anuncios?", a: "No. Un anuncio aparece mientras lo pagás. El posicionamiento tarda más, pero las páginas siguen trabajando después." },
      { q: "¿Sirven las redes sociales para posicionar?", a: "Ayudan de forma indirecta: más gente te conoce, te busca por tu nombre y te menciona. No reemplazan a la página." },
      { q: "¿Trabajan con un sitio que ya existe?", a: "Sí. Empezamos por revisarlo y te decimos qué arreglar primero." },
    ],
  },
];

export const services: ReadonlyArray<ServicePage> = [...mainServices, ...moreServices];
