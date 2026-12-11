# Inside My Mind — prototipo de introducción

Recursos locales en `public/images/intro/`. La referencia aprobada conserva el retrato elegido por Mario. Los tres fotogramas de prueba proceden de un mismo tríptico; tienen dimensiones iguales (632 × 742) y se han recortado sin rótulos. No son capas 3D ni fotogramas perfectamente registrados.

## Tarea
- Inspeccionar el proyecto Astro existente y preservar el trabajo previo sin borrar cambios del usuario. Actualizar AGENTS.md y DESIGN.md respetando lo útil de sus instrucciones.
- Crear solamente la introducción y su transición a una portada profesional provisional, no el resto del portfolio. Usar las imágenes suministradas, sin regenerar el rostro.
- Mostrar la escultura de tres cuartos sobre fondo carbón integrado, con nombre, botón Entrar y acceso directo al contenido.
- Al pulsar Entrar, sincronizar un acercamiento progresivo hacia la abertura superior con la separación escultórica. Duración objetivo 2,5–3,5 s. La cabeza se abre mientras avanza la cámara, no después. La abertura revela directamente la portada. No usar anatomía, explosiones, luces rojas, túneles ni efectos gamer.
- Probar máscaras y capas recortadas, transformaciones CSS y JS/GSAP si realmente aporta valor. Usar los estados 02 y 03 como referencia para la apertura; evitar un simple fundido entre imágenes. Si hay saltos de facciones o escala, alinear los estados o conservar la cara y el busto de una única imagen con máscaras. No fingir que hay geometría tridimensional real.
- Mantener la referencia de alta resolución como patrón artístico; para la primera prueba se pueden usar los tres fotogramas recortados de forma consistente. No estirar las imágenes.
- Incluir opción de omitir y repetir, navegación por teclado, prefers-reduced-motion, fallback sin JS, adaptación móvil y carga anticipada de recursos de animación.
- Probar en navegador la secuencia completa y la versión móvil. Ejecutar npm.cmd run build, documentar limitaciones visuales y técnicas. No publicar ni contratar servicios.

Criterio de aceptación: el movimiento debe parecer una única toma; la cara y el cuerpo permanecen estables, y la cámara entra por la apertura antes de revelar la portada. Si no es convincente, explicar qué recurso adicional hace falta antes de ampliar el desarrollo.
