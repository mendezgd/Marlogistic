# Marlogistic 2.0: reimaginación completa de la homepage

Fecha: 2026-12-10 · Base: rama `mejoras-marca-y-auditoria` (el logo y la paleta grafito + azul acero ya están aplicados) y las 8 fotos reales en `src/assets/images/`.

Única restricción: **el logo no se toca** (isotipo «M persiana» + logotipo «MARLOGISTIC»). Todo lo demás se repiensa desde cero.

> Los datos entre corchetes, como `[X m²]`, son **huecos que tiene que llenar Marlogistic con datos reales**. No invento cifras: la propuesta funciona precisamente porque reemplaza los adjetivos por números verificables.

---

# 1. Diagnóstico honesto

Después de la limpieza de esta semana el sitio ya no tiene contenido falso, pero **sigue siendo una plantilla genérica de SaaS que alguien vistió con fotos de un depósito**. La estructura (hero centrado → grilla de 6 íconos → 3 bloques imagen + bullets) es la misma de miles de landings de 2020–2022 y no responde a cómo compra un cliente de logística.

**Lo que se ve viejo**

- **Hero centrado con título, subtítulo, dos botones y una foto debajo.** Es el patrón por defecto de AstroWind (y de Bootstrap antes). La foto (`mar9`, autoelevadores) queda encajonada en un rectángulo con bordes redondeados, _abajo_ del texto: el usuario tiene que scrollear para ver el depósito.
- **El H1 «Marlogistic Operador 3PL» repite el logo** y no promete nada. La palabra «Marlogistic» aparece 3 veces en la primera pantalla (logo, H1 y subtítulo).
- **Una grilla de 6 features con íconos de línea genéricos** (`tabler:server` para «almacenamiento», `tabler:components` para «tecnología»). Es el componente más «plantilla» que existe.
- **Animaciones fade-up en todos los bloques.** Ese gesto de 2019 hoy se lee como plantilla, y en móvil retrasa la lectura.
- **Fotos verticales de celular (3024×4032) recortadas a cuadrados.** Se pierde la escala del galpón, que es justamente el activo más impresionante.
- **La franja «Filosofía: Nos impulsa el orden…»** parece un aviso de cookies, no un manifiesto.

**Lo que confunde**

- No queda claro **para quién** es (¿pyme?, ¿e-commerce?, ¿industria?) ni **qué servicios concretos** hay (¿picking?, ¿cross-docking?, ¿distribución?).
- «A nivel global» contra «Hurlingham» y «distintos puntos del país»: la propuesta se contradice sola.
- Tres secciones seguidas con la misma forma (imagen + 3 tildes) generan scroll ciego: el usuario no sabe si sigue leyendo algo nuevo.
- «Servicio» en el menú lleva a una lista de adjetivos, no a servicios.

**Lo que está desaprovechado (y es oro)**

- **Las fotos son reales y buenas.** Muestran un galpón de chapa enorme con muelle de carga y rampa (`mar2`, `mar3`, `mar7`), una nave interior con pasillos demarcados en amarillo, racks y bobinas (`mar5`, `mar6`), y una flota de autoelevadores rojos nuevos (`mar1`, `mar4`, `mar9`). Eso transmite **capacidad física**, que es lo que compra un cliente de 3PL. Hoy se usan como relleno decorativo.
- **La historia familiar** («de generación en generación») es un diferencial emocional frente a los 3PL corporativos, y está enterrada en un bullet.
- **La ubicación** (cerca de Ruta 4 y del Camino del Buen Ayre) es un argumento comercial (tiempos a CABA, a los accesos, a los puertos) y hoy vive escondida en otra página.
- **El logo** (una «M» que es a la vez un galpón con persiana) tiene un concepto fuerte que el sitio no retoma visualmente en ningún lado.

---

# 2. Los 10 problemas principales (por impacto)

