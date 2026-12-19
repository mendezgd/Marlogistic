/**
 * Contenido del sitio Marlogistic.
 *
 * Todos los textos provienen del sitio anterior (home, /contact y /ubicacion).
 * No se agregan datos nuevos (cifras, clientes, testimonios): si en el futuro
 * se suman, este es el único lugar donde hay que cargarlos.
 */

export const company = {
  name: 'Marlogistic',
  category: 'Operador logístico 3PL',
  email: 'pedidos@marlogistic.com.ar',
  address: {
    street: 'General Alfredo Rodríguez 1137',
    locality: 'Hurlingham',
    region: 'Provincia de Buenos Aires',
    postalCode: 'B1686',
    country: 'AR',
  },
  // Descripción general (metadatos del sitio)
  description: 'Optimización logística y almacenamiento seguro para tu negocio.',
  responseTime: 'Nuestro equipo generalmente responde dentro de las 24 horas hábiles.',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.2664767814313!2d-58.62417912426018!3d-34.59742257295652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb9181593b06f%3A0x6f9eaa3ae83a046b!2sGral.%20Alfredo%20Rodr%C3%ADguez%201137%2C%20B1686%20Hurlingham%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1730822779396!5m2!1ses-419!2sar',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Gral.+Alfredo+Rodr%C3%ADguez+1137%2C+B1686+Hurlingham%2C+Provincia+de+Buenos+Aires',
};

export const fullAddress = `${company.address.street}, ${company.address.locality}, ${company.address.region}`;

export const hero = {
  // Frase de marca derivada de la filosofía de la empresa ("Nos impulsa el orden…")
  title: 'Tu stock en orden.',
  subtitle:
    'Somos una empresa familiar respaldada por más de 15 años en el rubro logístico. Contamos con un equipo capacitado para ofrecer soluciones de almacenamiento y gestión avanzada durante toda la cadena de suministro.',
};

export const philosophy = 'Nos impulsa el orden, la innovación constante y ser proactivos.';

/** Datos destacados: todos surgen de textos existentes del sitio. */
export const highlights = [
  { value: '+15', unit: 'años', label: 'de experiencia en la industria logística' },
  { value: '24/7', unit: '', label: 'vigilancia continua de los bienes almacenados' },
  { value: '24 h', unit: 'hábiles', label: 'para responder cada consulta' },
  { value: '3PL', unit: '', label: 'almacenamiento, transporte y control de stock' },
];

export const services = {
  title: 'Soluciones de almacenamiento adaptadas a tus necesidades.',
  intro:
    'Nos comprometemos a ofrecer soluciones de almacenamiento de alta calidad adaptadas a tus necesidades. Descubrí las ventajas de trabajar con nosotros.',
  items: [
    {
      title: 'Almacenamiento personalizado',
      description: 'Espacios diseñados a medida para satisfacer las necesidades específicas de cada cliente.',
      icon: 'tabler:building-warehouse',
    },
    {
      title: 'Operador logístico 3PL',
      description:
        'Soluciones completas que incluyen transporte y distribución, facilitando toda la cadena de suministro.',
      icon: 'tabler:truck-delivery',
    },
    {
      title: 'Seguridad 24/7',
      description:
        'Vigilancia continua y protocolos estrictos para garantizar la protección de los bienes almacenados.',
      icon: 'tabler:shield-check',
    },
    {
      title: 'Optimización de espacios',
      description:
        'Soluciones innovadoras para maximizar el uso del espacio, reduciendo costos y mejorando los tiempos de entrega.',
      icon: 'tabler:layout-grid',
    },
    {
      title: 'Tecnología de vanguardia',
      description: 'Equipos y sistemas avanzados para optimizar toda la cadena de suministro.',
      icon: 'tabler:cpu',
    },
    {
      title: 'Servicio al cliente dedicado',
      description:
        'Un equipo de profesionales siempre disponible para ofrecer soporte, resolver cualquier inquietud y mantener una comunicación constante.',
      icon: 'tabler:headset',
    },
  ],
};

/** Ficha de la operación: solo datos que ya publicaba el sitio. */
export const specSheet = [
  { label: 'Dirección', value: fullAddress },
  { label: 'Accesos', value: 'A pocos km de la Av. Bernabé Márquez (Ruta 4) y del Camino del Buen Ayre' },
  { label: 'Seguridad', value: 'Vigilancia continua 24/7 y protocolos estrictos' },
  { label: 'Equipamiento', value: 'Maquinaria de última generación' },
  { label: 'Experiencia', value: 'Más de 15 años en la industria logística' },
  { label: 'Respuesta', value: 'Dentro de las 24 horas hábiles' },
];

export const facilities = {
  title: 'Infraestructura para proteger y gestionar tu stock.',
  guarantee: 'Garantizamos la satisfacción del servicio en todos los procesos contratados.',
};

export const advantages = [
  {
    title: 'Automatización',
    description: 'Implementamos herramientas tecnológicas para optimizar el almacenamiento, la distribución y el control de stock.',
  },
  {
    title: 'Innovación continua',
    description: 'Nos esforzamos constantemente en mejorar y adoptar nuevas tecnologías.',
  },
  {
    title: 'Maquinaria de última generación',
    description: 'Equipos modernos y eficientes para garantizar una manipulación correcta y segura de tus bienes.',
  },
  {
    title: 'Escalabilidad',
    description: 'Podemos ajustar nuestros servicios para empresas de cualquier tamaño.',
  },
  {
    title: 'Transparencia',
    description: 'Brindamos información clara y precisa en todos nuestros servicios.',
  },
  {
    title: 'Facilidad de acceso',
    description:
      'Nuestras instalaciones estan ubicadas estratégicamente para facilitar la distribución a los distintos puntos del pais.',
  },
];

export const about = {
  intro:
    'Nuestra experiencia de más de 15 años en la industria logística nos permite ofrecer servicios confiables, respaldados por la dedicación de una empresa familiar.',
  values: [
    {
      title: 'Trato personalizado',
      description: 'En Marlogistic nos enorgullecemos de ofrecer un trato cercano y personalizado.',
    },
    {
      title: 'Experiencia heredada',
      description:
        'Nuestra experiencia se ha transmitido de generación en generación, asegurando un conocimiento profundo y un servicio de calidad.',
    },
    {
      title: 'Valores fundamentales',
      description:
        'La integridad, la honestidad y la responsabilidad son pilares que guían todas nuestras operaciones diarias.',
    },
  ],
};

export const location = {
  text: 'Ubicados a pocos kilómetros de la Av. Bernabé Márquez (Ruta 4) y del Camino del Buen Ayre, en la Provincia de Buenos Aires, Marlogistic ofrece accesibilidad estratégica para tus necesidades logísticas.',
};

export const contact = {
  title: 'Dejanos tu mensaje',
  subtitle: 'Completá el formulario y te respondemos por email dentro de las 24 horas hábiles.',
};

export const nav = [
  { text: 'Servicios', href: '/#servicios' },
  { text: 'Instalaciones', href: '/#instalaciones' },
  { text: 'Nosotros', href: '/#nosotros' },
  { text: 'Ubicación', href: '/ubicacion' },
  { text: 'BLOG', href: '/blog' },
  { text: 'Contacto', href: '/contact' },
];
