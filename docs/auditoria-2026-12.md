# Auditoría integral — marlogistic.com.ar

Fecha: 2026-12-08 · Base: código fuente del repo (rama `main` + cambios sin commitear) y build local de producción.

> Veredicto corto: hoy el sitio es **una plantilla AstroWind con textos de Marlogistic encima**, no un sitio comercial. Tiene restos de demo visibles e indexables (páginas en inglés de "templates", políticas legales de "AstroWind LLC, California", RSS con posts de AstroWind, Twitter `@onwidget`), **un formulario que no envía nada**, **cero prueba social**, **cero analítica** y una propuesta de valor genérica que podría ser de cualquier depósito del mundo. Además, los cambios sin commitear **eliminan el teléfono y WhatsApp**, los dos canales que más convierten en B2B logístico en Argentina. Es fácil de arreglar, y hacerlo cambia por completo cómo te percibe un comprador.

> **Decisión del negocio (2026-12-08):** el único canal de contacto es el email. Se quitaron el teléfono y WhatsApp, así que las recomendaciones de WhatsApp/teléfono (C4, CRO 1 y 3, ítems 1–2 de funcionalidades y de las 10 mejoras) quedan descartadas. Con un solo canal es todavía más importante que el formulario funcione y que el email se muestre en el header y en un CTA fijo.

---

## 0. Hallazgos críticos (arreglar esta semana)

| #   | Problema                                                                                                                                                                          | Evidencia                                                           | Por qué duele                                                                                                                                                                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1  | **Página `/services` 100% demo en inglés** ("Elevate your projects with our stunning templates", testimonios falsos de "Emily Kennedy", link a GitHub de AstroWind)               | `src/pages/services.astro`, incluida en `sitemap-0.xml`             | Google la indexa. Un cliente que la encuentre piensa que el sitio es falso o que lo hackearon.                                                                                                        |
| C2  | **Privacidad y Términos son los de la demo** ("AstroWind LLC, 1 Cupertino, CA", "This Privacy Policy is just a Demo")                                                             | `src/pages/privacy.md`, `terms.md` (en el sitemap)                  | Riesgo legal (Ley 25.326 de Datos Personales) y una señal pésima de confianza.                                                                                                                        |
| C3  | **El formulario de `/contact` no tiene `action` ni handler** → `<form>` hace un GET a la misma página y el lead se pierde                                                         | `src/components/ui/Form.astro`, el HTML construido muestra `<form>` | Cada mensaje enviado ahí se pierde sin aviso. Además la página está fuera del menú pero sigue indexada.                                                                                               |
| C4  | **Se eliminan teléfono y WhatsApp** (diff sin commitear en `navigation.ts`, `contact.astro`, `ubicacion.astro`)                                                                   | `git diff`                                                          | En B2B logístico AR, WhatsApp es el canal nº1. Quedar solo con `mailto:` es casi lo peor que se puede hacer para convertir. Si la causa es un número dado de baja, hay que reemplazarlo, no borrarlo. |
| C5  | **RSS publica 6 posts de AstroWind** con URLs `marlogistic.com.ar/get-started-website-...` que dan 404 (el blog no genera páginas)                                                | `/rss.xml` en el build                                              | Contenido ajeno asociado a tu dominio, enlaces rotos.                                                                                                                                                 |
| C6  | **`lang="en"` y `og:locale=en`** en un sitio en español                                                                                                                           | `config.yaml → i18n.language: en`                                   | Afecta SEO local, lectores de pantalla (pronuncian en inglés) y la traducción automática del navegador.                                                                                               |
| C7  | `site: 'https://marlogistic.com.ar//'` (doble barra) en la configuración. _(Corrección: la etiqueta canonical sí se genera; la auditoría inicial la daba por ausente por error.)_ | `config.yaml`                                                       | Configuración frágil para canonical y sitemap.                                                                                                                                                        |
| C8  | **Twitter `@onwidget`** (cuenta del autor de la plantilla) en las meta tags                                                                                                       | `config.yaml`                                                       | Al compartir, la tarjeta se atribuye a otra empresa.                                                                                                                                                  |
| C9  | **`/decapcms/` público** con un CMS configurado para posts de blog inexistentes                                                                                                   | `public/decapcms/`                                                  | Superficie innecesaria; confunde.                                                                                                                                                                     |
| C10 | **En móvil el subtítulo del hero está oculto** (`hidden sm:inline`)                                                                                                               | `index.astro:168`                                                   | En el dispositivo con más tráfico, el usuario solo ve "Marlogistic Operador 3PL" y una foto. No hay propuesta de valor.                                                                               |