| #   | Problema                                                                                                                                                 | Impacto |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | **La propuesta de valor no existe.** El H1 repite el nombre y el subtítulo es genérico. Un visitante no puede responder «¿por qué ellos?» en 5 segundos. | Crítico |
| 2   | **Cero prueba.** Ni números, ni clientes, ni testimonios, ni certificaciones. Todo son adjetivos («vanguardia», «última generación»).                    | Crítico |
| 3   | **No hay oferta concreta.** No se ven los servicios, ni para quién son, ni cómo se contrata, ni cuánto cuesta aproximadamente.                           | Crítico |
| 4   | **Conversión débil.** Un solo CTA genérico («Contactanos»), el formulario vive en otra página y no hay CTA de cierre.                                    | Alto    |
| 5   | **Primera impresión de plantilla.** El hero centrado con la foto encajonada abajo se lee como «otra landing más».                                        | Alto    |
| 6   | **Las fotos se usan mal.** Recortes cuadrados, sin escala, sin narrativa ni pies de foto.                                                                | Alto    |
| 7   | **La jerarquía es plana.** No hay h2 por sección y tres bloques idénticos seguidos.                                                                      | Medio   |
| 8   | **La ubicación como argumento está desaprovechada.** El mapa está en otra página y no dice tiempos ni accesos.                                           | Medio   |
| 9   | **Hay ruido de plantilla:** el toggle de modo oscuro, las animaciones en todo y la franja «Filosofía».                                                   | Medio   |
| 10  | **Velocidad percibida.** Las fotos fuente pesan cerca de 900 KB y el hero se descarga en variantes de 700 KB o más.                                      | Medio   |

---

# 3. Nueva dirección creativa

## Concepto: «Industrial preciso»

Marlogistic no es una startup tech ni una multinacional. Es **una empresa familiar con un galpón impecable, máquinas nuevas y obsesión por el orden** (su propia filosofía). La estética tiene que transmitir exactamente eso: **solidez física + precisión operativa + cercanía humana.**

Referencias de lenguaje (no de copia): la señalética industrial, las marcas de piso de un depósito, los planos técnicos y las fichas de especificación. Todo lo que un jefe de logística reconoce como «esta gente es seria».

## Estilo visual

- **Fotografía protagonista, a sangre** (full-bleed): el galpón ocupa la pantalla, no un rectángulo.
- **Superficies planas y bordes rectos o casi rectos** (radio de 4–6 px, no 16 px «tipo app»). Lo industrial no es redondeado.
- **Retícula visible** como recurso gráfico: líneas finas de 1 px que dividen secciones, como un plano o una planilla. Transmite orden.
- **Bloques de datos con tipografía tabular** (las cifras como protagonistas visuales).
- **Motivo gráfico derivado del logo:** las **lamas de la persiana** (las franjas horizontales azules del isotipo) como patrón y elemento de transición: separadores, el fondo del CTA final, el loader y el estado hover. La marca ya tiene un sistema visual escondido y hay que sacarlo a la luz.

## Paleta de colores

Se mantiene la base derivada del logo y se agrega un acento funcional tomado de las fotos (la demarcación amarilla del piso de la nave):

| Rol                | Color     | Uso                                                                                                         |
| ------------------ | --------- | ----------------------------------------------------------------------------------------------------------- |
| Grafito profundo   | `#17191B` | Hero, CTA final, footer (secciones oscuras)                                                                 |
| Grafito            | `#262A2D` | Superficies oscuras secundarias                                                                             |
| Texto              | `#212528` | Texto principal sobre claro                                                                                 |
| Hueso              | `#F5F5F4` | Fondo claro principal (más cálido que el blanco puro)                                                       |
| Gris isotipo       | `#E0DDDC` | Bordes y separadores sobre claro                                                                            |
| **Azul acero**     | `#3A64A0` | Color de marca: CTA, enlaces, acentos                                                                       |
| Azul acero claro   | `#9DB5D6` | Acentos sobre fondo oscuro                                                                                  |
| **Amarillo señal** | `#F2C230` | **Solo** para datos o indicadores clave (no para botones). Uso mínimo: máximo 1–2 apariciones por pantalla. |

Regla: el 70% del sitio es hueso/grafito, el 25% fotografía y el 5% color. El azul es para _actuar_ y el amarillo para _destacar un número_.

Se elimina el modo oscuro como opción de usuario: **el sitio alterna secciones oscuras y claras por diseño** (narrativa visual), algo más moderno y con la mitad del costo de mantenimiento.

## Tipografías

- **Titulares:** una grotesca con carácter industrial y ancho compacto, por ejemplo **Archivo** (con su eje de ancho), **Barlow Semi Condensed** o **Familjen Grotesk**. Todas son gratuitas y combinan con el logotipo, que es una grotesca pesada y ancha. Titulares grandes, con interletrado ajustado y en mayúsculas solo para etiquetas.
- **Texto:** **Inter** (ya instalada) o **IBM Plex Sans**, que suma un tono técnico.
- **Datos:** **IBM Plex Mono** o la variante tabular de Inter (`font-variant-numeric: tabular-nums`) para cifras, códigos, horarios y especificaciones.
- Escala tipográfica fluida con `clamp()`: H1 de 44 px en móvil a 88 px en escritorio, H2 de 32 a 56 px y cuerpo de 17–18 px (más grande que hoy, porque se lee mejor).

