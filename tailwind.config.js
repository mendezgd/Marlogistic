import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--aw-color-primary)',
        secondary: 'var(--aw-color-secondary)',
        accent: 'var(--aw-color-accent)',
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
        // Paleta de marca, tomada del logo de Marlogistic
        brand: {
          50: '#F1F5FA',
          100: '#E2EAF4',
          200: '#C5D4E8',
          300: '#9DB5D6',
          400: '#6E8FC0',
          500: '#3A64A0', // azul acero del logo
          600: '#335990',
          700: '#2B4B79',
          800: '#233D62',
          900: '#1C304D',
          950: '#121F33',
        },
        bone: '#F5F5F4',
        signal: '#F2C230', // amarillo de demarcación de piso: solo para destacar datos
        graphite: {
          50: '#F5F5F4',
          100: '#E0DDDC', // gris claro del isotipo
          200: '#C7C6C5',
          300: '#A3A5A6',
          400: '#7A7E81',
          500: '#5A5F63',
          600: '#43484C',
          700: '#33383B',
          800: '#262A2D', // fondo del logo
          900: '#212528', // logotipo
          950: '#17191B',
        },
      },
      fontFamily: {
        sans: ['var(--aw-font-sans, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
        heading: ['var(--aw-font-heading, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        mono: ['"IBM Plex Mono"', ...defaultTheme.fontFamily.mono],
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
