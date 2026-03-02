## Por qué está hecho así (sin backend)

Esta web es **solo frontend**: no hay servidor propio ni backend. Es una decisión de diseño.

- **Objetivo del sitio:** pagina corporativa con formularios de contacto y postulación. No se necesitan bases de datos propias ni lógica de servidor complicada.
- **Formularios y CVs:** se usan servicios externos pensados para esto — **EmailJS** (envio de correos) y **Cloudinary** (subida de archivos). Ambos están disenados para ser usados desde el navegador; sus “claves públicas” están pensadas para ir en el frontend, permiten solo enviar mensajes o subir archivos a cuentas ya configuradas en esas plataformas.
- **Ventajas de este enfoque:** despliegue sencillo (cualquier hosting estático), menos coste y mantenimiento, y la seguridad de los envíos y de los archivos la gestionan EmailJS y Cloudinary (incluido escaneo de malware en los CVs).

Si en el futuro se necesitara ocultar por completo cualquier credencial o añadir lógica solo en servidor, entonces tendría sentido sumar un backend; con los requisitos actuales, no era necesario.

---

**Comandos de instalación**

- Instalación: `npm install`
- Desarrollo: `npm run dev`
- Build de producción: `npm run build`

**Stack**

- Vite
- TypeScript
- React
- Tailwind CSS

**Formularios (contacto y carreras)**

Los formularios usan EmailJS (clave pública) y Cloudinary desde el cliente. Hay que configurar las variables de entorno (adjuntas en el mail). No se implementó backend porque no era necesario: EmailJS y Cloudinary cubren envío de mails y subida de CVs. Ambos servicios están configurados; solo hay que definir los valores en el `.env`.

Escaneo de Malware: La subida de CVs a Cloudinary está integrada con el motor de Perception Point.


**Postulación genérica (“Trabajá con nosotros”)**

La sección “¿Querés trabajar con nosotros?” permite que cualquier persona envíe su CV y un mensaje con sus capacidades o área de interés. No hay listado de puestos que mantener: el formulario es único y recibe postulaciones espontáneas. Los datos se envían por EmailJS y el CV se sube a Cloudinary (PDF, validación y Perception Point).


# Seguridad de Formularios


- **Formularios de contacto y carreras** envían **desde el cliente** a EmailJS y Cloudinary usando las variables `VITE_*` (Public Key de EmailJS, no Private Key).
- **Deploy:** solo frontend estático. Configurar las variables de entorno con prefijo `VITE_` en el entorno de despliegue que uses. No se requiere backend.

## Protecciones implementadas

### 1. EmailJS (Public Key)
- `emailjs.init(VITE_EMAILJS_PUBLIC_KEY)` y `emailjs.send(serviceId, templateId, templateParams)`.
- Service ID y Template ID desde `.env` (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_CONTACT, VITE_EMAILJS_TEMPLATE_CAREERS).

### 2. Sanitización XSS
- `sanitizeTemplateParams` sobre todos los parámetros antes de enviar a EmailJS (evita inyección en plantillas de correo).

### 3. Honeypot y tiempo mínimo
- Campo oculto `website_url`; tiempo mínimo 3 s en formulario; cooldown 60 s entre envíos.

### 4. Cloudinary (Carreras)
- Subida del CV **antes** del envío del mail; la URL devuelta por Cloudinary se envía como `cv_url` en el template de EmailJS.
- Validación: tipo MIME, extensión `.pdf`, magic bytes `%PDF` en `uploadFile`.
- **Perception Point** activo en la llamada a la API (`malware_detection: perception_point`); no bloquea el hilo principal (la respuesta se procesa en el then/catch).