# Sistema visual — Importadora Manrique

Documento de referencia para Home y para todas las secciones futuras. La fuente de verdad de los tokens es `src/styles.scss`; este documento explica su uso.

## 1. Identidad

La dirección aprobada es **Premium Elegante**:

- Paleta cálida de marrón, bronce, dorado y beige.
- Composición editorial con imágenes protagonistas.
- Tipografía serif con personalidad para titulares y sans-serif legible para texto.
- Espaciado generoso, jerarquía clara y decoración contenida.
- Sofisticación basada en proporción, detalle y contraste, no en efectos.

La interfaz debe sentirse como un catálogo editorial de belleza: cálida, precisa y comercial, sin caer en un aspecto genérico de plantilla.

## 2. Principios de composición

1. **Jerarquía antes que densidad.** Una sección debe tener una idea principal clara; el resto la acompaña.
2. **La imagen manda, el texto respira.** Los bloques de texto no deben competir con la fotografía.
3. **Asimetría controlada.** Alternar anchos y ritmos; evitar filas de tres tarjetas idénticas.
4. **Contraste suave, no plano.** Usar hairlines, cambios de superficie y sombras cálidas con moderación.
5. **Movimiento con propósito.** Solo para confirmar interacción, indicar estado o suavizar un cambio. Nada decorativo.
6. **Consistencia entre secciones.** Mismos tokens, mismos estados, mismos ritmos de espaciado.

## 3. Color

| Token                   | Valor                    | Uso                                                         |
| ----------------------- | ------------------------ | ----------------------------------------------------------- |
| `--color-primary`       | `#493326`                | Marca, botones principales, texto de máximo énfasis         |
| `--color-primary-dark`  | `#2f2117`                | Titulares y texto sobre fondos claros                       |
| `--color-secondary`     | `#7d5937`                | Bronce accesible para enlaces, eyebrows y acentos textuales |
| `--color-accent`        | `#c6a477`                | Dorado decorativo: líneas, subrayados, detalles             |
| `--color-accent-soft`   | `#e7d7c0`                | Rellenos suaves y detalles de baja intensidad               |
| `--color-background`    | `#f7f2e9`                | Fondo general cálido                                        |
| `--color-surface`       | `#fffdf9`                | Superficie principal de tarjetas y secciones                |
| `--color-surface-muted` | `#efe6d8`                | Marcos, fondos secundarios y estados hover                  |
| `--color-text`          | `#2f251d`                | Texto principal                                             |
| `--color-text-muted`    | `#6b6055`                | Texto secundario; cumple contraste sobre fondos claros      |
| `--color-white`         | `#ffffff`                | Texto sobre superficies oscuras                             |
| `--color-line`          | `rgba(73, 51, 38, 0.12)` | Hairlines y bordes de baja intensidad                       |
| `--color-line-strong`   | `rgba(73, 51, 38, 0.22)` | Bordes interactivos y separadores con más presencia         |

Reglas:

- No introducir azules, violetas ni grises fríos.
- No usar `--color-accent` para texto pequeño: es decorativo y no cumple contraste AA.
- Usar `--color-secondary` cuando el acento deba ser legible.
- Las sombras deben ser cálidas, nunca negro puro.
- Evitar más de un acento visual por sección.

## 4. Tipografía

### Familias

- **Titulares:** `Playfair Display`, serif. Pesos 500 y 600; cursiva 500 para énfasis editorial.
- **Texto e interfaz:** `DM Sans`, sans-serif. Pesos 400, 500, 600 y 700.

Ambas se cargan desde Google Fonts en `src/index.html`. No añadir otra familia sin una razón de marca y sin revisar el impacto en rendimiento.

### Escala

| Token            | Tamaño                           | Uso                                                       |
| ---------------- | -------------------------------- | --------------------------------------------------------- |
| `--text-label`   | `0.6875rem` / 11 px              | Eyebrows, índices, metadatos; siempre con tracking amplio |
| `--text-small`   | `0.8125rem` / 13 px              | Descripciones de tarjetas, enlaces y botones              |
| `--text-body`    | `1rem` / 16 px                   | Texto base                                                |
| `--text-lead`    | `1.0625rem` / 17 px              | Párrafo introductorio del hero                            |
| `--text-h3`      | `clamp(1.25rem, 1.8vw, 1.5rem)`  | Títulos de tarjeta                                        |
| `--text-h2`      | `clamp(2.125rem, 4.2vw, 3.5rem)` | Títulos de sección                                        |
| `--text-display` | `clamp(2.75rem, 5.6vw, 5rem)`    | Titular principal del hero                                |