---

## 1. Experiencia de usuario (UX)

**Navegación**

- El menú tiene 4 ítems, pero dos son anclas de la home ("Servicio", "Quienes sómos?") y uno combina "Contacto y ubicación". Es aceptable para un sitio de una página, pero **no existe una página de servicios real**, que es lo primero que busca un comprador de 3PL (almacenaje, picking/packing, cross-docking, distribución, e-commerce fulfillment, etc.).
- La palabra "sómos" lleva una tilde que no corresponde, y "Quienes" va sin tilde cuando es pregunta: "¿Quiénes somos?". También faltan los signos de apertura ("Escribinos!" → "¡Escribinos!"). En un B2B, los errores de ortografía restan seriedad.
- Al no haber un CTA fijo en el header (`actions` vacío), quien scrollea pierde el botón de contacto.

**Propuesta de valor**

- H1: "Marlogistic Operador 3PL". Solo describe la categoría, no da ningún beneficio. No dice dónde operan, para quién trabajan ni por qué elegirlos.
- El subtítulo afirma "a nivel **global**" mientras la dirección es Hurlingham y el texto habla de "distintos puntos del país". Es una contradicción que resta credibilidad.
- Las 6 features y los 9 bullets son **frases genéricas** ("Tecnología de Vanguardia", "Innovación Continua", "Maquinaria de Última Generación") sin un solo dato: m², posiciones de pallet, altura de racks, WMS usado, SLA, horarios, seguros, habilitaciones. Cualquier competidor dice lo mismo.
- "Más de una década" y "de generación en generación": bien como historia familiar, pero falta concretarlo (año de fundación, fotos del equipo, nombre del fundador).

**Flujo de usuario y fricciones**

- Flujo actual: Hero → (mailto) → se abre el cliente de correo. En desktop, muchas veces no hay cliente configurado y **no pasa nada**. El `target="_blank"` en un `mailto:` puede abrir una pestaña vacía.
- "Saber más" baja a features, que no tienen CTA. La página termina en un bloque de bullets **sin CTA final**: callejón sin salida.
- La página `/ubicacion` usa un `Hero` sin título (`h1` ausente), con el mapa embebido y dos tarjetas. No dice horarios ni cómo llegar con camión (altura máxima, playa de maniobras, muelles).

**Jerarquía visual**

- Los `Content` se usan con `title=""`, así que no hay h2 y todas las secciones pesan lo mismo. La home tiene 1 h1 y 15 h3 **sin ningún h2**.
- Tres bloques casi idénticos (imagen + 3 bullets) seguidos generan monotonía y "scroll ciego".

## 2. Diseño (UI)

- **Identidad de marca casi nula**: el logo es el emoji 🚛 + texto. `logoMar.png` (147 KB) existe en assets y **no se usa**. Los favicons son los de AstroWind.
- **Paleta por defecto de Tailwind** (`blue-500`, `blue-700`, accent violeta `rgb(109 40 217)` que no aparece en ningún lado). No hay color de marca propio.
- Tipografía: Inter Variable. Correcta pero genérica, sin personalidad. Se puede mantener, pero conviene un display más industrial para los titulares.
- **Modo oscuro con fondo negro puro** y un toggle en el header: para un 3PL B2B es un costo de mantenimiento sin retorno, y duplica el QA visual.
- Espaciados: heredados del template, consistentes. El problema no es el spacing, es la **falta de contenido distinto** entre secciones.
- Responsive: OK en general por Tailwind, pero el subtítulo del hero oculto en móvil (C10) es un error grave. El iframe del mapa tiene un ancho máximo de `max-w-2xl` y en desktop queda chico y centrado.
- **Elementos que se ven anticuados o de plantilla**: animaciones fade-in en todo (`motion-safe:md:opacity-0`), cards de iconos Tabler genéricos (`tabler:tir`, `tabler:server` para "almacenamiento" 🤔), la "Note" azul con "Filosofía:" (sin tilde en "innovación"), y el footer con un solo texto, "Todos los derechos reservados", sin año, CUIT ni razón social.
- Fotos: son propias (bien), pero se repiten en formato cuadrado sin pie de foto ni contexto. No hay fotos de personas.