## Espaciados

- Sistema de 8 px. Secciones de 96–160 px de alto en escritorio y 64–96 px en móvil.
- Contenedor de 1280 px con retícula de 12 columnas. Los textos nunca superan los 68 caracteres por línea.
- **Asimetría intencional:** texto en 5 columnas e imagen en 7, en lugar de siempre 50/50.

## Diseño de secciones

Alternancia **oscuro → claro → claro → oscuro → claro → oscuro**, con cada sección delimitada por una línea de retícula y una **etiqueta técnica** pequeña arriba a la izquierda (`01 — SERVICIOS`, `02 — INSTALACIONES`…), como un plano.

## Componentes

- **Botón primario:** azul acero, rectangular (radio de 4 px), con texto en peso semibold y una flecha `→` que se desplaza 4 px al hacer hover.
- **Botón secundario:** contorno de 1 px, del color del texto.
- **Tarjeta de servicio:** sin sombra, con borde de 1 px, número de índice, título, 2 líneas y una lista de «qué incluye». Al hacer hover, el borde se vuelve azul y aparecen las lamas.
- **Ficha técnica (spec sheet):** una tabla de 2 columnas (dato / valor) con tipografía mono. Es el componente más distintivo y se usa para las instalaciones.
- **Contador de cifras:** número grande, unidad pequeña y una línea de contexto.
- **Píldora de estado:** un punto de color + texto, por ejemplo «● Espacio disponible para nuevos clientes».
- **Formulario en pasos** (ver sección 4).

## Interacciones

- **Header que se compacta** al scrollear: pasa de transparente sobre el hero a sólido con desenfoque, y el CTA «Cotizar» queda siempre visible.
- **CTA flotante en móvil:** una barra inferior fija con «Pedir cotización», que aparece después del hero.
- **Galería de instalaciones** con desplazamiento horizontal (arrastrable en desktop, deslizable en móvil).
- **Mapa de accesos interactivo:** al pasar por cada destino (CABA, Panamericana, Acceso Oeste, puerto) se resalta la ruta y el tiempo estimado.
- **Hover informativo en las fotos:** un pie de foto técnico aparece al pasar (por ejemplo, «Nave 1 · pasillos de 3,5 m · demarcación de seguridad»).

## Animaciones

Pocas, con propósito, y respetando `prefers-reduced-motion`:

- **La persiana del hero:** al cargar, las lamas azules del isotipo «suben» como una persiana que se abre y revela la foto del galpón (unos 900 ms, una sola vez). Es la firma de la marca.
- **Los contadores** de cifras avanzan de 0 al valor cuando entran en pantalla.
- **Revelado de secciones** con `clip-path` o un desplazamiento sutil de 12 px. Nada de los fade-up de 2 rem actuales.
- **Transiciones entre páginas** con View Transitions nativas: el logo y el header persisten.
- Se eliminan todas las animaciones decorativas que no comunican nada.

## Uso de imágenes

- **Hero:** `mar3`, la única foto horizontal (3840×2160), con la fachada completa del galpón, el muelle y la playa de maniobras. Va a sangre, con un degradado grafito de izquierda a derecha para que el texto se lea.
- **Instalaciones:** `mar5` y `mar6` (interior con racks, demarcación amarilla y bobinas) en formato grande y vertical. Su perspectiva central de pasillo es perfecta para composiciones verticales.
- **Flota:** `mar1`, `mar4` y `mar9` (autoelevadores nuevos) en la ficha técnica de equipamiento.
- **Operación:** `mar2` (rampa con camión) para el bloque de «cómo trabajamos».
- **Lo que falta y hay que producir:** **fotos de personas.** El equipo, la familia y operarios trabajando. Hoy no hay ni un ser humano en el sitio, y es una empresa familiar. Es la mayor carencia visual.
- Todas las fotos se re-exportan a 2400 px como máximo, en AVIF y WebP, con `fetchpriority="high"` solo en el hero.

## Uso de iconografía

- **Menos íconos, más datos.** Se eliminan los 6 íconos genéricos de la grilla actual.
- Los íconos que quedan siguen un **solo estilo**: trazo de 1,5 px, esquinas rectas y un set técnico (Tabler o Phosphor en estilo _thin/regular_). Se usan solo como apoyo en servicios y procesos.
- **Pictogramas a medida** para 4–5 conceptos clave (pallet, muelle, persiana, camión, escáner), dibujados con el mismo lenguaje geométrico del isotipo. Si no hay presupuesto, es mejor no tener íconos que tener íconos genéricos.