Line-height:

- `--leading-tight: 1.04` para display.
- `--leading-snug: 1.2` para titulares.
- `--leading-body: 1.75` para párrafos.

Tracking:

- `--tracking-tight: -0.025em` en titulares grandes.
- `--tracking-label: 0.2em` en labels y eyebrows.
- `--tracking-wide: 0.28em` en la firma de marca y microtextos.

Reglas:

- No usar menos de 11 px en texto informativo.
- No aplicar mayúsculas a párrafos completos.
- Limitar párrafos a 40–65 caracteres por línea.
- Usar `text-wrap: balance` en titulares y `text-wrap: pretty` en párrafos.
- En titulares, combinar tamaño, peso y leading; no depender solo del tamaño.

## 5. Espaciado, contenedor y retícula

| Token                | Valor                       | Uso                                    |
| -------------------- | --------------------------- | -------------------------------------- |
| `--container-width`  | `1280px`                    | Ancho máximo de contenido              |
| `--container-gutter` | `clamp(1.25rem, 4vw, 3rem)` | Margen lateral fluido                  |
| `--header-height`    | `88px`                      | Altura reservada para la navbar sticky |
| `--section-space`    | `clamp(4.5rem, 9vw, 8rem)`  | Padding vertical estándar de sección   |

La clase `.container` aplica el ancho máximo y los márgenes laterales. No crear contenedores paralelos con anchos distintos.

Escala de referencia para espacios internos: `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`, `6rem`.

Reglas:

- Secciones nuevas: usar `--section-space` salvo que la composición requiera una excepción documentada.
- Preferir `gap` y `padding` sobre márgenes aislados.
- No usar `height: 100vh`; usar `min-height` con `dvh` cuando sea necesario.
- En desktop, evitar filas de tres tarjetas iguales; alternar 7/5, 2 columnas o una pieza destacada.

## 6. Bordes, radios y sombras

| Token           | Valor                                | Uso                                     |
| --------------- | ------------------------------------ | --------------------------------------- |
| `--radius-xs`   | `2px`                                | Detalles finos                          |
| `--radius-sm`   | `6px`                                | Marcos de imágenes y tarjetas           |
| `--radius-md`   | `14px`                               | Paneles móviles y superficies flotantes |
| `--radius-pill` | `999px`                              | Botones, badges e índices               |
| `--shadow-sm`   | `0 2px 10px rgba(47, 33, 23, 0.05)`  | Elevación mínima                        |
| `--shadow-md`   | `0 18px 48px rgba(47, 33, 23, 0.1)`  | Tarjetas en hover y menú móvil          |
| `--shadow-lg`   | `0 30px 80px rgba(47, 33, 23, 0.14)` | Superficies excepcionales; usar poco    |

Reglas:

- Combinar radios pequeños en marcos con radios pill en controles; no uniformizar todo.
- Preferir hairlines cálidos a bordes grises.
- Las sombras deben sugerir una única fuente de luz, desde arriba.
- No usar sombras negras intensas.

## 7. Botones y enlaces

Clases globales:

- `.btn`: base pill, altura mínima 52 px, icono circular opcional.
- `.btn--primary`: fondo marrón, texto blanco; hover a bronce.
- `.btn--outline`: borde cálido, fondo transparente; hover a marrón sólido.
- `.btn--compact`: variante para navbar; altura mínima 44 px.
- `.btn__icon`: círculo interno para flechas; no dejar flechas sueltas.

Estados obligatorios:

- Hover solo dentro de `@media (hover: hover) and (pointer: fine)`.
- `:active` con `scale(0.98)` para confirmar la pulsación.
- `:focus-visible` con outline de 2 px en `--color-secondary` y offset de 4 px.
- Transiciones de 140–220 ms con `--ease-out`.

Enlaces editoriales:

- Usar subrayado fino en `--color-accent` o `--color-secondary`.
- El subrayado puede revelarse con `transform: scaleX()`; no animar `width`.
- No usar flechas `↗` en enlaces internos; reservarlas para acciones o navegación externa.

## 8. Movimiento

| Token             | Valor                             | Uso                                   |
| ----------------- | --------------------------------- | ------------------------------------- |
| `--ease-out`      | `cubic-bezier(0.23, 1, 0.32, 1)`  | Entradas, hover y feedback            |
| `--ease-in-out`   | `cubic-bezier(0.77, 0, 0.175, 1)` | Movimiento en pantalla                |
| `--ease-soft`     | `cubic-bezier(0.32, 0.72, 0, 1)`  | Zoom de imagen y transiciones amplias |
| `--duration-fast` | `140ms`                           | Press feedback                        |
| `--duration-base` | `220ms`                           | Hover, menús y cambios de estado      |
| `--duration-slow` | `520ms`                           | Zoom de imágenes                      |

Reglas:

- Animar solo `transform` y `opacity`; nunca `top`, `left`, `width` o `height`.
- No usar `transition: all`.
- Mantener las animaciones de interfaz por debajo de 300 ms.
- No animar acciones de teclado.
- Respetar `prefers-reduced-motion`: el sistema global reduce transiciones y desactiva scroll suave. Cualquier animación nueva debe seguir funcionando sin movimiento.
- Respetar `prefers-reduced-transparency`: la navbar pasa a fondo sólido sin blur.
- No añadir GSAP ni librerías de animación sin justificación y autorización.

## 9. Breakpoints

| Breakpoint | Uso                                                 |
| ---------- | --------------------------------------------------- |
| `1024px`   | Pasar de composiciones asimétricas a 2 columnas     |
| `768px`    | Navbar móvil, hero a una columna, menús apilados    |
| `640px`    | Una sola columna en tarjetas y composiciones densas |

Reglas:

- Usar `max-width` de forma consistente.
- No crear breakpoints nuevos para ajustes menores; resolver con `clamp()`.
- En móvil, restablecer `grid-column` y alturas explícitas.
- Los targets táctiles deben medir al menos 44 × 44 px.

## 10. Componentes actuales

### Navbar

- Barra flotante pill dentro de un header sticky de 88 px.
- Fondo translúcido con blur; borde hairline y sombra suave.
- Marca en dos niveles: “IMPORTADORA” + línea dorada + “MANRIQUE”.
- Enlaces con subrayado que crece desde la izquierda.
- Contacto como botón outline compacto con icono circular.
- En móvil (≤768 px), menú desplegable con transición de opacidad y escala, botón hamburguesa que muta a X y cierre con `Escape`.
- El menú cerrado usa `visibility: hidden` para no dejar enlaces enfocables.

### Hero

- Composición editorial 0.95 / 1.05 con titular serif y visual enmarcado.
- Fondo cálido; el visual usa doble marco: superficie exterior + imagen interior.
- Imagen pendiente: el fallback es un fondo cálido con monograma y overlay; no se usan fotos ficticias.
- CTA principal con icono circular; enlace secundario con subrayado progresivo.
- En móvil, una columna y CTA a ancho completo en pantallas ≤480 px.

### Categorías

- Retícula editorial de 12 columnas: primera tarjeta 7 columnas, segunda 5, y cuatro tarjetas de 3 columnas.
- En ≤1024 px pasa a 2 columnas; en ≤640 px a 1 columna.
- Tarjetas con marco exterior, imagen interior, monograma de fallback e índice.
- Acción fijada al pie de la tarjeta para alinear los CTAs.
- Hover: elevación de 3 px, borde más definido, zoom de imagen y desplazamiento de flecha.
- Imágenes con `loading="lazy"`, `decoding="async"` y fallback por `error`.

### Empresa

- Insertada entre el Hero y las categorías, con `id="empresa"` como destino del enlace del Navbar.
- Cabecera editorial asimétrica: titular a la izquierda e introducción con nota de contenido pendiente a la derecha.
- Bloque principal 6.4 / 5.6: pieza visual con doble marco a la izquierda y presentación “Quiénes somos” a la derecha.
- La pieza visual conserva un fallback cálido con monograma, etiqueta vertical y caption; la imagen definitiva está pendiente.
- Misión, visión y objetivos se presentan como una lista editorial con índices y hairlines, no como tarjetas.
- El contenido institucional es neutral y provisional; no incluye historia, cifras, certificaciones ni afirmaciones comerciales.
- En ≤1024 px la cabecera se apila; en ≤768 px el bloque principal pasa a una columna y la lista de principios ocupa todo el ancho.

