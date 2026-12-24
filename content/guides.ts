/** Guías: artículos útiles con página propia. Para sumar una, agregá un bloque a la lista. */
export type Guide = {
  slug: string;
  title: string;
  description: string;
  date: string;
  topic: string;
  intro: string;
  sections: ReadonlyArray<{ title: string; body: ReadonlyArray<string>; list?: ReadonlyArray<string> }>;
  service: { slug: string; label: string };
};

export const guides: ReadonlyArray<Guide> = [
  {
    slug: "tiendanube-shopify-o-woocommerce",
    title: "Tiendanube, Shopify o WooCommerce: cómo elegir",
    description: "Diferencias entre Tiendanube, Shopify y WooCommerce para vender en Argentina y Latinoamérica, y preguntas para decidir cuál te conviene.",
    date: "2026-12-24",
    topic: "Tiendas online",
    intro: "Las tres sirven para vender. La diferencia está en quién se ocupa de la parte técnica, cuánto podés cambiar y cómo pagás. Elegir bien al principio te ahorra una mudanza después.",
    sections: [
      { title: "La diferencia de fondo", body: [
        "Tiendanube y Shopify son servicios: pagás un abono y ellos se encargan del servidor, la seguridad y las actualizaciones. WooCommerce es un programa que se instala en tu propio sitio WordPress: es tuyo, pero alguien tiene que cuidarlo.",
        "Es parecido a alquilar un local en un shopping o tener uno propio a la calle. En el primero está todo resuelto y hay reglas. En el segundo decidís vos y también arreglás la persiana.",
      ] },
      { title: "Cuándo conviene Tiendanube", body: ["Nació en la región, así que los medios de pago y envío locales suelen estar listos para conectar."], list: ["Vendés dentro de tu país.", "Querés empezar rápido y con algo estándar.", "No tenés quien se ocupe de lo técnico."] },
      { title: "Cuándo conviene Shopify", body: ["Es fuerte para vender a varios países y tiene una enorme cantidad de aplicaciones. Muchas se pagan aparte, y en algunos países hay cargos extra si no usás su propio sistema de cobro."], list: ["Vendés o querés vender afuera.", "Manejás un volumen alto de pedidos.", "Tu presupuesto contempla abonos en dólares."] },
      { title: "Cuándo conviene WooCommerce", body: ["Te da más libertad de diseño y no cobra comisión por venta. A cambio necesita un buen alojamiento y mantenimiento."], list: ["Ya tenés un sitio en WordPress.", "Necesitás algo que las otras no permiten.", "Querés poder mudarla cuando quieras."] },
      { title: "Preguntas para decidir", body: ["Respondelas antes de mirar precios. Los abonos y comisiones cambian seguido, así que confirmalos siempre en la página oficial de cada plataforma."], list: ["¿Quién va a cargar productos y ver pedidos todos los días?", "¿A qué países querés vender el año que viene?", "¿Cuánto te queda por venta después de comisiones?", "¿Necesitás algo particular, como precios por mayor o productos que se arman?", "Si mañana te querés ir, ¿qué te podés llevar?"] },
    ],
    service: { slug: "tiendas-online", label: "Ver cómo hacemos tiendas online" },
  },
  {
    slug: "revisar-pagina-antes-de-hacer-publicidad",
    title: "Qué revisar en tu página antes de pagar publicidad",
    description: "Lista para revisar tu página o tienda antes de invertir en anuncios de Instagram, Facebook o Google. Se hace en media hora desde el celular.",
    date: "2026-12-24",
    topic: "Landing pages",
    intro: "Un anuncio trae gente. Si la página no está lista, pagás para que se vayan. Esta revisión se hace en media hora, con tu celular y otra persona.",
    sections: [
      { title: "La primera pantalla", body: ["Abrí la página desde el celular, con datos y no con wifi. Sin bajar, tendría que quedar claro todo esto:"], list: ["Qué ofrecés, con palabras comunes.", "Para quién es o en qué zona atendés.", "Qué tiene que hacer la persona: comprar, reservar o escribir."] },
      { title: "La prueba de los cinco segundos", body: ["Mostrale la página cinco segundos a alguien que no conozca tu negocio y preguntale qué vendés. Si duda, cambiá el título antes que los colores."] },
      { title: "El camino hasta el final", body: ["Hacé vos una compra o una consulta completa. Muchos problemas aparecen recién ahí."], list: ["¿El botón de WhatsApp abre el número correcto?", "¿Te llegó el mensaje del formulario?", "¿El costo de envío aparece antes de pagar?", "¿El pago funciona con una tarjeta real?", "¿Se entiende qué pasa después?"] },
      { title: "La confianza", body: ["Quien llega por un anuncio no te conoce. Necesita señales simples."], list: ["Fotos propias, no de catálogo.", "Dirección o zona, teléfono y horarios.", "Cambios, devoluciones y plazos por escrito.", "Opiniones reales de clientes. Nunca inventadas: se notan y te pueden traer problemas."] },
      { title: "La medición", body: ["Antes de gastar, asegurate de poder contestar cuánta gente entró desde el anuncio y cuánta escribió o compró. Sin ese dato no vas a saber qué anuncio repetir.", "Con Google Analytics y el píxel de Meta instalados alcanza para empezar. Si tenés visitantes de países que lo exigen, sumá el aviso de cookies."] },
    ],
    service: { slug: "landing-pages", label: "Ver cómo hacemos landing pages" },
  },
  {
    slug: "como-aparecer-en-google-maps",
    title: "Cómo aparecer en Google Maps y conseguir reseñas",
    description: "Pasos para crear tu Perfil de Negocio en Google, completarlo bien y pedir reseñas reales a tus clientes. Para comercios y servicios locales.",
    date: "2026-12-24",
    topic: "Google",
    intro: "Para un comercio, un consultorio o un servicio a domicilio, el mapa de Google puede traer más llamados que la página. Tener la ficha es gratis y la podés armar vos.",
    sections: [
      { title: "Creá o reclamá tu ficha", body: ["Entrá a google.com/business con una cuenta que vayas a conservar. Buscá tu negocio antes de crearlo: puede que ya exista porque alguien lo agregó.", "Google te va a pedir una verificación, que puede ser por teléfono, por correo electrónico o con un video del lugar. Hasta que no termine, tus cambios pueden no verse."] },
      { title: "Completá lo que importa", body: ["La categoría principal es el dato con más peso. Elegí la más específica: “odontólogo” antes que “centro médico”."], list: ["Nombre real, sin agregarle palabras clave: va contra las normas.", "Horarios, incluidos los feriados.", "Zona de atención, si vas a domicilio.", "Servicios o productos con descripción.", "Fotos del frente, el interior y tu trabajo.", "Link a tu página o a tu sistema de turnos."] },
      { title: "Pedí reseñas de verdad", body: ["El mejor momento es justo después de un trabajo bien hecho. Desde tu perfil podés copiar un link corto para compartir por WhatsApp.", "Un mensaje posible: “¡Gracias por venir! Si tenés un minuto, tu opinión en Google nos ayuda mucho: [link]”.", "No ofrezcas descuentos a cambio ni pidas solo a quienes sabés que quedaron contentos. Las dos cosas van contra las políticas de Google."] },
      { title: "Respondé todas", body: ["Agradecé las buenas con una frase propia. En las malas, reconocé el problema, contá qué hiciste y ofrecé seguir por privado. La respuesta la leen los próximos clientes."] },
      { title: "Que tus datos coincidan", body: ["Revisá que el nombre, la dirección y el teléfono sean iguales en tu página, Instagram, Facebook y cualquier directorio. Las diferencias confunden a Google y a la gente."] },
    ],
    service: { slug: "seo-local", label: "Ver cómo trabajamos el SEO local" },
  },
];