---

# 4. Rediseño completo de la arquitectura

## Qué se elimina

- La franja **«Filosofía»**: su contenido pasa al manifiesto de la sección «Nosotros».
- La **grilla de 6 features con íconos**: se reemplaza por servicios reales y datos.
- Los **3 bloques imagen + 3 tildes**: se reemplazan por narrativa con datos.
- El **toggle de modo oscuro**.
- La página **`/ubicacion` como destino principal**: la ubicación pasa a ser una sección de la home (la página queda para SEO local).
- La página **`/contact` aislada**: el formulario vive también en la home, en la sección final.

## Qué se mueve

- **La historia familiar**: pasa de un bullet a una sección con foto del equipo.
- **El mapa**: pasa de otra página a una sección de «accesos» con tiempos.
- **El formulario**: pasa de una página huérfana a ser el cierre de la home.

## Qué se agrega

Barra de cifras, servicios concretos, ficha técnica de instalaciones, proceso de onboarding, sectores atendidos, prueba social, FAQ, formulario en pasos y footer completo.

## Nueva estructura de la homepage, sección por sección

```
┌─ 00 HEADER (sticky, transparente → sólido)
├─ 01 HERO (oscuro, foto a sangre, animación de persiana)
├─ 02 BARRA DE CIFRAS (oscuro, continuación del hero)
├─ 03 SERVICIOS (claro)
├─ 04 INSTALACIONES · ficha técnica + galería (claro)
├─ 05 CÓMO TRABAJAMOS · 4 pasos (oscuro)
├─ 06 PARA QUIÉN · sectores (claro)
├─ 07 UBICACIÓN Y ACCESOS (claro, mapa)
├─ 08 NOSOTROS · empresa familiar (foto del equipo)
├─ 09 CLIENTES Y TESTIMONIOS (claro)
├─ 10 PREGUNTAS FRECUENTES (claro)
├─ 11 CTA FINAL + FORMULARIO (oscuro, patrón de lamas)
└─ 12 FOOTER (grafito profundo)
```

**00 — Header**
Logo a la izquierda. En el centro, los enlaces Servicios · Instalaciones · Cómo trabajamos · Ubicación · Nosotros, que son anclas con scroll suave e indicador de sección activa. A la derecha, el botón primario **«Pedir cotización»**. Arriba del todo, una línea fina de 32 px con «● Espacio disponible · Respondemos en menos de 24 h hábiles · pedidos@marlogistic.com.ar».

**01 — Hero**

- A sangre sobre la foto `mar3`, con un degradado grafito al 85% en el tercio izquierdo.
- Etiqueta: `OPERADOR LOGÍSTICO 3PL · ZONA OESTE GBA`.
- H1 (2 líneas como máximo): **«Tu mercadería, en orden.»**
  - Alternativas para testear: «Almacenamos y movemos tu mercadería como si fuera nuestra.» o «El depósito que tu empresa no tiene que construir.»
- Bajada (2 líneas): «Almacenamiento, preparación de pedidos y distribución desde Hurlingham, a minutos de CABA y de los principales accesos. Empresa familiar, operación profesional.»
- CTAs: **«Pedir cotización →»** (primario) y «Ver instalaciones» (secundario).
- Abajo a la derecha: la píldora «● Espacio disponible para nuevos clientes».
- Animación de entrada: la persiana de lamas que se abre (ver sección 3).

**02 — Barra de cifras**
Pegada al hero, con 4 columnas y número grande en tipografía tabular:
`[X.XXX m²] cubiertos` · `[XXX] posiciones de pallet` · `[XX] años de experiencia` · `[24 h] respuesta garantizada`.
Si todavía no hay cifras validadas, es mejor no publicar esta barra que inventarla.

**03 — Servicios** (`01 — SERVICIOS`)
H2: «Todo lo que pasa entre que tu mercadería llega y sale.» Debajo, una grilla de 3 columnas en escritorio y un carrusel en móvil, con 6 servicios reales. Cada uno tiene un número, un nombre, una línea de beneficio y una lista de «Incluye»:

1. **Almacenamiento**: por pallet o por m², con control de inventario.
2. **Recepción y control**: descarga, conteo, etiquetado y ubicación.
3. **Preparación de pedidos**: picking, packing y armado de kits.
4. **Cross-docking**: transferencia sin almacenaje.
5. **Distribución**: AMBA y despacho a transportes del interior.
6. **Fulfillment e-commerce**: pedidos de tienda online preparados y despachados.

_(Marlogistic tiene que confirmar cuáles ofrece realmente; los que no, se sacan.)_