## 3. Conversión (CRO)

**Lo que falta, por orden de impacto:**

1. **Botón de WhatsApp flotante** con mensaje precargado ("Hola, quiero cotizar almacenaje para…"). Hoy no hay WhatsApp en ningún lado.
2. **Formulario de cotización real** (Formspree, Web3Forms, Netlify Forms o un endpoint propio) con campos que califiquen el lead: tipo de mercadería, posiciones de pallet / m³, rotación mensual, ¿necesita distribución?, ¿e-commerce?, plazo de inicio, empresa, CUIT, teléfono.
3. **Teléfono clickeable** (`tel:`) en el header y en el footer.
4. **CTA sticky en el header** ("Pedir cotización").
5. **CTA al final de cada sección** y bloque final de cierre.
6. **Prueba social**: logos de clientes (aunque sean 4–6), 2–3 testimonios reales con nombre y empresa, cifras (pallets movidos, años, clientes activos, % de precisión de inventario).
7. **Elementos de confianza**: seguro de mercadería, habilitaciones (municipales, ANMAT si aplica, SENASA si aplica), CUIT, razón social, fotos del equipo, certificaciones, sistema de seguridad (cámaras, monitoreo, alarma).
8. **Lead magnet**: "Checklist: cómo elegir un operador logístico" o "Calculadora de costo de almacenaje" a cambio del email.
9. **Tiempo de respuesta explícito** ("Respondemos en menos de 2 h hábiles"), que hoy solo aparece en la página huérfana `/contact`.

**Tracking**: `googleAnalytics.id: null`. **No se mide nada.** No se puede optimizar lo que no se mide. Mínimo: GA4 o Plausible, más eventos de clic en WhatsApp, tel, mailto y envío de formulario.

## 4. Rendimiento

- **Imágenes fuente gigantes**: 8 webp de entre 400 y 970 KB. Astro genera variantes, pero:
  - El `src` de fallback del hero es el **original de 936 KB**, y la variante de 2040 px pesa **730 KB**. Con 2x DPR en un laptop, el navegador elige esa variante y **el LCP se va a 700 KB+**.
  - La salida `_astro/` pesa **9,3 MB** en total: hay imágenes sin usar copiadas (`mar3`, `mar4`, `mar6`, `hero-image.png` de 551 KB, `app-store.png`, `google-play.png`).
  - La imagen OG `mar1` se convierte a un JPG de **377 KB y 1200×1600 (vertical)**, cuando OG espera 1200×630 horizontal: se recorta mal en WhatsApp y LinkedIn.
  - Acción: re-exportar los originales a ~2400 px como máximo, con calidad 70–75 (deberían quedar en ≤250 KB), usar `fetchpriority="high"` en el hero y AVIF además de WebP.
- **El iframe de Google Maps** pesa ~500 KB–1 MB de JS de terceros. Ya tiene `loading="lazy"`, pero conviene más una **fachada** (imagen estática + botón "Ver en Google Maps").
- **ViewTransitions + scripts de tema** para un sitio de 3 páginas: ganancia nula. Se pueden quitar.
- Integraciones sin uso: `@astrojs/mdx`, `@astrojs/partytown`, `astro-embed`, `@astrojs/rss`, `@iconify-json/flat-color-icons`, el blog entero, `unpic`, y `image.domains: ['cdn.pixabay.com']`. Limpiar acelera el build y reduce la superficie.
- `icon({ include: { tabler: ['*'] } })`: incluye **todo** el set Tabler en el build. Conviene limitarlo a los iconos usados.
- Hay `netlify.toml`, `vercel.json` y `public/_headers` a la vez. Hay que elegir un hosting y borrar el resto.
- Lo positivo: el sitio es estático, el HTML de la home pesa 34 KB y el cache de `_astro/*` es immutable. La base es buena.

## 5. SEO

