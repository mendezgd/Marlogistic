import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Inicio',
      href: '/',
    },

    {
      text: 'Servicio',
      href: getPermalink('/#features'),
    },
    {
      text: '¿Quiénes somos?',
      href: getPermalink('/#quienes'),
    },
    {
      text: 'Contacto',
      href: '/contact',
    },
    {
      text: 'Ubicación',
      href: '/ubicacion',
    },
  ],
};

export const footerData = {
  links: [
    /* {
      title: 'Servicios',
      links: [
        { text: 'Almacenamiento Personalizado', href: '#' },
        { text: 'Logística Integrada', href: '#' },
        { text: 'Seguridad 24/7', href: '#' },
      ],
    }, */
    {
      title: 'Nosotros',
      links: [{ text: '¿Quiénes somos?', href: '/#quienes' }],
    },
    {
      title: 'Contacto',
      links: [
        { text: 'Contactanos', href: '/contact' },
        { text: 'Ubicación', href: '/ubicacion' },
        { text: 'Solicitar presupuesto', href: 'mailto:pedidos@marlogistic.com.ar' },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Todos los derechos reservados' }],
  socialLinks: [
    /* { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' }, */
    /* { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' }, */
  ],
};