**04 — Instalaciones** (`02 — INSTALACIONES`)
Layout asimétrico. A la izquierda (5 columnas), el H2 «Infraestructura que se puede visitar.» y la **ficha técnica**:

|                      |                                                    |
| -------------------- | -------------------------------------------------- |
| Superficie cubierta  | `[X.XXX m²]`                                       |
| Altura libre         | `[X m]`                                            |
| Muelles de carga     | `[X]` con rampa niveladora                         |
| Equipamiento         | `[X]` autoelevadores eléctricos                    |
| Seguridad            | Monitoreo 24/7 · `[cámaras / alarma / vigilancia]` |
| Horario de operación | `[Lun–Vie 8–18 h]`                                 |
| Seguro de mercadería | `[Sí / cobertura]`                                 |

A la derecha (7 columnas), una **galería horizontal** con `mar5`, `mar6`, `mar2`, `mar1` y `mar7`, cada foto con su pie técnico. Al final, un CTA: «Coordiná una visita al depósito →». La visita en persona es el mejor cierre de venta para un 3PL.

**05 — Cómo trabajamos** (`03 — PROCESO`, fondo oscuro)
4 pasos horizontales unidos por una línea, como una cinta transportadora:

1. **Contanos qué necesitás**: completás el formulario y respondemos en 24 h.
2. **Visita y propuesta**: conocés el depósito y recibís una cotización a medida.
3. **Ingreso de mercadería**: recepción, control y carga en el sistema.
4. **Operación diaria**: despachos, reportes y un contacto directo asignado.

**06 — Para quién** (`04 — SECTORES`)
Chips o tarjetas por tipo de cliente: Pymes en crecimiento · E-commerce · Distribuidores mayoristas · Industria (insumos y producto terminado) · Importadores.
Cada sector abre un panel con «el problema típico → cómo lo resolvemos». Además, ayuda al SEO con landings por sector en el futuro.

**07 — Ubicación y accesos** (`05 — UBICACIÓN`)
A la izquierda, un **mapa estilizado** (SVG con la paleta de marca) en lugar del iframe de Google, con el depósito marcado con el isotipo y las rutas principales. A la derecha, una lista de **tiempos estimados**: a la Ruta 4 en `[X min]`, al Camino del Buen Ayre en `[X min]`, al Acceso Oeste en `[X min]`, a CABA en `[X min]` y al Puerto de Buenos Aires en `[X min]`. Debajo van la dirección completa, un botón «Cómo llegar» (que abre Google Maps) y una nota para transportistas (altura máxima, maniobra con semirremolque).

**08 — Nosotros** (`06 — NOSOTROS`)
Una foto grande **del equipo o la familia** en el depósito (hay que producirla) y, al lado, un **manifiesto corto** en primera persona:

> «Somos una empresa familiar. Aprendimos el oficio de quienes nos precedieron y lo hacemos con la misma regla: orden, cuidado y palabra. Tu mercadería no es un número de posición: es tu negocio.»

Firma con nombre y cargo. Debajo, 3 valores con ejemplos concretos, no adjetivos: «Orden» → «Inventario auditado cada [X]». Así la filosofía actual se convierte en una sección con alma.

**09 — Clientes y testimonios** (`07 — CLIENTES`)

- Una fila de logos de clientes en escala de grises, con permiso.
- 2 o 3 testimonios con **nombre, cargo, empresa y una cifra** («Pasamos de 3 días a 24 h en preparación de pedidos»).
- Si todavía no hay testimonios, la sección se oculta. Es mejor no mostrar nada que mostrar algo falso.

**10 — Preguntas frecuentes** (`08 — FAQ`)
Un acordeón con 6–8 preguntas: ¿Cuál es el mínimo de pallets? ¿Cómo se cobra? ¿Qué mercadería no aceptan? ¿Está asegurada? ¿Puedo ver mi stock? ¿Cuánto tarda el ingreso? ¿Trabajan con Mercado Libre/Tiendanube? ¿Puedo visitar el depósito? Va con schema `FAQPage` para SEO.

**11 — CTA final + formulario** (fondo grafito con el patrón de lamas azules)

- H2: **«Contanos qué necesitás guardar.»**
- **Formulario en 3 pasos** dentro de la misma tarjeta:
  1. ¿Qué necesitás? Chips de selección múltiple: Almacenamiento / Preparación de pedidos / Distribución / E-commerce / Otro.
  2. ¿Cuánto? Pallets aproximados (rango con chips: 1–10 · 10–50 · 50–200 · +200) y desde cuándo.
  3. Tus datos: nombre, empresa, email y un mensaje opcional.