- **Title de la home**: "Marlogistic" a secas, sin keyword. Propuesta: `Depósito y operador logístico 3PL en Hurlingham, Zona Oeste GBA | Marlogistic`.
- **Meta description**: la misma en todas las páginas, con emoji y genérica. Hace falta una única por página, de 140–155 caracteres, con keyword + ubicación + CTA.
- **Titles en inglés**: "Contact", "Services", "Privacy Policy".
- **Estructura**: no hay h2 en la home, `/ubicacion` no tiene h1 y la 404 usa h2 en lugar de h1.
- **Keywords** que hoy no aparecen o aparecen poco: "depósito en Hurlingham", "almacenamiento de mercadería zona oeste", "operador logístico Buenos Aires", "alquiler de depósito por pallet", "fulfillment e-commerce GBA", "cross docking", "picking y packing", "logística para pymes", "depósito cerca de Camino del Buen Ayre". **Ninguna página apunta a una intención de búsqueda concreta.**
- **Datos estructurados**: 0. Hace falta `LocalBusiness`/`MovingCompany`/`Organization` con dirección, geo, teléfono, horario, `sameAs`, más `BreadcrumbList` y `FAQPage`.
- **Google Business Profile**: no hay ninguna evidencia de que esté vinculado. En logística local es **la palanca SEO nº1** (reseñas, fotos, Maps).
- **URLs**: `/ubicacion` está bien. Faltan `/servicios/almacenamiento`, `/servicios/distribucion`, `/servicios/fulfillment-ecommerce`, `/industrias/...` y `/preguntas-frecuentes`.
- **Contenido indexable inútil o nocivo**: `/services`, `/privacy` y `/terms` (demo), y `/contact` (formulario roto, fuera del menú). `robots.txt` no declara el sitemap.
- Falta el atributo `alt` descriptivo en varias imágenes ("Blueprint Image", "Marlogistic Hero Image", "Imagen de depósito" ×2): se desaprovecha el SEO de imágenes.
- Dirección inconsistente: "General alfredo rodriguez 1137" (minúsculas, sin tilde, sin código postal). NAP (Name-Address-Phone) inconsistente = peor SEO local.

## 6. Accesibilidad

- `lang="en"` en contenido en español (WCAG 3.1.1), lo que produce una pronunciación incorrecta en los lectores de pantalla.
- La jerarquía de encabezados está rota (falta h2 y `/ubicacion` no tiene h1).
- **El iframe del mapa no tiene `title`** (WCAG 4.1.2).
- Falta el enlace "Saltar al contenido".
- El emoji 🚛 en el logo será leído como "camión" por los lectores, y el enlace del logo no tiene `aria-label`.
- Textos `text-muted` al 66% de opacidad sobre `bg-blue-50`: el contraste es límite, hay que verificarlo en cada caso (posible fallo AA para texto pequeño).
- El formulario no tiene campos `required`, mensajes de error ni de éxito, y la etiqueta del textarea apunta a `id="textarea"` (funciona, pero con un id genérico).
- Las animaciones fade-in respetan `motion-safe`. Eso está bien.
- El menú móvil y el foco: el template es razonable, pero hay que verificar que el foco sea visible (no se definió un estilo `focus-visible` propio).
- Los botones con `target="_blank"` no avisan de que abren una ventana nueva.

## 7. Funcionalidades nuevas (24)