### Temporada

- Insertada después de Categorías, con `id="temporada"` como destino del enlace del Navbar.
- Una pieza protagonista de ancho completo con Carnaval como categoría destacada, imagen de fondo y copy editorial sobre un degradado marrón.
- Juguetes y Varios aparecen como apoyos secundarios en una banda horizontal con miniaturas, índices y hairlines; no repiten la retícula de tarjetas ni la lista vertical de Empresa.
- No hay enlaces por categoría porque todavía no existen rutas propias; solo se ofrece “Ver categorías” hacia `#productos`.
- Las tres imágenes están pendientes. El fallback usa fondos cálidos y monogramas, y las imágenes se ocultan con `is-hidden` si fallan.
- El contenido es informativo: no incluye campañas, fechas, precios, promociones ni disponibilidad.
- En ≤1024 px la cabecera se apila; en ≤768 px los apoyos pasan a una columna; en ≤640 px se reduce la altura de la pieza principal y se simplifica la cabecera de apoyos.

## 11. Accesibilidad

- Mantener el skip link “Saltar al contenido” y el `id="contenido-principal"` en `main`.
- Todo control interactivo debe tener `:focus-visible`.
- Las imágenes informativas deben tener `alt` descriptivo; las decorativas, `aria-hidden`.
- No usar texto menor de 11 px para información esencial.
- Verificar contraste AA: `--color-text-muted` y `--color-secondary` están elegidos para fondos claros.
- Respetar `prefers-reduced-motion`, `prefers-reduced-transparency` y `prefers-contrast`.
- No transmitir estado solo por color; acompañar con texto, subrayado o cambio de forma.
- Mantener targets táctiles de 44 × 44 px como mínimo.

## 12. Convenciones para nuevas secciones

### Empresa

- Usar una composición editorial asimétrica: texto a un lado, imagen o bloque visual al otro.
- Mantener el titular en `--text-h2` y el cuerpo en `--text-body` o `--text-lead`.
- Si se usa una cita o manifiesto, tratarla como pieza serif destacada, no como tarjeta genérica.
- No inventar historia, cifras ni certificaciones; usar contenido aprobado por el cliente.

### Temporada

- Puede usar una banda de contraste suave con `--color-surface-muted` o `--color-primary` si la temporada lo justifica.
- Evitar romper la página con un bloque oscuro aislado; si se usa marrón profundo, repetir el recurso en el footer o en un CTA.
- Las piezas de temporada deben tener una jerarquía distinta a las categorías: una pieza protagonista y apoyos secundarios.
- No crear promociones, precios ni marcas ficticias.

### Contacto

- Formulario con labels visibles, estados de error inline y foco claro.
- Usar superficies `--color-surface` y bordes `--color-line`; no cajas genéricas con sombra fuerte.
- Botón principal `.btn--primary`; acciones secundarias como enlaces de texto.
- Incluir información de contacto solo si está aprobada; no inventar teléfonos, direcciones ni horarios.

### Footer

- Fondo `--color-primary-dark` o `--color-primary` con texto blanco y hairlines cálidos.
- Menos columnas de las habituales: marca, navegación principal, contacto y legales.
- Repetir el motivo de línea dorada y la tipografía serif en la firma.
- Incluir enlaces legales solo cuando existan las páginas correspondientes.

## 13. Evitar

- Inter, Roboto, Arial, Helvetica u otra sans genérica.
- Gradientes violeta/azul, glassmorphism decorativo o sombras negras.
- Filas de tres tarjetas idénticas sin jerarquía.
- Animaciones constantes, parallax innecesario o `transition: all`.
- Iconos de trazo grueso o mezclas de familias de iconos.
- Texto de relleno, cifras inventadas, testimonios ficticios o imágenes de stock no aprobadas.
- Nuevas dependencias visuales sin revisar peso, licencia y mantenimiento.