- Una barra de progreso con las 3 lamas del isotipo, que se van llenando.
- Una garantía debajo del botón: «Respondemos en menos de 24 h hábiles. Sin compromiso.»
- Al lado, el contacto directo: pedidos@marlogistic.com.ar.
- El envío usa el Web3Forms que ya está conectado.

**12 — Footer**
Logo, una frase de marca, la dirección completa, el email, el horario y las columnas Servicios / Empresa / Legal (privacidad real). Abajo van la razón social, el CUIT y el © con el año, más una franja final con el patrón de lamas como cierre visual.

---

# 5. Cambios radicales que mejorarían la página

1. **«La persiana» como sistema de marca completo.** El isotipo es un galpón con persiana, así que esa persiana tiene que estar en todas partes: la animación de apertura del hero, el loader, la barra de progreso del formulario, el patrón del CTA, los separadores y hasta el favicon animado cuando hay una notificación. Ningún competidor tiene un activo visual tan conceptual, y hoy no se usa.
2. **Indicador de espacio disponible en vivo.** «● Hoy: `[X]` posiciones libres». Lo actualiza a mano el equipo desde un Google Sheet o un CMS liviano. Genera urgencia real y transparencia, y obliga al visitante a pensar «¿entro yo?».
3. **Precio «desde» publicado.** «Almacenamiento desde $`[X]` por pallet al mes». En un rubro donde todos dicen «consultanos», publicar un precio orientativo filtra a los curiosos y genera confianza inmediata. Aunque sea un rango.
4. **«Visitá el depósito» como CTA principal alternativo.** Para un 3PL, la visita física cierra la venta. Se puede agendar un turno de visita (Cal.com o Calendly) directo desde el sitio. Es mejor que «Contactanos».
5. **Ficha técnica descargable en PDF.** «Descargá la ficha técnica de Marlogistic» a cambio del email. El comprador de logística la reenvía a su jefe o a su área de compras, así que es un lead calificado y un vendedor silencioso.
6. **Mapa isocrónico.** En lugar de un pin en Google Maps, un mapa con anillos de tiempo de 15, 30 y 45 minutos alrededor del depósito. Comunica en un segundo el argumento «estamos cerca de todo».
7. **Recorrido de un pallet.** Una sección de scroll narrativo (scrollytelling) que sigue a un pallet desde que entra por el muelle (`mar2`), pasa por el rack (`mar5`) y el picking, hasta que sale en el camión. Usa las fotos reales y explica el servicio sin bullets.
8. **Garantía pública de SLA.** «Si no despachamos en 24 h, ese día no lo cobramos». Convierte la promesa genérica en un argumento verificable y diferencial.
9. **El dueño en video.** 45 segundos del responsable recorriendo la nave y diciendo por qué hacen esto. Para una empresa familiar, la cara humana vale más que cualquier diseño.
10. **Página «Cómo nos elegís»** con un comparativo honesto: «Depósito propio vs. Marlogistic» (costo fijo, personal, seguros, equipamiento, flexibilidad). Educa, posiciona y es contenido SEO de alto valor.

---

# 6. Benchmark moderno (qué tomaría, sin copiar)

| Referencia                                                                   | Qué tomaría                                                                                                                       |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Flexport**                                                                 | El tono sobrio y confiado, con datos como protagonistas y fotografía de operación real sin efectos.                               |
| **ShipBob / Red Stag Fulfillment**                                           | La claridad de la oferta: servicios con «qué incluye», el proceso de onboarding en pasos y las FAQ que atacan objeciones.         |
| **Linear / Vercel**                                                          | La disciplina tipográfica, los fondos oscuros con detalles de 1 px, las micro-interacciones precisas y el header que se compacta. |
| **Stripe**                                                                   | El formulario o configurador en pasos que se siente liviano, y las cifras con contexto.                                           |
| **Sitios de arquitectura e industria (estudios, fabricantes de maquinaria)** | La ficha técnica como pieza de diseño, la retícula visible y la fotografía a gran escala del espacio.                             |
| **Señalética industrial (ISO 7010, demarcación de piso)**                    | El amarillo señal usado con economía, las etiquetas numeradas y la jerarquía funcional.                                           |
| **Sitios de empresas familiares premium (bodegas, talleres)**                | El manifiesto en primera persona, la firma del fundador y las fotos del equipo: la calidez sin perder el profesionalismo.         |

---

# 7. Comparativa antes y después