| #   | Funcionalidad                                                                             | Categoría     | Impacto | Dificultad | Prioridad |
| --- | ----------------------------------------------------------------------------------------- | ------------- | ------- | ---------- | --------- |
| 1   | Botón flotante de WhatsApp con mensaje precargado                                         | Fácil         | 9       | 1          | Alta      |
| 2   | Teléfono `tel:` + CTA "Cotizar" fijo en el header                                         | Fácil         | 8       | 1          | Alta      |
| 3   | Formulario de cotización funcional (Web3Forms/Formspree)                                  | Fácil         | 9       | 2          | Alta      |
| 4   | Sección de FAQ (seguros, mínimos, horarios, tipos de carga) + schema FAQPage              | Fácil         | 6       | 2          | Alta      |
| 5   | Barra de cifras (m², posiciones, años, clientes)                                          | Fácil         | 6       | 1          | Alta      |
| 6   | Logos de clientes + 3 testimonios reales                                                  | Fácil         | 8       | 2          | Alta      |
| 7   | Página de servicios real, una por servicio                                                | Impacto medio | 8       | 4          | Alta      |
| 8   | Landing por industria (e-commerce, alimentos secos, textil, repuestos)                    | Impacto medio | 7       | 4          | Media     |
| 9   | Formulario de cotización multi-paso con calificación                                      | Impacto medio | 8       | 4          | Alta      |
| 10  | Galería y tour virtual del depósito (fotos 360°/video 60 s)                               | Impacto medio | 7       | 3          | Media     |
| 11  | Calendly o agenda para "visitá el depósito"                                               | Impacto medio | 6       | 2          | Media     |
| 12  | Blog o guías SEO ("cuánto cuesta almacenar un pallet en GBA")                             | Impacto medio | 7       | 5          | Media     |
| 13  | Integración CRM (HubSpot free / Pipedrive) con los leads                                  | Impacto medio | 7       | 3          | Media     |
| 14  | **Calculadora de costo de almacenaje** (pallets × días × rotación)                        | Alto impacto  | 9       | 5          | Alta      |
| 15  | **Portal de clientes**: stock en tiempo real, movimientos, remitos (vía API del WMS)      | Alto impacto  | 9       | 8          | Media     |
| 16  | Integración con Tiendanube / Mercado Libre / Shopify para fulfillment                     | Alto impacto  | 9       | 8          | Media     |
| 17  | Seguimiento de envíos con número de remito                                                | Alto impacto  | 7       | 6          | Media     |
| 18  | Reportes mensuales automáticos por email a clientes                                       | Alto impacto  | 7       | 6          | Baja      |
| 19  | **Disponibilidad de espacio en vivo** ("Hoy: 120 posiciones libres")                      | Innovadora    | 8       | 4          | Alta      |
| 20  | **Cotizador instantáneo con precio orientativo** en lugar de "te contactamos"             | Innovadora    | 9       | 6          | Alta      |
| 21  | Cámara en vivo (time-lapse) o "transparencia radical" del depósito para clientes          | Innovadora    | 6       | 6          | Baja      |
| 22  | Asistente IA que responde preguntas operativas y precalifica por WhatsApp                 | Innovadora    | 7       | 6          | Media     |
| 23  | Marketplace de espacio ocioso: alquiler por pallet por semana para pymes estacionales     | Innovadora    | 8       | 8          | Media     |
| 24  | Sello de "SLA garantizado": compensación pública si no se cumplen los tiempos de despacho | Innovadora    | 8       | 3          | Media     |

## 8. Análisis de producto

**Qué problema resuelve**: una pyme o e-commerce del AMBA necesita sacar la mercadería de su local u oficina y tercerizar el almacenaje, la preparación y la distribución sin invertir en depósito propio. El sitio hoy **no ayuda a decidir**: no dice cuánto cuesta, qué mínimos hay, qué tipo de carga aceptan, cómo es el onboarding ni qué tecnología usan.

**Qué falta** (lo que un comprador de 3PL evalúa):

- Capacidades concretas: m², posiciones, altura, muelles, autoelevadores, horario, seguridad.
- Servicios desglosados: almacenaje, picking/packing, etiquetado, kitting, cross-docking, última milla, logística inversa.
- Proceso de onboarding (en 4 pasos) y tiempos.
- Tecnología: qué WMS usan y si el cliente puede ver su stock.
- Seguros y responsabilidad.
- Precios orientativos o modelo de pricing (por pallet/día, por m³, por pedido).
- Casos de éxito.

**Qué haría un competidor de clase mundial** (referencias de categoría: ShipBob, Red Stag, Flexport; localmente, los 3PL que integran con Mercado Libre/Tiendanube):

- Una home con promesa medible ("Despachamos el 99,5% de los pedidos el mismo día").
- Integraciones visibles (logos de Tiendanube, MELI, Shopify, VTEX).
- Cotizador online y precio "desde".
- Dashboard de cliente como argumento de venta (capturas reales).
- Contenido de autoridad (guías, comparativas) que capta tráfico de búsqueda informacional.
- Casos de estudio con números.

**Monetización adicional**:

- Almacenaje flexible "por pallet por semana" para picos estacionales (Hot Sale, Cyber Monday, Navidad).
- Fulfillment e-commerce con tarifa por pedido.
- Servicios de valor agregado: etiquetado, armado de kits, control de calidad, fotografía de producto en el depósito.
- Logística inversa (devoluciones e-commerce).
- Alquiler de oficina o espacio de coworking logístico dentro del depósito.
- Programa de referidos B2B (un mes de almacenaje gratis por referido que firme).

