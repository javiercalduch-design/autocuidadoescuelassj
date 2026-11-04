# Espacio de Autocuidado · Escuelas SJ

Web estática, sin servidor, sin cookies y sin recogida de datos, para la red de códigos QR de autocuidado del centro.
Para alumnado de ESO, Bachillerato y FP. Disponible en 8 idiomas: castellano, valencià, English, français, Deutsch, русский, українська y العربية.

## 1. Publicar en GitHub Pages (unos 5 minutos)

1. Crea un repositorio nuevo en GitHub (por ejemplo `autocuidado`). Puede ser público: no contiene datos personales.
2. Sube **todo el contenido de esta carpeta** (manteniendo las subcarpetas `assets/` e `i18n/`). Lo más fácil es usar *Add file → Upload files* y arrastrar los archivos.
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y pulsa **Save**.
4. En 1 o 2 minutos la web estará en `https://TU-USUARIO.github.io/autocuidado/`.

> El archivo `.nojekyll` ya está incluido para que GitHub sirva los archivos tal cual.

## 2. Rellenar los datos del centro

Edita **solo** `config.js` (desde GitHub: abre el archivo → icono del lápiz → *Commit changes*).
Ahí van el contacto del Departamento de Orientación, de la Coordinación de Bienestar y Protección, de Pastoral y el enlace al buzón del centro.
Mientras un campo esté vacío, la web mostrará un recuadro amarillo **[Pendiente]**.

## 3. Enlaces para los códigos QR

Sustituye `BASE` por tu dirección, por ejemplo `https://TU-USUARIO.github.io/autocuidado/`.
Añadir `?qr=1` muestra al alumnado un mensaje de bienvenida («Has llegado aquí escaneando un QR…»).

| Dónde poner el QR (sugerencia) | Enlace |
|---|---|
| Entrada, pasillos, tablones | `BASE?qr=1#inicio` |
| Aseos, vestuarios (ayuda inmediata) | `BASE?qr=1#sos` |
| Orientación, sala de tutoría | `BASE?qr=1#ayuda` |
| Aulas, tutorías | `BASE?qr=1#emocional` |
| Antes de un examen | `BASE?qr=1#emocional/respira` |
| Biblioteca, sala de estudio | `BASE?qr=1#mente` |
| Gimnasio, patio, comedor | `BASE?qr=1#cuerpo` |
| Sala de informática | `BASE?qr=1#social/redes` |
| Espacios comunes | `BASE?qr=1#social` |
| Enfermería, sala de convivencia | `BASE?qr=1#amor` |
| Capilla, Pastoral | `BASE?qr=1#sentido` |

**Forzar un idioma:** añade `&lang=xx` (es, va, en, fr, de, ru, uk, ar). Ejemplo para un cartel en ucraniano: `BASE?qr=1&lang=uk#ayuda`.
Si no se indica, la web usa el idioma del móvil (y si no lo tiene, castellano). El alumnado puede cambiarlo arriba en cualquier momento.

Bloques a los que se puede enlazar directamente (`#seccion/bloque`):
`emocional/rueda`, `emocional/respira`, `emocional/intensa`, `mente/pensamiento`, `mente/estudio`, `mente/fatiga`, `mente/pausa`, `cuerpo/sueno`, `cuerpo/movimiento`, `cuerpo/comer`, `social/limites`, `social/redes`, `social/relaciones`, `social/ocio`, `amor/autoestima`, `amor/neff`, `amor/pausa-compasion`, `amor/amigo`, `sentido/gratitud`, `sentido/brujula`, `sentido/servicio`, `ayuda/colegio`.

## 4. Privacidad (para explicar a familias y claustro)

- No hay cookies, cuentas, analítica ni formularios que envíen datos.
- La página tiene una política de seguridad (CSP) que **impide técnicamente** que se conecte a cualquier servidor: no puede enviar nada aunque se quisiera.
- Lo que el alumnado escribe en los ejercicios (diario, pensamientos, valores) se guarda solo en su propio dispositivo (`localStorage`) y solo si pulsa «Guardar». Hay un botón para borrarlo todo.
- Botón **«Salir rápido»** (o pulsar Esc dos veces): abandona la página al instante.
- GitHub Pages, como cualquier servidor web, puede registrar técnicamente las visitas (IP), pero el centro no recibe ningún dato.

## 5. Mantenimiento

- **Revisar teléfonos y enlaces al menos una vez por trimestre.** Los datos de contacto están en `assets/app.js` (objeto `LINES`, al principio) y en cada archivo de idioma (`i18n/xx.js`). Actualiza la fecha `lastReview` en `config.js`.
- Para cambiar un texto: edítalo en `i18n/es.js` **y** en los demás idiomas (misma clave). Si a un idioma le falta una clave, se mostrará en castellano.
- Los talleres «Apúnta-t» del Ayuntamiento cambian cada trimestre: el enlace lleva a la página general.

## 6. Verificación de recursos (noviembre 2026)

| Recurso | Dato | Estado |
|---|---|---|
| 112 | 24 h; también en inglés, francés y alemán | Verificado (112 CV) |
| 024 | 24 h; chat (Cruz Roja) y videollamada en lengua de signos | Verificado (Ministerio de Sanidad) |
| ANAR | 900 20 20 10 y 116 111, 24 h, menores de 18 | Verificado |
| Acoso escolar | 900 018 018, 24 h (gestionado por ANAR) | Verificado en web de ANAR |
| Teléfono de la Esperanza | 717 003 717, 24 h; chat 18:00–00:00 en su web | Verificado (prensa 2026). *conectaconlaesperanza.org* ya no se usa |
| 017 INCIBE | 8:00–23:00; WhatsApp 900 116 117; Telegram @INCIBE017 | Verificado |
| 016 | 24 h; WhatsApp 600 000 016; 53 idiomas | Verificado |
| ORIENTA (LGTBI, GVA) | 900 10 10 15 | Verificado (folleto 2025) |
| AVALCAB (TCA) | 963 462 120 | Verificado (guía ACAB 2026) |
| PMD València (adicciones) | 962 082 029 | Verificado (valencia.es) |

Correcciones respecto a la guía original: el chat de ANAR se enlaza desde su web; no existe CMJ en Algirós; la vida media de la cafeína es de unas 4 h (2–8 h, EFSA); no se publican teléfonos de PREVI/UAI porque no se pudieron confirmar en fuentes oficiales.

## 7. Traducciones

Las traducciones se han hecho con IA y se han revisado estructuralmente, pero **conviene que una persona nativa (o con dominio alto) revise cada idioma antes de imprimir los QR**, especialmente en los textos de la sección «Pedir ayuda». Ver `REVISION_TRADUCCIONES.md`.