| Aspecto            | Hoy                                           | Versión 2.0                                                                       | Por qué es mejor                                                        |
| ------------------ | --------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Primera impresión  | Plantilla SaaS con foto encajonada            | Galpón real a sangre + persiana que se abre                                       | En 1 segundo se entiende «depósito serio, real, grande».                |
| Propuesta de valor | «Marlogistic Operador 3PL»                    | «Tu mercadería, en orden.» + qué, dónde y para quién                              | Responde «¿qué gano?» y no solo «¿qué son?».                            |
| Prueba             | Adjetivos                                     | Cifras, ficha técnica, clientes, fotos con contexto                               | La confianza B2B se construye con datos verificables.                   |
| Oferta             | 6 features genéricas                          | 6 servicios con «Incluye» + sectores                                              | El comprador encuentra _su_ caso.                                       |
| Conversión         | 1 CTA genérico y un formulario en otra página | CTA sticky, formulario en pasos en la home, visita al depósito, ficha descargable | Más puntos de entrada según la madurez del lead y menos fricción.       |
| Ubicación          | En otra página, con un iframe                 | Una sección con tiempos de acceso                                                 | Convierte un dato en un argumento de venta.                             |
| Humanidad          | 0 personas                                    | Equipo, manifiesto, firma, video                                                  | La «empresa familiar» deja de ser un bullet y se vuelve un diferencial. |
| Ritmo visual       | Bloques idénticos repetidos                   | Alternancia oscuro/claro, asimetría, numeración                                   | Cada scroll trae algo nuevo y no hay scroll ciego.                      |
| Identidad          | El logo aparece solo en el header             | La persiana como sistema gráfico                                                  | Recordación de marca y diferenciación real.                             |
| Velocidad          | Imágenes de 700 KB o más, animaciones en todo | AVIF, hero priorizado, animaciones mínimas                                        | El contenido aparece antes y se siente premium.                         |

**Para el usuario actual** (un comprador B2B que llega desde Google o una recomendación, muchas veces desde el celular): hoy necesita llamar o escribir para saber lo básico. En la versión 2.0 **resuelve el 80% de sus preguntas sin contactar** (qué hacen, para quién, dónde, cuánta capacidad, cómo empiezo) y, cuando contacta, lo hace ya calificado. Eso significa menos consultas pero mejores, y ciclos de venta más cortos.

---

# 8. Propuesta final: cómo se vería la homepage terminada

**Al abrir el sitio en escritorio.** La pantalla está en grafito profundo. En el centro, durante menos de un segundo, las lamas azules del isotipo se deslizan hacia arriba como una persiana que se abre y revelan la fotografía del galpón: la fachada de chapa gris, el muelle con su rampa, el cielo azul. La foto ocupa toda la pantalla. A la izquierda, sobre un degradado grafito, aparece una etiqueta pequeña en azul claro, `OPERADOR LOGÍSTICO 3PL · ZONA OESTE GBA`. Debajo, en una grotesca compacta de 88 px en color hueso, «Tu mercadería, en orden.», y dos líneas de bajada en gris claro. Dos botones: uno azul acero, rectangular, «Pedir cotización →», y uno de contorno, «Ver instalaciones». Abajo a la derecha hay una píldora semitransparente con un punto amarillo: «● Espacio disponible para nuevos clientes». El header es transparente: logo con el logotipo en hueso, cinco enlaces y el botón «Pedir cotización».

**Primer scroll.** El hero se funde con una barra de cifras sobre grafito. Cuatro números grandes en tipografía tabular hueso, con el número clave subrayado por una línea amarilla de 2 px, separados por líneas verticales de 1 px. Los números cuentan hacia arriba una sola vez. El header ya es sólido, con desenfoque y su sombra sutil.

**Servicios.** El fondo cambia a hueso. Arriba a la izquierda, `01 — SERVICIOS` en mono gris. El titular grande ocupa 8 columnas. Debajo hay seis tarjetas con borde fino de 1 px, sin sombras, con un número `01`–`06` en azul, el nombre del servicio en semibold, una línea de beneficio y una lista breve de «Incluye» con guiones. Al pasar el mouse, el borde se vuelve azul y aparecen tres lamas finas en la esquina superior derecha.

**Instalaciones.** Composición asimétrica. A la izquierda, la ficha técnica como una tabla limpia: datos en gris, valores en mono negro y líneas de 1 px entre filas. A la derecha, una galería horizontal de fotos verticales grandes: el pasillo con demarcación amarilla, las bobinas, la flota de autoelevadores rojos, la rampa con el camión. Cada foto lleva un pie técnico en mono pequeño. Una flecha invita a arrastrar. Al final, el enlace «Coordiná una visita al depósito →».

