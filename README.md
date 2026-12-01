# SIMTAB, Sistema de transporte interprovincial

Universidad Mayor de San Andrés · Facultad de Ciencias Puras y Naturales · Carrera de Informática · Análisis y Diseño de Sistemas I (INF-241 "A") · Docente: M.Sc. Miguel Cotaña Mier.

Integrantes: Condori Salas Jhonatan Ramiro, Churqui Quispe Gonzalo, Clavijo Apaza Edison Joel, Fernandez Cazas Marcos Daniel y Chura Mayta David Vladimir.

Proyecto de **Análisis y Diseño de Sistemas**: análisis y diseño de un sistema de información para la gestión de rutas, vehículos, choferes y venta de boletos, con el paradigma Estructurado y el Orientado a Objetos (UML).

Sitio publicado: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/` (completar cuando se active GitHub Pages).

## ¿Quién edita qué?

Cada página es un archivo distinto, así que cada integrante puede trabajar en el suyo sin pisar a los demás. Completen la columna **Responsable**.

| Archivo | Contenido | Responsable |
|---|---|---|
| `index.html` | Inicio y tabla de avance | |
| `marco-teorico.html` | Parte I: introducción, planteamiento, objetivos, método, cronograma | |
| `analisis-estructurado.html` | Modelo ambiental, DFD nivel 0 y explosión de los 4 procesos | |
| `diccionario-datos.html` | Diccionario de datos | |
| `especificaciones-procesos.html` | Especificaciones de procesos (español estructurado) | |
| `modelo-datos.html` | Modelo entidad-relación de D1 y D2 | |
| `diseno-estructurado.html` | Diagrama de estructura, interfaces y base de datos | |
| `analisis-objetos.html` | Parte III: casos de uso y diagramas UML | |
| `boleteria.html` | Presentación del programa de boletería (enlace y capturas) | |
| `programa.html` | Programa de boletería funcional (guarda los datos en el navegador) | |
| `videos.html` | Reproductor del video del proyecto (la URL va en `VIDEO_URL`) | |
| `js/sitio.js` | Menús y descripciones al pasar el mouse (`data-tip`) | Acordar antes de tocar |
| `js/video.js` | Reproductor del video | Acordar antes de tocar |
| `contacto.html` | Datos del equipo (cada integrante completa su fila) | |
| `css/estilos.css` | Estilos de todo el sitio | Acordar antes de tocar |
| `img/` | Diagramas e imágenes | Quien cambie un diagrama |

## Cómo editar una página desde GitHub

1. Entra al repositorio y abre tu archivo (por ejemplo `marco-teorico.html`).
2. Haz clic en el **lápiz** (Edit this file).
3. Cambia solo el texto que está dentro de `<section> ... </section>`. No borres las etiquetas (`<p>`, `<h2>`, `<li>`...); el texto va entre ellas.
4. Abajo, escribe un mensaje corto que diga qué cambiaste (por ejemplo, "Agrego objetivos específicos") y pulsa **Commit changes**.
5. Espera uno o dos minutos y recarga el sitio con Ctrl + F5.

Atajo: dentro del repositorio, presiona la tecla **`.`** (punto) y se abre un editor completo en el navegador.

Si GitHub avisa que el archivo cambió mientras lo editabas, copia tu texto, recarga la página, y vuelve a pegarlo.

## Reglas del grupo

- Cada uno edita solo sus archivos. Si necesitas cambiar el de otro, avísale.
- Abre el archivo justo antes de editarlo para trabajar sobre la última versión.
- Para cambios grandes, elige **Create a new branch and start a pull request** al guardar y pide que un compañero lo revise.
- Las imágenes van en la carpeta `img/`, con nombres en minúsculas y sin espacios. Para reemplazar un diagrama, sube el nuevo con **el mismo nombre**.
- La cabecera con las pestañas está repetida en todas las páginas. Si se agrega o cambia una pestaña, hay que cambiarla en todas. El comportamiento de los menús está en `js/sitio.js`.

## Fragmentos para copiar

Figura con leyenda:

```html
<figure><div class="fig"><img src="img/nombre.png" alt="Descripción de la imagen"></div><figcaption>Figura 1. Título. Fuente: elaboración propia.</figcaption><p class="btn-img"><a class="btn sec sm" href="img/nombre.png" target="_blank" rel="noopener">Ver diagrama</a></p></figure>
```

Tabla:

```html
<div class="scroll"><table>
<tr><th>Columna 1</th><th>Columna 2</th></tr>
<tr><td>Dato</td><td>Dato</td></tr>
</table></div>
```

## Video

La página **Videos** muestra un solo reproductor. Abre `videos.html` y pega la URL (YouTube, Vimeo, Google Drive o un .mp4) entre las comillas de `var VIDEO_URL = "";`.

## Descripciones al pasar el mouse

Cualquier botón o enlace puede tener una descripción: agrégale `data-tip="Texto de la descripción"`.

## Agregar a los compañeros

En el repositorio: **Settings → Collaborators → Add people**, y escribe el usuario de GitHub de cada uno. Ellos aceptan la invitación desde su correo.

## Publicar con GitHub Pages

**Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`, y **Save**. El repositorio debe ser público.
