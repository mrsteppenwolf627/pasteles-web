import type { Entrada } from './contenido';

const REC = 'Se encarga por WhatsApp o teléfono y se recoge en Badalona con cita previa. La entrega a domicilio solo se hace dentro de Badalona; no se envía por mensajería ni se entrega en hospitales.';

export const PILARES: Record<string, Entrada> = {
  'tartas-de-panales': {
    slug: 'tartas-de-panales', kind: 'pilar', cluster: 'tartas',
    title: 'Tartas de pañales personalizadas en Badalona | Manoli',
    h1: 'Tartas de pañales personalizadas en Badalona',
    description: 'Tartas, motos, castillos y carritos de pañales Dodot hechos a mano en Badalona, con nombre del bebé y colores a elegir. Pídelo por WhatsApp y recógelo en Badalona.',
    kicker: 'Tartas de pañales',
    intro: 'Hacemos a mano tartas de pañales para recién nacidos con pañales Dodot, el nombre del bebé y los colores que elijas. Las pides por WhatsApp y las recoges en Badalona.',
    image: '/tarta-panales-artesanal-badalona-guia.webp', imageAlt: 'Tarta de pañales artesanal preparada para regalar en Badalona',
    published: '2026-12-03', minutes: 6,
    secciones: [
      { h2: 'Qué es una tarta de pañales', p: ['Es un regalo de nacimiento formado por pañales enrollados uno a uno y montados en pisos, decorados con cintas, flores, productos de higiene, un peluche y, si quieres, el nombre del bebé. Es bonito en el momento y útil durante semanas, porque los papás aprovechan hasta el último pañal.'] },
      { h2: 'Modelos que hacemos', p: ['Los cuatro formatos tienen precio «desde» y se personalizan al hacer el pedido: tarta clásica de 3 pisos (desde 30 €), moto de pañales (desde 40 €), castillo de 3 torres (desde 50 €) y carrito de pañales (desde 65 €). Si dudas entre ellos, la guía [tarta, moto, castillo o carrito](/blog/tarta-moto-castillo-carrito-de-panales/) te ayuda a elegir.'] },
      { h2: 'Cómo se personaliza', p: ['Se elige la talla de pañal Dodot, los colores (rosa, azul, neutros o una temática), el peluche y el nombre del bebé en letras decorativas. Para niño o niña tienes ideas en [tarta de pañales para niño o niña](/blog/tarta-de-panales-nino-o-nina/) y si son dos bebés, en [gemelos o mellizos](/blog/tarta-de-panales-gemelos-mellizos/).'] },
      { h2: 'Precio, tamaño y plazos', p: ['El precio final depende de la talla, el relleno y la personalización: [cuánto cuesta una tarta de pañales](/blog/cuanto-cuesta-una-tarta-de-panales/) y [cuántos pañales lleva](/blog/cuantos-panales-lleva-una-tarta-de-panales/) lo explican. El plazo habitual es de una semana; para 3–4 días hay que consultar disponibilidad.'] },
      { h2: 'Pedido y recogida en Badalona', p: [REC + ' Si vives en Barcelona, Sant Adrià o Santa Coloma, consulta la [recogida desde Barcelona](/tarta-de-panales-barcelona/).'] },
    ],
    faq: [
      { q: '¿Cuánto cuesta una tarta de pañales?', a: 'Desde 30 € la tarta clásica de 3 pisos, desde 40 € la moto, desde 50 € el castillo y desde 65 € el carrito. El precio final se confirma por WhatsApp.' },
      { q: '¿Con cuánta antelación hay que pedirla?', a: 'Habitualmente con una semana. Para 3–4 días, consulta disponibilidad.' },
      { q: '¿Qué pañales lleva?', a: 'Pañales Dodot, en la talla que elijas al hacer el pedido.' },
      { q: '¿Hacéis envíos?', a: 'No hay envío por mensajería. La recogida es en Badalona con cita previa y la entrega a domicilio solo se hace dentro de Badalona.' },
      { q: '¿Se puede personalizar con el nombre del bebé?', a: 'Sí, con letras decorativas, y puedes elegir colores, temática y peluche.' },
    ],
    lateral: ['cuanto-cuesta-una-tarta-de-panales', 'cuantos-panales-lleva-una-tarta-de-panales', 'tarta-moto-castillo-carrito-de-panales', 'tarta-de-panales-nino-o-nina', 'tarta-de-panales-gemelos-mellizos', 'tarta-de-panales-baby-shower', 'tarta-de-panales-revelacion-de-sexo', 'tarta-de-panales-bautizo', 'tarta-de-panales-regalo-companeros-de-trabajo', 'como-usar-y-desmontar-una-tarta-de-panales', 'como-elegir-tarta-panales-badalona', 'que-incluye-una-tarta-de-panales-artesanal-guia-2026', 'como-elegir-tarta-de-panales', 'panales-dodot-recien-nacidos-tarta', 'que-es-un-pastel-de-panales-y-por-que-es-el-regalo-perfecto', 'tarta-de-panales-a-domicilio-badalona'],
  },

  'regalos-nacimiento': {
    slug: 'regalos-nacimiento', kind: 'pilar', cluster: 'regalos',
    title: 'Regalos de nacimiento personalizados en Badalona | Manoli',
    h1: 'Regalos de nacimiento personalizados',
    description: 'Ideas de regalos de nacimiento originales y útiles: tartas de pañales, canastillas y detalles personalizados hechos a mano en Badalona.',
    kicker: 'Regalos de nacimiento',
    intro: 'Acertar con el regalo de un recién nacido es más fácil si piensas en lo que realmente se usa. Aquí tienes ideas y guías para elegir.',
    image: '/ilustracion-regalos-recien-nacido.webp', imageAlt: 'Ilustración de regalos para un recién nacido: muselinas, peluche, sonajero y body sobre una manta de punto',
    published: '2026-12-03', minutes: 5,
    secciones: [
      { h2: 'Qué hace bueno un regalo de nacimiento', p: ['Los regalos que más se agradecen son útiles, personales y fáciles de usar en las primeras semanas: pañales, productos de higiene, una muselina o un detalle con el nombre del bebé. Evita la ropa de talla muy pequeña, que se queda corta enseguida.'] },
      { h2: 'Regalos con pañales: la opción práctica y vistosa', p: ['Una tarta, una moto, un castillo o un carrito de pañales combinan utilidad y presencia. Los hacemos a mano en Badalona con pañales Dodot, el nombre del bebé y los colores que elijas: [tartas de pañales personalizadas](/tartas-de-panales/).'] },
      { h2: 'Canastilla o cesta: cuándo elegir cada una', p: ['Si buscas una opción más tradicional, lee [cestas y canastillas para bebé: diferencias y elección](/blog/cestas-canastillas-bebes-diferencias/). Es una buena alternativa si quieres reunir productos variados.'] },
      { h2: 'Para visitar en el hospital o para después', p: ['El hospital no es siempre el mejor momento para un regalo grande: [qué regalar para visitar a un bebé en el hospital](/blog/regalo-para-visitar-a-un-bebe-en-el-hospital/) explica qué llevar y qué dejar para cuando estén en casa.'] },
      { h2: 'Si el bebé ya lo tiene todo', p: ['Hay ideas que siempre se aprovechan: [qué regalar a un bebé que lo tiene todo](/blog/que-regalar-a-un-bebe-que-lo-tiene-todo/) y [regalos originales para recién nacidos](/blog/regalos-originales-recien-nacidos/).'] },
      { h2: 'Cómo encargar un regalo personalizado', p: [REC] },
    ],
    faq: [
      { q: '¿Qué se regala a un recién nacido?', a: 'Lo más aprovechado son pañales, productos de higiene, muselinas y un detalle personalizado con el nombre del bebé.' },
      { q: '¿Cuánto cuesta un regalo personalizado?', a: 'Nuestros regalos de pañales parten desde 30 €; el precio final depende del modelo, la talla y la personalización.' },
      { q: '¿Hacéis envío o entrega en el hospital?', a: 'No. El pedido se recoge en Badalona con cita previa y la entrega a domicilio solo se hace dentro de Badalona.' },
    ],
    lateral: ['regalo-navidad-para-un-bebe-recien-nacido', 'regalo-para-visitar-a-un-bebe-en-el-hospital', 'que-regalar-a-un-bebe-que-lo-tiene-todo', 'regalos-originales-recien-nacidos', 'cestas-canastillas-bebes-diferencias'],
  },

  'tarta-de-panales-barcelona': {
    slug: 'tarta-de-panales-barcelona', kind: 'pilar', cluster: 'local',
    title: 'Tarta de pañales para Barcelona: recogida en Badalona | Manoli',
    h1: 'Tarta de pañales para Barcelona: pide y recoge en Badalona',
    description: 'Tartas de pañales personalizadas para Barcelona, Sant Adrià y Santa Coloma: las encargas por WhatsApp y las recoges en Badalona con cita previa.',
    kicker: 'Barcelona y alrededores',
    intro: 'Trabajamos desde Badalona, junto a Barcelona. Encargas por WhatsApp, lo preparamos a mano y lo recoges tú con cita previa.',
    image: '/blog-recogida-tarta-panales-badalona.webp', imageAlt: 'Recogida de una tarta de pañales artesanal en Badalona',
    published: '2026-12-03', minutes: 3,
    secciones: [
      { h2: 'En resumen', p: ['Manoli (Badalona) hace tartas, motos, castillos y carritos de pañales personalizados para familias de Barcelona, Sant Adrià y Santa Coloma. Se encarga por WhatsApp o teléfono (678 84 64 24), se prepara a mano en una semana y se recoge en Badalona con cita previa. Precios desde 30 € (tarta clásica), 40 € (moto), 50 € (castillo) y 65 € (carrito). No hay envío por mensajería.'] },
      { h2: 'Cómo funciona si vives en Barcelona', p: ['No hacemos envíos por mensajería ni entregas fuera de Badalona. La forma de trabajar es sencilla: nos escribes por WhatsApp, elegimos modelo, talla y personalización, y quedamos para que recojas el pedido en Badalona con cita previa.', 'Así el regalo llega protegido y listo para dar, sin depender de una empresa de transporte.'] },
      { h2: 'Cómo llegar a Badalona', p: ['Badalona es el municipio contiguo a Barcelona. Puedes llegar en coche, en autobús o en metro (líneas L2 y L10 llegan a Badalona). Te indicamos el punto exacto de recogida por WhatsApp al confirmar la cita.'] },
      { h2: 'Sant Adrià de Besòs y Santa Coloma de Gramenet', p: ['También atendemos a clientes de Sant Adrià y Santa Coloma que prefieren recoger en Badalona. La recogida se coordina el día y la hora que mejor te vengan.'] },
      { h2: 'Modelos, precios y plazos', p: ['Tienes todos los modelos en [tartas de pañales personalizadas](/tartas-de-panales/): tarta clásica desde 30 €, moto desde 40 €, castillo desde 50 € y carrito desde 65 €. El plazo habitual es de una semana; para 3–4 días, consulta disponibilidad. Y si vives en Badalona, mira cómo funciona la [entrega y recogida en Badalona](/pasteles-panales-badalona/).'] },
    ],
    faq: [
      { q: '¿Hacéis entrega en Barcelona?', a: 'No. El pedido se recoge en Badalona con cita previa y la entrega a domicilio solo se hace dentro de Badalona.' },
      { q: '¿Cuánto tarda en estar listo?', a: 'Habitualmente una semana. Si lo necesitas en 3–4 días, consulta disponibilidad.' },
      { q: '¿Cómo pido presupuesto desde Barcelona?', a: 'Por WhatsApp o teléfono al 678 84 64 24, con la fecha, el presupuesto, los colores y el nombre del bebé.' },
    ],
    lateral: [],
  },
};
