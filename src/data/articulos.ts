import type { Entrada } from './contenido';

const REC = 'Se encarga por WhatsApp o teléfono y se recoge en Badalona con cita previa. La entrega a domicilio solo se hace dentro de Badalona; no se envía por mensajería ni se entrega en hospitales.';

export const ARTICULOS: Record<string, Entrada> = {
  // ───────────────────────── CLUSTER TARTAS ─────────────────────────
  'cuantos-panales-lleva-una-tarta-de-panales': {
    slug: 'blog/cuantos-panales-lleva-una-tarta-de-panales',
    kind: 'articulo', cluster: 'tartas',
    title: '¿Cuántos pañales lleva una tarta de pañales? Guía de tamaños',
    h1: '¿Cuántos pañales lleva una tarta de pañales?',
    description: 'Cuántos pañales suele llevar una tarta de pañales según el tamaño, la talla y el diseño, y cómo elegir el tamaño adecuado para tu regalo.',
    kicker: 'Guía de tamaños',
    intro: 'No hay una cifra única: depende del número de pisos, de la talla del pañal y de los accesorios. Aquí tienes cómo calcularlo para elegir bien.',
    image: '/blog-tamanos-tarta-panales.webp', imageAlt: 'Tres tamaños de tartas de pañales artesanales',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Una referencia general', p: ['Como orientación, una tarta de pañales de tamaño medio suele llevar entre 50 y 80 pañales. Las composiciones pequeñas llevan menos y los diseños grandes (castillos o tartas de varios pisos con mucho relleno) llevan bastantes más.', 'Es solo una referencia: el número exacto cambia con el modelo y se concreta al hacer el presupuesto.'] },
      { h2: 'Qué hace que cambie la cantidad', p: ['Tres factores deciden cuántos pañales necesitas:'], ul: ['**El número de pisos.** Cada piso lleva menos pañales que el anterior, pero la base es la que más consume.', '**La talla.** Cuanto más grande es el pañal, más espacio ocupa cada uno y menos se necesitan para la misma altura.', '**Los accesorios.** Peluche, productos de higiene, calcetines o el nombre del bebé ocupan sitio y cambian el equilibrio de la pieza.'] },
      { h2: 'Cómo elegir la talla', p: ['Si el bebé todavía no ha nacido, las tallas pequeñas se quedan cortas enseguida. Si ya ha nacido, piensa en el peso y en cuánto tiempo quieres que el regalo siga siendo útil. Si tienes dudas, pregúntanos: podemos aconsejarte y valorar si es posible combinar tallas.', 'En nuestras tartas usamos pañales Dodot y la talla se elige al hacer el pedido.'] },
      { h2: 'Qué tamaño regalar según la ocasión', p: ['Para un detalle entre compañeros o una visita, una composición pequeña o mediana suele ser suficiente. Si el regalo es de varias personas, un baby shower o un nacimiento muy esperado, un diseño de tres pisos o un castillo tiene más presencia.', 'Antes de decidir, mira cuánto cuesta cada modelo en [«¿Cuánto cuesta una tarta de pañales?»](/blog/cuanto-cuesta-una-tarta-de-panales/) y qué formato encaja mejor en [tarta, moto, castillo o carrito](/blog/tarta-moto-castillo-carrito-de-panales/).'] },
    ],
    faq: [
      { q: '¿Cuántos pañales lleva una tarta de pañales de tres pisos?', a: 'Depende de la talla y del relleno. Como referencia general, un tamaño medio ronda los 50–80 pañales. El número exacto se confirma al hacer el presupuesto.' },
      { q: '¿Se pueden combinar tallas en la misma tarta?', a: 'Se puede consultar. Lo habitual es elegir una talla, pero si buscas que el regalo dure más tiempo, escríbenos y vemos qué es posible.' },
      { q: '¿Qué marca de pañales usáis?', a: 'Pañales Dodot, en la talla que elijas al hacer el pedido.' },
    ],
    lateral: ['cuanto-cuesta-una-tarta-de-panales', 'tarta-moto-castillo-carrito-de-panales', 'como-elegir-tarta-panales-badalona'],
  },

  'cuanto-cuesta-una-tarta-de-panales': {
    slug: 'blog/cuanto-cuesta-una-tarta-de-panales',
    kind: 'articulo', cluster: 'tartas',
    title: '¿Cuánto cuesta una tarta de pañales? Precios y qué influye',
    h1: '¿Cuánto cuesta una tarta de pañales?',
    description: 'Precios de una tarta de pañales artesanal en Badalona (desde 30 €), qué influye en el precio y cómo comparar opciones sin pagar de más.',
    kicker: 'Precios',
    intro: 'El precio de una tarta de pañales depende del tamaño, la talla y la personalización. Estos son nuestros precios de partida y lo que cambia el importe final.',
    image: '/blog-incluye-tarta-panales.webp', imageAlt: 'Accesorios que puede incluir una tarta de pañales artesanal',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Precios de partida en Manoli (diciembre de 2026)', p: ['Los modelos de nuestro catálogo tienen un precio «desde». El importe final se confirma por WhatsApp según la talla, el relleno y la personalización:'], ul: ['**Tarta de pañales clásica de 3 pisos:** desde 30 €.', '**Moto de pañales con peluche:** desde 40 €.', '**Castillo de pañales de 3 torres:** desde 50 €.', '**Carrito de pañales personalizado:** desde 65 €.'] },
      { h2: 'Qué influye en el precio', p: ['Estos factores suben o bajan el importe:'], ul: ['**Cantidad y talla de los pañales:** son el componente principal del coste.', '**Relleno:** peluche, productos de higiene (Nenuco, Suavinex, Mustela…), calcetines de primera puesta, chupeteros o dou-dous.', '**Personalización:** nombre del bebé, colores y temática.', '**Plazo:** el habitual es una semana; si lo necesitas en 3–4 días hay que comprobar disponibilidad.'] },
      { h2: 'Cómo comparar con otras opciones', p: ['En una búsqueda en tiendas online en diciembre de 2026 vimos tartas de pañales desde unos 40 € hasta más de 100 €, normalmente con gastos de envío aparte. Compara siempre qué incluye cada una: talla, número de pañales, accesorios y si el nombre del bebé está incluido.', 'Al ser un trabajo artesanal con recogida en Badalona, no pagas envío y puedes ajustar el presupuesto con Manoli: dinos cuánto quieres gastar y te propone el modelo.'] },
      { h2: 'Cómo pedir presupuesto', p: ['Escribe por WhatsApp con la fecha, el presupuesto aproximado, los colores y el nombre del bebé. Con eso se confirma el modelo y el precio final. ' + REC] },
    ],
    faq: [
      { q: '¿Desde qué precio hay tartas de pañales?', a: 'En nuestro catálogo, desde 30 € la tarta clásica de 3 pisos. Moto desde 40 €, castillo desde 50 € y carrito desde 65 €.' },
      { q: '¿El nombre del bebé tiene coste extra?', a: 'La personalización con el nombre forma parte del servicio; el precio final se confirma por WhatsApp al hacer el presupuesto.' },
      { q: '¿Hay gastos de envío?', a: 'No hay envío por mensajería. La recogida es en Badalona con cita previa y la entrega a domicilio solo se hace dentro de Badalona.' },
      { q: '¿Cómo se paga?', a: 'En efectivo, por Bizum o por transferencia.' },
    ],
    lateral: ['cuantos-panales-lleva-una-tarta-de-panales', 'tarta-moto-castillo-carrito-de-panales', 'como-elegir-tarta-panales-badalona'],
  },

  'tarta-de-panales-nino-o-nina': {
    slug: 'blog/tarta-de-panales-nino-o-nina',
    kind: 'articulo', cluster: 'tartas',
    title: 'Tarta de pañales para niño o niña: colores, ideas y personalización',
    h1: 'Tarta de pañales para niño o niña: ideas y colores',
    description: 'Ideas de colores, temáticas y detalles para una tarta de pañales de niño, de niña o neutra, con el nombre del bebé y pañales Dodot.',
    kicker: 'Ideas y personalización',
    intro: 'Rosa o azul son clásicos, pero hay más opciones. Te contamos cómo elegir colores y detalles según el bebé y la familia.',
    image: '/blog-personalizar-tarta-panales.webp', imageAlt: 'Pastel de pañales personalizado con accesorios para bebé',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Los clásicos: rosa y azul', p: ['Los tonos rosas para niña y azules para niño siguen siendo la elección más habitual, con cintas de raso, flores y un peluche suave. Son una apuesta segura si no conoces el gusto de la familia.'] },
      { h2: 'Colores neutros para cualquier bebé', p: ['Si el sexo del bebé es sorpresa o los papás prefieren no etiquetar, funcionan muy bien el amarillo, el verde, el beige o el gris con detalles blancos. Es lo que solemos recomendar para regalos de baby shower o cuando se desconoce el sexo.'] },
      { h2: 'Temáticas y detalles', p: ['Además del color, puedes pedir una temática: animales, personajes o un tema que tenga que ver con la habitación del bebé. En nuestros ejemplos hay tartas azules con un personaje de dibujos para un niño o tonos suaves con una conejita para una niña.', 'El nombre del bebé se añade con letras decorativas (goma eva, purpurina o madera) y se puede combinar con un peluche y productos de higiene.'] },
      { h2: 'Qué necesitas decirnos', p: ['Para preparar el presupuesto necesitamos: el nombre del bebé, los colores o la temática, la talla de pañal y la fecha. Si tienes una foto de la habitación o una idea de Pinterest, nos ayuda a acertar. Puedes ver todos los modelos en la [página de tartas de pañales personalizadas](/tartas-de-panales/).'] },
    ],
    faq: [
      { q: '¿Se puede hacer una tarta de pañales neutra?', a: 'Sí. Se pueden usar colores como amarillo, verde, beige o gris, o cualquier combinación que prefieras.' },
      { q: '¿Se puede personalizar con una temática concreta?', a: 'Sí, siempre que haya disponibilidad de los accesorios. Cuéntanos la idea por WhatsApp y te decimos qué es posible.' },
      { q: '¿Cuánto tiempo antes hay que encargarla?', a: 'El plazo habitual es de una semana. Para 3–4 días hay que consultar disponibilidad.' },
    ],
    lateral: ['tarta-de-panales-gemelos-mellizos', 'tarta-de-panales-baby-shower', 'cuanto-cuesta-una-tarta-de-panales'],
  },

  'tarta-de-panales-gemelos-mellizos': {
    slug: 'blog/tarta-de-panales-gemelos-mellizos',
    kind: 'articulo', cluster: 'tartas',
    title: 'Tarta de pañales para gemelos o mellizos: cómo regalarla bien',
    h1: 'Tarta de pañales para gemelos o mellizos',
    description: 'Cómo preparar un regalo de pañales para gemelos o mellizos: una tarta doble, dos diseños o una pieza grande, y qué tener en cuenta.',
    kicker: 'Regalo para dos bebés',
    intro: 'Regalar a una familia con dos bebés es un acierto con pañales: se gastan el doble. Estas son las opciones más habituales.',
    image: '/tarta-panales-artesanal-badalona-guia.webp', imageAlt: 'Tarta de pañales artesanal preparada para regalar',
    published: '2026-12-03', minutes: 3,
    secciones: [
      { h2: 'Tres formas de resolverlo', p: ['Hemos preparado pedidos para mellizos y suelen resolverse de una de estas formas:'], ul: ['**Dos tartas pequeñas**, una para cada bebé, con su nombre y su color.', '**Una tarta grande o un castillo** con los dos nombres, si prefieres una sola pieza con más presencia.', '**Dos diseños distintos** (por ejemplo, una tarta y una moto) cuando los bebés tienen sexos diferentes o quieres dar un toque original.'] },
      { h2: 'Cómo elegir el tamaño', p: ['Con dos bebés, más pañales significa más utilidad, así que merece la pena optar por un tamaño medio o grande. Si el presupuesto es limitado, dos composiciones pequeñas con la misma talla suelen funcionar bien.', 'Consulta [cuántos pañales lleva una tarta](/blog/cuantos-panales-lleva-una-tarta-de-panales/) para hacerte una idea.'] },
      { h2: 'Personalización', p: ['Cada bebé puede tener su nombre y su color, o los dos pueden compartir una temática. Si son niño y niña, una combinación de rosa y azul o tonos neutros queda muy bien. Dinos nombres, colores y fecha por WhatsApp.'] },
      { h2: 'Plazo y recogida', p: ['El plazo habitual es de una semana y, con dos piezas, conviene pedir con más margen. ' + REC] },
    ],
    faq: [
      { q: '¿Se puede hacer una tarta de pañales para gemelos?', a: 'Sí. Se puede hacer una tarta grande con los dos nombres o dos tartas pequeñas, una por bebé.' },
      { q: '¿Cuánto cuesta un regalo para mellizos?', a: 'Depende del modelo y la talla. Los precios de partida están en el catálogo y el importe final se confirma por WhatsApp.' },
      { q: '¿Con cuánta antelación hay que pedirlo?', a: 'Con una semana como mínimo; con dos piezas, mejor con más margen.' },
    ],
    lateral: ['tarta-de-panales-nino-o-nina', 'cuantos-panales-lleva-una-tarta-de-panales', 'tarta-moto-castillo-carrito-de-panales'],
  },

  'tarta-de-panales-baby-shower': {
    slug: 'blog/tarta-de-panales-baby-shower',
    kind: 'articulo', cluster: 'tartas',
    title: 'Tarta de pañales para baby shower: ideas, plazos y cómo encargarla',
    h1: 'Tarta de pañales para un baby shower',
    description: 'Cómo elegir y encargar una tarta de pañales para un baby shower: colores, tamaño, plazo de entrega y recogida en Badalona.',
    kicker: 'Baby shower',
    intro: 'Una tarta de pañales es el regalo estrella de un baby shower: decora la mesa y los papás la aprovechan después.',
    image: '/blog-personalizar-tarta-panales.webp', imageAlt: 'Pastel de pañales personalizado para un baby shower',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Por qué funciona en un baby shower', p: ['Es un regalo vistoso, útil y que se puede colocar como centro de mesa. Además, se puede personalizar con los colores de la fiesta y con el nombre del bebé si ya está decidido.'] },
      { h2: 'Elige los colores de la fiesta', p: ['Si el baby shower tiene una paleta de colores o un tema concreto, díselo a Manoli: se pueden combinar colores, cintas, flores y un peluche acorde. Si no se conoce el sexo, los tonos neutros (amarillo, verde, beige) son la opción más segura.'] },
      { h2: 'Tamaño: de uno o de muchos', p: ['Si el regalo es de un grupo de amigas o de la familia, un castillo o una tarta de tres pisos tiene más presencia. Si es un regalo individual, una tarta mediana basta. Puedes ver precios en [«¿Cuánto cuesta una tarta de pañales?»](/blog/cuanto-cuesta-una-tarta-de-panales/).'] },
      { h2: 'Plazos y recogida', p: ['Encárgala con una semana de antelación, o con más margen si la fecha cae cerca de festivos. ' + REC + ' Planifica la recogida el día anterior o la mañana del evento.'] },
    ],
    faq: [
      { q: '¿Con cuánta antelación debo encargarla para un baby shower?', a: 'Con una semana como mínimo. Si necesitas menos de una semana, escribe cuanto antes para comprobar disponibilidad.' },
      { q: '¿Se puede personalizar con los colores del baby shower?', a: 'Sí. Cuéntanos la paleta o el tema y adaptamos cintas, flores, peluche y letras.' },
      { q: '¿Hacéis entrega en el lugar del evento?', a: 'La recogida es en Badalona. La entrega a domicilio solo se hace dentro de Badalona; consulta si el evento es allí.' },
    ],
    lateral: ['tarta-de-panales-nino-o-nina', 'tarta-moto-castillo-carrito-de-panales', 'como-usar-y-desmontar-una-tarta-de-panales'],
  },

  'como-usar-y-desmontar-una-tarta-de-panales': {
    slug: 'blog/como-usar-y-desmontar-una-tarta-de-panales',
    kind: 'articulo', cluster: 'tartas',
    title: 'Cómo guardar, usar y desmontar una tarta de pañales',
    h1: 'Cómo guardar, usar y desmontar una tarta de pañales',
    description: 'Consejos para conservar una tarta de pañales hasta el día del regalo, y cómo desmontarla para aprovechar pañales y accesorios.',
    kicker: 'Consejos prácticos',
    intro: 'Una tarta de pañales dura bien si la guardas con cuidado, y al final todo se aprovecha. Estos son los consejos básicos.',
    image: '/blog-panales-recien-nacido.webp', imageAlt: 'Pañales para recién nacido junto a una tarta artesanal',
    published: '2026-12-03', minutes: 3,
    secciones: [
      { h2: 'Hasta el día del regalo', p: ['Guarda la tarta en un lugar seco, a temperatura ambiente y lejos del sol o de focos de calor. Evita apoyar objetos sobre ella y transpórtala en horizontal, sobre una superficie plana, para que los pisos no se muevan.', 'Si la vas a llevar en coche, colócala en el suelo del asiento o en el maletero con algo que la sujete.'] },
      { h2: 'Cómo desmontarla', p: ['Los pañales se enrollan uno a uno y se sujetan con gomas, así que se desmontan sin romper nada: retira la decoración (cintas, flores, peluche y letras) y ve quitando las gomas por pisos. Cada pañal vuelve a quedar utilizable.'] },
      { h2: 'Qué se aprovecha', p: ['Los pañales, los productos de higiene, los calcetines de primera puesta y el peluche son útiles desde el primer día. El nombre y algunas decoraciones se pueden guardar como recuerdo.'] },
      { h2: 'Si buscas algo más duradero', p: ['Si quieres un recuerdo que se quede en la habitación, un [castillo, una moto o un carrito de pañales](/blog/tarta-moto-castillo-carrito-de-panales/) tienen mucha presencia visual mientras dura el regalo.'] },
    ],
    faq: [
      { q: '¿Cuánto dura una tarta de pañales?', a: 'Los pañales no caducan en poco tiempo, así que dura mientras la mantengas seca y protegida. Lo recomendable es regalarla pronto, tras la recogida.' },
      { q: '¿Se pueden usar los pañales después de desmontarla?', a: 'Sí. Se enrollan y sujetan con gomas, de modo que cada pañal se puede usar con normalidad.' },
      { q: '¿Hay que refrigerarla?', a: 'No. Es un regalo seco: basta guardarlo en un lugar fresco y seco.' },
    ],
    lateral: ['tarta-de-panales-baby-shower', 'tarta-moto-castillo-carrito-de-panales', 'cuantos-panales-lleva-una-tarta-de-panales'],
  },

  'tarta-moto-castillo-carrito-de-panales': {
    slug: 'blog/tarta-moto-castillo-carrito-de-panales',
    kind: 'articulo', cluster: 'tartas',
    title: 'Tarta, moto, castillo o carrito de pañales: qué formato elegir',
    h1: 'Tarta, moto, castillo o carrito de pañales: qué formato elegir',
    description: 'Diferencias entre una tarta de pañales, una moto, un castillo y un carrito de pañales: tamaño, presencia, precio de partida y cuándo elegir cada uno.',
    kicker: 'Comparativa de formatos',
    intro: 'Los cuatro formatos que hacemos son pañales Dodot y mucho cariño, pero cada uno encaja con una ocasión distinta.',
    image: '/blog-regalos-originales-bebe.webp', imageAlt: 'Ideas de regalos originales con pañales para un recién nacido',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Tarta clásica de 3 pisos (desde 30 €)', p: ['El formato más reconocible y el que mejor equilibra precio y presencia. Tres alturas con pañales Dodot enrollados, cintas, productos de higiene, peluche y el nombre del bebé. Ideal si no sabes qué elegir.'] },
      { h2: 'Moto de pañales (desde 40 €)', p: ['Ruedas de pañales, un peluche como piloto y el nombre del bebé en la «matrícula». Es divertida y original, ideal para niños o para quien quiere un regalo con humor.'] },
      { h2: 'Castillo de 3 torres (desde 50 €)', p: ['El más espectacular: tres torres con tejados de purpurina en el color que elijas, peluche y productos de higiene. Es la mejor opción para un regalo de grupo, un baby shower o una gran bienvenida.'] },
      { h2: 'Carrito de pañales (desde 65 €)', p: ['Alternativa a la cesta tradicional: una base de pañales Dodot con relleno a elegir (peluches, higiene, dou-dous, chupeteros). Es práctico para regalos de empresa, baby showers o una bienvenida en casa.'] },
      { h2: 'Cómo decidir', p: ['Piensa en la ocasión, en el presupuesto y en el espacio donde se va a exponer. Si dudas, escríbenos con la fecha y lo que quieres gastar y te recomendamos un modelo. Más información en [tartas de pañales personalizadas](/tartas-de-panales/).'] },
    ],
    faq: [
      { q: '¿Cuál es el formato más económico?', a: 'La tarta clásica de 3 pisos, desde 30 €. El precio final depende de la talla, el relleno y la personalización.' },
      { q: '¿Cuál tiene más presencia?', a: 'El castillo de 3 torres, desde 50 €, es el más espectacular.' },
      { q: '¿Se pueden personalizar todos?', a: 'Sí: nombre del bebé, colores y, según disponibilidad, peluche y temática.' },
    ],
    lateral: ['cuanto-cuesta-una-tarta-de-panales', 'cuantos-panales-lleva-una-tarta-de-panales', 'tarta-de-panales-baby-shower'],
  },

  // ───────────────────────── CLUSTER REGALOS ─────────────────────────
  'regalo-para-visitar-a-un-bebe-en-el-hospital': {
    slug: 'blog/regalo-para-visitar-a-un-bebe-en-el-hospital',
    kind: 'articulo', cluster: 'regalos',
    title: 'Qué regalar para visitar a un bebé en el hospital: ideas prácticas',
    h1: 'Qué regalar para visitar a un bebé en el hospital',
    description: 'Ideas de regalo para visitar a un recién nacido en el hospital: qué llevar, qué dejar para después y cómo acertar con la familia.',
    kicker: 'Visita al recién nacido',
    intro: 'Entre las prisas, los horarios de visita y las habitaciones pequeñas, conviene elegir bien qué llevar. Estas son nuestras recomendaciones.',
    image: '/blog-panales-recien-nacido.webp', imageAlt: 'Pañales para recién nacido, un regalo útil en la primera semana',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Antes de nada, comprueba las normas', p: ['Cada hospital tiene sus horarios y límites de visitas y de objetos. Pregunta a la familia o al centro si hay restricciones (flores, globos, regalos voluminosos).'] },
      { h2: 'Qué suele funcionar en el hospital', p: ['Algo pequeño, útil y fácil de llevar:'], ul: ['**Pañales de recién nacido**, siempre aprovechados.', '**Una muselina o un body** de talla pequeña.', '**Un detalle para la mamá**, que también necesita cuidados tras el parto.'] },
      { h2: 'Qué dejar para cuando estén en casa', p: ['Una tarta de pañales o una canastilla grande es un regalo precioso, pero voluminoso para una habitación de hospital. Lo ideal es dárselo cuando ya estén en casa, o dejarlo preparado para la primera visita.', 'Nosotros no hacemos entregas en hospitales: el pedido se recoge en Badalona y lo puedes llevar tú cuando te venga bien.'] },
      { h2: 'Cómo acertar con la talla y el momento', p: ['En las primeras semanas se usa mucho la talla más pequeña, pero los bebés crecen rápido. Una buena idea es regalar pañales de más de una talla. Más ideas en [regalos de nacimiento personalizados](/regalos-nacimiento/).'] },
    ],
    faq: [
      { q: '¿Se puede entregar una tarta de pañales en el hospital?', a: 'No hacemos entregas en hospitales. El pedido se recoge en Badalona con cita previa y puedes llevarlo tú, si el centro lo permite.' },
      { q: '¿Qué regalo es mejor, hospital o casa?', a: 'Para el hospital, algo pequeño y práctico; para la casa, un regalo más grande como una tarta de pañales.' },
      { q: '¿Qué talla de pañales regalar a un recién nacido?', a: 'Las tallas más pequeñas se usan poco tiempo; puedes preguntar a la familia o mezclar tallas.' },
    ],
    lateral: ['que-regalar-a-un-bebe-que-lo-tiene-todo', 'regalos-originales-recien-nacidos', 'cestas-canastillas-bebes-diferencias'],
  },

  'que-regalar-a-un-bebe-que-lo-tiene-todo': {
    slug: 'blog/que-regalar-a-un-bebe-que-lo-tiene-todo',
    kind: 'articulo', cluster: 'regalos',
    title: 'Qué regalar a un bebé que lo tiene todo: ideas que siempre se aprovechan',
    h1: 'Qué regalar a un bebé que lo tiene todo',
    description: 'Ideas para regalar a un bebé que ya lo tiene todo: consumibles útiles, regalos personalizados y detalles que los papás agradecen de verdad.',
    kicker: 'Ideas de regalo',
    intro: 'Cuando la cuna está llena y la ropa sobra, hay regalos que siempre se agradecen: los que se gastan y se usan.',
    image: '/blog-regalos-originales-bebe.webp', imageAlt: 'Ideas de regalos originales para un recién nacido',
    published: '2026-12-03', minutes: 4,
    secciones: [
      { h2: 'Piensa en lo que se acaba', p: ['Un bebé que lo tiene todo suele necesitar lo que se consume: pañales, toallitas, cremas y productos de higiene. Es un regalo menos «especial» a primera vista, pero muy práctico, sobre todo si se presenta bien.'] },
      { h2: 'Hazlo personal', p: ['Un nombre, unos colores elegidos y un detalle cuidado convierten un regalo práctico en uno memorable. Por eso una tarta, una moto o un carrito de pañales funcionan tan bien: son útiles y tienen presencia.', 'Puedes verlos en [regalos de nacimiento personalizados](/regalos-nacimiento/).'] },
      { h2: 'Ideas que no fallan', p: ['Estas ideas se aprovechan siempre:'], ul: ['Pañales en varias tallas.', 'Un set de higiene de marcas de confianza.', 'Una muselina o una manta suave para el primer mes.', 'Un detalle para la mamá o el papá.'] },
      { h2: 'Qué evitar', p: ['Evita repetir ropa de talla pequeña (se queda corta enseguida) y los juguetes demasiado avanzados para su edad. Si dudas, pregunta a la familia o regala algo consumible.'] },
    ],
    faq: [
      { q: '¿Es buena idea regalar pañales?', a: 'Sí: es de los regalos más aprovechados. Presentados en una tarta o un carrito resultan también un detalle bonito.' },
      { q: '¿Qué regalo personalizado se puede hacer?', a: 'Una tarta, una moto, un castillo o un carrito de pañales con el nombre del bebé y los colores que elijas.' },
      { q: '¿Cuánto cuesta un regalo así?', a: 'Desde 30 € los modelos de nuestro catálogo; el precio final depende de la talla y la personalización.' },
    ],
    lateral: ['regalo-para-visitar-a-un-bebe-en-el-hospital', 'regalos-originales-recien-nacidos', 'cestas-canastillas-bebes-diferencias'],
  },
};

export const ARTICULOS_ORDEN = Object.keys(ARTICULOS);