**Cómo trabajamos.** Fondo grafito. Cuatro pasos unidos por una línea horizontal que se va dibujando con el scroll, como una cinta. Cada paso tiene un número grande en azul claro, un título y una línea de texto.

**Para quién.** Vuelve el hueso. Una fila de chips («Pymes», «E-commerce», «Distribuidores», «Industria», «Importadores»). Al tocar uno, el panel de abajo cambia y muestra el problema típico y la solución, con una foto relacionada.

**Ubicación.** Un mapa vectorial en tonos grafito y hueso, con las rutas en gris y el depósito marcado con el isotipo. Tres anillos concéntricos punteados marcan 15, 30 y 45 minutos. Al lado, la lista de destinos con sus tiempos en mono, la dirección y un botón «Cómo llegar».

**Nosotros.** Una foto grande del equipo frente a la persiana del galpón. Al lado, el manifiesto en un cuerpo de 22 px con interlineado generoso, firmado con nombre y cargo. Debajo, tres valores con un ejemplo concreto cada uno.

**Clientes.** Una fila de logos grises que se colorean al pasar. Dos testimonios grandes entre comillas tipográficas, con nombre, cargo, empresa y la cifra del resultado resaltada en amarillo.

**Preguntas frecuentes.** Un acordeón limpio, una pregunta por línea, con un «+» que rota a «×».

**Cierre.** Fondo grafito profundo con el patrón de lamas azules muy sutil, al 8% de opacidad. Titular en hueso: «Contanos qué necesitás guardar.» A la derecha, una tarjeta hueso con el formulario en 3 pasos, chips seleccionables y una barra de progreso de tres lamas. Debajo del botón: «Respondemos en menos de 24 h hábiles. Sin compromiso.»

**Footer.** Logo, una frase, los datos de contacto y las columnas de enlaces. Abajo van la razón social, el CUIT y el ©. La última línea es una franja de lamas azules a todo el ancho: la persiana que se cierra.

**En móvil.** El hero mantiene la foto a sangre en vertical (recorte inteligente de `mar3` centrado en el muelle), con el titular en 44 px. Las cifras se muestran en una grilla de 2×2. Los servicios pasan a un carrusel deslizable y las instalaciones a una galería vertical. Después del hero aparece una **barra inferior fija** con «Pedir cotización». El formulario muestra un paso por pantalla, con chips grandes fáciles de tocar.

**Rendimiento objetivo:** LCP < 1,8 s en 4G, CLS < 0,05, HTML + CSS críticos < 50 KB, hero en AVIF < 180 KB, JavaScript < 30 KB (solo galería, contadores, formulario y persiana).

---

# Puntuación

**Diseño actual: 4/10**
Ya no tiene contenido falso, el logo y la paleta están bien aplicados, es rápido de base (sitio estático) y las fotos son reales. Pero estructural y visualmente sigue siendo una plantilla:

- no hay propuesta de valor;
- no hay prueba ni oferta concreta;
- la jerarquía es plana;
- la conversión es mínima;
- ninguna decisión de diseño nace de la marca ni del negocio.

Cumple la función de «existir en internet». No cumple la de vender.

**Propuesta 2.0: 8,5/10**

- Nace del negocio: un 3PL se compra por capacidad, confianza y ubicación, y cada sección responde a una de esas tres cosas.
- Convierte el logo en un sistema visual propio.
- Usa las fotos reales como activo principal.
- Multiplica los puntos de conversión sin agregar fricción.
- Cumple con estándares actuales de accesibilidad y rendimiento.

No llega a 10 porque **depende de contenido que hoy no existe**: cifras validadas, fotos del equipo, testimonios y logos de clientes. Con ese contenido producido y la persiana bien ejecutada, puede competir visualmente con cualquier 3PL de la región.

---

## Orden sugerido de implementación

1. **Contenido primero** (1 semana): cifras reales, lista definitiva de servicios, ficha técnica, 3 testimonios y sesión de fotos con el equipo.
2. **Sistema de diseño** (3–4 días): tipografías, tokens de color, componentes base (botón, tarjeta, ficha técnica, contador) y el patrón de lamas.
3. **Homepage nueva** (1–2 semanas): hero con persiana, servicios, instalaciones, proceso, ubicación, nosotros, FAQ y CTA con el formulario en pasos.
4. **Medición** (en paralelo): analítica y eventos de conversión antes del lanzamiento, para comparar contra la versión actual.
5. **Extras diferenciales** (después): indicador de espacio disponible, mapa isocrónico, ficha descargable, agenda de visitas y recorrido de un pallet.