## 9. Roadmap

| Plazo                 | Mejoras                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Rápidas (< 1 día)** | Restaurar el teléfono y WhatsApp (revertir el diff o poner el número nuevo) · botón flotante de WhatsApp · `lang="es"` / `es_AR` · borrar `/services`, los posts demo, el RSS y `/decapcms` · quitar `@onwidget` · arreglar la URL del sitio y el canonical · mostrar el subtítulo del hero en móvil · ortografía (¿Quiénes somos?, ¡Escribinos!, innovación) · `title` en el iframe · `alt` descriptivos · titles y descriptions por página · Sitemap en `robots.txt` · instalar GA4/Plausible · usar `logoMar.png` como logo |
| **Cortas (1 semana)** | Formulario de cotización funcional + eventos de conversión · Política de privacidad real (Ley 25.326) · Schema LocalBusiness · Google Business Profile · barra de cifras · FAQ · CTA en el header y al final de cada sección · re-exportar imágenes (≤250 KB) + OG 1200×630 · fachada para el mapa · limpiar dependencias y archivos de deploy duplicados · reescribir el H1 y la propuesta de valor                                                                                                                           |
| **Medianas (1 mes)**  | Páginas por servicio y por industria · testimonios y logos reales · galería/video del depósito · formulario multi-paso conectado a un CRM · rediseño visual con identidad propia (paleta, tipografía, iconografía) · primeras 4 guías SEO · calculadora de costos v1                                                                                                                                                                                                                                                           |
| **Grandes (> 1 mes)** | Portal de clientes con stock en vivo (integración WMS) · integraciones con Tiendanube/MELI/Shopify · cotizador instantáneo · disponibilidad de espacio en vivo · asistente IA por WhatsApp · marketplace de espacio flexible                                                                                                                                                                                                                                                                                                   |

## 10. Priorización (todas las sugerencias)

| Sugerencia                                                      | Impacto | Dificultad | Prioridad |
| --------------------------------------------------------------- | ------- | ---------- | --------- |
| Restaurar teléfono/WhatsApp + botón flotante                    | 10      | 1          | Alta      |
| Formulario de cotización funcional                              | 9       | 2          | Alta      |
| Eliminar páginas y contenido demo (services, legales, RSS, CMS) | 9       | 1          | Alta      |
| Analítica + eventos de conversión                               | 8       | 2          | Alta      |
| Reescribir el H1 y la propuesta de valor con datos concretos    | 9       | 2          | Alta      |
| Subtítulo del hero visible en móvil                             | 7       | 1          | Alta      |
| `lang="es"`, canonical, URL del sitio, quitar `@onwidget`       | 7       | 1          | Alta      |
| Titles y descriptions únicos con keyword local                  | 7       | 1          | Alta      |
| Schema LocalBusiness + Google Business Profile                  | 8       | 2          | Alta      |
| Política de privacidad real                                     | 7       | 2          | Alta      |
| Prueba social (logos, testimonios, cifras)                      | 9       | 3          | Alta      |
| CTA sticky + CTA de cierre                                      | 7       | 1          | Alta      |
| Optimizar imágenes + OG 1200×630                                | 6       | 2          | Alta      |
| Páginas por servicio                                            | 8       | 4          | Alta      |
| FAQ + schema                                                    | 6       | 2          | Media     |
| Jerarquía de encabezados (h2 por sección)                       | 5       | 1          | Media     |
| Accesibilidad: iframe title, skip-link, alt, focus              | 5       | 2          | Media     |
| Logo real + paleta de marca                                     | 6       | 3          | Media     |
| Fachada de Google Maps                                          | 4       | 2          | Media     |
| Limpiar dependencias, icon set y config de hosting              | 3       | 2          | Media     |
| Quitar el modo oscuro y ViewTransitions                         | 3       | 1          | Baja      |
| Landings por industria                                          | 7       | 4          | Media     |
| Blog/guías SEO                                                  | 7       | 5          | Media     |
| Calculadora de costo                                            | 9       | 5          | Alta      |
| Portal de clientes                                              | 9       | 8          | Media     |
| Integraciones e-commerce                                        | 9       | 8          | Media     |

