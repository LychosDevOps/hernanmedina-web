# hernanmedina-web

Página de consultoría tecnológica independiente de Hernán Felipe Medina Sánchez en [www.hernanmedina.com](https://www.hernanmedina.com/).

El sitio presenta diagnóstico de redes, modernización, automatización, acompañamiento y [soporte especializado N3 para equipos IT, mesas de ayuda y NOC](index.html#soporte-n3). La primera conversación se coordina por [correo](mailto:contacto@hernanmedina.com) o [LinkedIn](https://www.linkedin.com/in/ing-hernan-medina). Las certificaciones enlazan a [Credly](https://www.credly.com/users/hernan-felipe-medina-sanchez).

## Estructura

- `index.html` contiene el contenido, la navegación por anclas, los desplegables nativos y los metadatos.
- `css/styles.css` define el diseño desde móvil hasta escritorio.
- `js/main.js` controla el menú móvil y marca la sección activa.
- `assets/images/` contiene la ilustración de red en dos tamaños WebP, un JPEG de respaldo y la vista previa social de 1200 × 630 píxeles.
- `assets/icons/LICENSE.txt` incluye las licencias de los iconos Lucide integrados en el HTML.

El sitio usa HTML, CSS y JavaScript sin compilación ni dependencias de ejecución. Los archivos de referencia locales `CONTENT.md`, `PROJECT_RULES.md` y `PROFILE_CONTEXT.md` están excluidos de Git. El navegador lee el contenido de `index.html`.

## Prueba local

Abre `index.html` directamente o, desde la raíz del proyecto, ejecuta lo siguiente.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000/ y detén el servidor con Ctrl+C al terminar.

1. Revisa la portada y el menú a 360, 390 y 412 píxeles, en tablet y en escritorio.
2. Comprueba que el botón principal lleve a Contacto y el secundario a Servicios.
3. Recorre la página con Tab. Usa Enter para los enlaces, Escape para cerrar el menú y espacio para desplegar los detalles.
4. Comprueba el destinatario y el asunto del correo sin enviarlo. Revisa los enlaces a LinkedIn y Credly.
5. Desde Servicios, abre el enlace a soporte N3, despliega ambas áreas y comprueba que «Conversemos sobre tu operación» lleve a Contacto.

## Contenido futuro

Para incorporar una fotografía profesional, añade una imagen autorizada con dimensiones y texto alternativo en el punto indicado dentro de `.profile`. Cada `details` de `.experiments` admite una figura, un video con subtítulos, una demostración, un caso de estudio o un enlace a una publicación técnica. Revisa la confidencialidad del material antes de incluirlo.

## Publicación

Conservar la integración existente de Cloudflare Pages con el repositorio, sin preset de framework, con el comando de compilación vacío y la raíz `/` como directorio publicado. Tras aprobar y publicar los cambios, verificar que la URL canónica y la imagen de Open Graph sean accesibles y revisar la vista previa en LinkedIn.
