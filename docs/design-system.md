# Sistema visual - Importadora Manrique

Referencia para la Home y futuras páginas. Fuente de verdad de tokens: `src/styles.scss`.

## 1. Identidad (línea visual moderna y comercial)

- Paleta: azul marino profundo institucional (`--color-primary*`), magenta como acento estratégico para botones/enlaces/destacados (`--color-accent`), rosa suave decorativo (`--color-accent-soft`), blanco predominante en superficies (`--color-surface`) y gris muy claro para fondos/separaciones (`--color-background`, `--color-surface-muted`).
- Contraste entre superficies claras y bandas/secciones oscuras en azul marino (hero, beneficios, CTA, footer) con acentos magenta/rosa puntuales.
- Fotografías de productos protagonistas con fondos blancos o neutros (sin filtros/overlays que alteren colores originales). El hero usa la fotografía autorizada a sangre completa, sin filtros, opacidad, desenfoque ni capas que la oculten; el texto se compone en el área libre para no cubrir el Butterfly.
- Sensación moderna, limpia, elegante y cercana al sector cosmética/belleza/distribución; tipografía serif para titulares y sans legible para interfaz/texto.

## 2. Tokens principales

| Token                   | Valor     | Uso                                                                         |
| ----------------------- | --------- | --------------------------------------------------------------------------- |
| `--color-primary`       | `#14213d` | Azul marino institucional, texto/títulos, elementos de marca                |
| `--color-primary-dark`  | `#0b1b33` | Fondos oscuros, navbar/footer, contraste                                    |
| `--color-secondary`     | `#2c4f7c` | Azul de apoyo para enlaces/eyebrows y detalles secundarios                  |
| `--color-accent`        | `#d81b60` | Magenta de acento: CTA, enlaces destacados, estados clave (uso estratégico) |
| `--color-accent-soft`   | `#fce8f1` | Rosa suave para fondos/superficies decorativas y acentos sutiles            |
| `--color-petal`         | `#e62f82` | Rosa de los pétalos del Hero, usado como acento de categorías               |
| `--color-petal-soft`    | `#fad9e8` | Variante clara del rosa de los pétalos para superficies de tarjetas         |
| `--color-ink`           | `#15161a` | Carbón oscuro para encabezados secundarios y etiquetas                      |
| `--color-background`    | `#f4f6f8` | Fondo general gris muy claro                                                |
| `--color-surface`       | `#ffffff` | Superficies/tarjetas predominantes (blanco)                                 |
| `--color-surface-muted` | `#f1f3f5` | Separaciones y fondos secundarios                                           |

Reglas: no abusar del magenta; mantener predominio de blanco/grises claros; fondos de producto neutros sin alterar fotografías; sombras neutras frías.

## 3. Páginas y arquitectura

| Ruta         | Responsabilidad                                                      | Estado |
| ------------ | -------------------------------------------------------------------- | ------ |
| `/`          | Inicio: presentación comercial                                       | Activo |
| `/empresa`   | Información institucional (quiénes somos, misión, visión, objetivos) | Activo |
| `/productos` | Catálogo con categorías, filtros, búsqueda y paginación              | Activo |
| `/temporada` | Productos/categorías de temporada                                    | Activo |
| `/contacto`  | Formulario WhatsApp, ubicaciones y mapa                              | Activo |

- Navbar/Footer globales coherentes en todas las páginas. Menús con dropdown en Productos y Temporada.
- Home no duplica contenidos completos de páginas interiores.

## 4. Componentes y notas

- **Navbar**: barra clara y fija con bloque de marca recreado en interfaz (M estilizada magenta + “IMPORTADORA” en marino y “MANRIQUE” en magenta con tipografía editorial), enlaces centrados y WhatsApp a la derecha; accesible en desktop y móvil.
- **Footer**: fondo azul marino, tipografía y acentos claros; navegación y contacto coherentes.
- **Botones**: CTA primario en magenta (`--color-accent`), outline en marino; hover/focus sutiles y accesibles.
- **Tarjetas/catálogo**: superficies blancas, bordes suaves, placeholders neutros para productos/categorías.
- **WhatsApp**: FAB y flujos usan configuración centralizada.

## 5. Accesibilidad y movimiento

- Skip link, `main` con id, focus visible, targets >=44px, contraste cuidado en fondos claros/oscuros.
- `prefers-reduced-motion` y `prefers-reduced-transparency` respetados. Animar solo `transform/opacity`.

## 6. Recursos visuales pendientes

- Imágenes/fotografías definitivas de productos, categorías, hero e institucionales (se conservan espacios y fallbacks para reemplazo).
- Contenido comercial adicional pendiente de confirmación según corresponda.