---

## Las 10 mejoras más importantes

1. **Restaurar WhatsApp y teléfono** y agregar un botón flotante de WhatsApp (hoy el diff los elimina).
2. **Formulario de cotización que funcione** y calificado (el actual pierde todos los leads).
3. **Eliminar todo el contenido demo** indexado: `/services`, privacidad/términos de AstroWind, RSS con posts ajenos, `/decapcms`, `@onwidget`.
4. **Reescribir la propuesta de valor**: H1 con beneficio + ubicación + público, subtítulo visible en móvil y datos duros (m², posiciones, años, horario, seguro).
5. **Medir**: GA4/Plausible + eventos en WhatsApp, tel, mail y formulario.
6. **SEO local**: Google Business Profile, schema LocalBusiness, NAP consistente, titles y descriptions con "depósito / operador logístico Hurlingham, Zona Oeste".
7. **Prueba social**: logos de clientes, testimonios con nombre y empresa, cifras.
8. **Páginas de servicio** individuales (almacenaje, picking/packing, distribución, fulfillment e-commerce).
9. **Fixes técnicos**: `lang="es"`, canonical, URL del sitio, h2 por sección, title del iframe, alt descriptivos, imágenes ≤250 KB, OG 1200×630.
10. **Identidad visual propia**: logo real, paleta de marca y fotos con personas y contexto. Que deje de parecer una plantilla.

## Las 5 ideas más originales para diferenciarse

1. **"Espacio disponible hoy"**: un contador en vivo de posiciones libres. Genera urgencia y transparencia, y ningún 3PL pyme lo hace.
2. **Cotizador instantáneo con precio "desde"**: en un mercado donde todos dicen "consultanos", publicar el precio es una ventaja enorme.
3. **SLA con garantía pública**: "Si no despachamos en 24 h, ese día no se cobra". Convierte una promesa genérica en un argumento verificable.
4. **Almacenaje flexible para picos estacionales** (Hot Sale, Cyber Monday, Navidad), por pallet y por semana, con checkout online.
5. **"Tu depósito en el bolsillo"**: portal o WhatsApp bot donde el cliente consulta su stock y pide despachos por chat. Convierte la "Tecnología de Vanguardia" genérica en algo tangible.

## Plan de acción — próximos 30 días

**Semana 1: dejar de perder leads y credibilidad**

- Día 1: revertir la eliminación del teléfono y WhatsApp (o actualizar los números), agregar el botón flotante de WhatsApp y el `tel:` en el header.
- Día 1: borrar `services.astro`, los posts demo, el RSS, `public/decapcms`, `hero-image.png` y los badges de app stores. Quitar `@onwidget`. `lang: es`. Arreglar `site:`.
- Día 2: formulario de cotización conectado (Web3Forms/Formspree → email + Google Sheet) con página de "gracias".
- Día 2: instalar GA4 o Plausible con eventos de conversión. Configurar Search Console.
- Días 3–5: política de privacidad y términos reales (razón social, CUIT, domicilio, Ley 25.326).

**Semana 2: propuesta de valor y SEO local**

- Nuevo H1 y subtítulo (visible en móvil) y barra de cifras con datos reales.
- Titles y descriptions por página, h2 por sección, alt descriptivos, title del iframe, skip-link.
- Schema LocalBusiness, creación u optimización de Google Business Profile, pedir reseñas a 5–10 clientes actuales.
- Re-exportar imágenes y crear una OG 1200×630 con logo.

**Semana 3: confianza y contenido**

- Sesión de fotos o video de 60 s del depósito con el equipo.
- Recolectar 3 testimonios y los logos de clientes (con permiso).
- Página `/servicios` con sub-secciones y FAQ con schema.
- Logo real en el header y paleta de marca aplicada.

**Semana 4: medir e iterar**

- Revisar los datos: tasa de clic en WhatsApp y formulario, páginas de salida, dispositivos.
- Publicar las 2 primeras guías SEO ("Cuánto cuesta almacenar mercadería en GBA en 2027", "Cómo elegir un operador logístico 3PL").
- Prototipo de la calculadora de costos (aunque sea una versión simple con un rango de precios).
- Definir el KPI objetivo para el mes 2 (p. ej., 15 leads calificados/mes) y priorizar el roadmap mediano.
