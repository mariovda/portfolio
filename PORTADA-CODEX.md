# Inside My Mind — Obsidian v3

## Instrucción para Codex
Integra los recursos y el prototipo en el proyecto Astro existente, no reemplaces el repositorio. Antes de modificar, revisa AGENTS.md, DESIGN.md y los componentes existentes; conserva la introducción de vídeo aprobada y sus controles. Copia public/images/spaces/ a la ruta equivalente del proyecto. El HTML es referencia de composición y navegación, no una página definitiva para copiar ciegamente.

Regla principal: **coherencia visual y espacial por encima de espectacularidad**. Las cinco miniaturas e interiores son las versiones aprobadas; no regenerar, alterar su contenido, mezclar habitaciones ni sustituir imágenes. No aplicar filtros que cambien las atmósferas. La imagen de Sobre mí es 4:3: no estirarla ni recortarla de forma agresiva. Las otras cuatro son panorámicas.

- Mantener la portada de pensamiento conectado: foto única, cinco miniaturas independientes con conexiones discretas, sin estética de videojuego. Paleta #101012, #E8E6E1, #AA253D, #737379. Usar un carmín más claro para texto accesible.
- Orden fijo: Sobre mí, Formación, Proyectos, Laboratorio, CV y contacto. Tanto navegación directa como recorrido vertical.
- Cada sección usa su interior correspondiente y una composición distinta: hogar editorial, biblioteca con índice académico, despacho con índice de proyectos, laboratorio con líneas de interés, mirador con cierre profesional. El contenido debe ser HTML legible y accesible, no texto incrustado en los renders.
- El prototipo incluye contenido provisional; no inventar títulos, fechas, resultados, enlaces, proyectos ni certificaciones. AZ-104 en preparación. No publicar datos de contacto ni CV sin que Mario confirme la versión. No presentar líneas de interés como experimentos ya implementados.
- Optimizar carga con WebP, dimensiones intrínsecas, lazy loading de interiores, respetar prefers-reduced-motion. No cargar todas las imágenes de alta resolución antes de la intro.
- Comprobar navegación con teclado, enlaces, ausencia de desbordamiento, escritorio y móvil. Verificar transición desde el vídeo existente sin saltos; usar rutas compatibles con BASE_URL. No publicar.
- Actualizar AGENTS.md y DESIGN.md con la regla de coherencia y el mapa de recursos. Ejecutar npm.cmd run build, revisar el navegador y detallar cambios y pendientes.

## Alcance
Primera implementación de las cinco secciones y sus recursos. Las interacciones específicas y el contenido profesional definitivo se revisarán después. No sustituir el vídeo por una animación CSS.
