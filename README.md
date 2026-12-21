# 04Vods · web de VOD reviews de Fortnite

Web estática (React + Vite + TypeScript + Tailwind) para publicar vídeos, VOD reviews y guías.
Se aloja gratis, no necesita servidor ni base de datos y se actualiza editando archivos de texto.

**Contenido**
- [1. Qué hay dentro](#1-qué-hay-dentro)
- [2. Cambiar el nombre, textos y redes](#2-cambiar-el-nombre-textos-y-redes)
- [3. Añadir contenido](#3-añadir-contenido)
- [4. Probarla en tu ordenador (opcional)](#4-probarla-en-tu-ordenador-opcional)
- [5. Publicarla gratis (paso a paso)](#5-publicarla-gratis-paso-a-paso)
- [6. Actualizarla después](#6-actualizarla-después)
- [7. Formulario de contacto](#7-formulario-de-contacto)
- [8. Dominio propio en el futuro](#8-dominio-propio-en-el-futuro)
- [9. Límites y cosas que debes saber](#9-límites-y-cosas-que-debes-saber)

---

## 1. Qué hay dentro

```
public/content/        <- AQUÍ está tu contenido (3 archivos)
   videos.json
   vod-reviews.json
   guias.json
src/config/site.ts     <- AQUÍ cambias nombre, textos, redes, estadísticas, "Sobre mí"
src/pages/             <- Las páginas (no hace falta tocarlas)
src/components/        <- Piezas reutilizables (tarjetas, menú, filtros...)
public/favicon.svg     <- Icono de la pestaña
public/og.png          <- Imagen que sale al compartir la web (1200x630)
```

Páginas: Inicio, Vídeos, VOD Reviews (y detalle de cada una), Guías (y detalle), Sobre mí, Contacto,
404 personalizada y `/admin` (generador de entradas, ver apartado 3).

---

## 2. Cambiar el nombre, textos y redes

Abre **`src/config/site.ts`**. Es el único archivo de configuración. Ahí cambias:

- `name`: el nombre de la marca (ahora «04Vods»; sale en el menú, el pie y los títulos).
- `goals` y `trackerUrl`: tus **objetivos 2027** (1000 PR y días de torneo) y el enlace a tu perfil de Fortnite Tracker.
  Cuando avances, cambia el número `current` de cada objetivo y sube el cambio: la barra de progreso se actualiza sola.
  El objetivo de días de torneo (`target: 40`) es **provisional**: cámbialo por el tuyo.
- `showSamples`: `false` oculta el contenido de ejemplo; ponlo en `true` para ver cómo queda la web con contenido.
- `hero`: el título y subtítulo de la portada y los botones.
- Las estadísticas de la portada (vídeos y VOD reviews) se calculan solas contando lo que publicas. No hay que tocar números.
- `about`: todo el texto de «Sobre mí».
- `testimonials`: opiniones (con `[]` no se muestra la sección).
- `socials`: tus enlaces (ahora X y dos Discord). Si dejas uno como `""`, desaparece. Puedes añadir YouTube, Twitch o TikTok cuando los tengas.
- `contact`: tu email y la clave del formulario (ver apartado 7).
- `logoImage` y `avatarImage`: ruta o URL de tu logo y tu foto. Si no pones nada, se usa un logo de texto.

Si algún día cambias el nombre, hay otros sitios donde también aparece:
- `index.html`: el título y la descripción que ven los buscadores y Discord (busca «04Vods»).
- `public/og.png`: la imagen que sale al compartir el enlace (tiene el nombre dibujado). `public/favicon.svg` es el icono.

**Imágenes propias:** copia el archivo a `public/img/` (crea la carpeta) y usa la ruta `/img/nombre.jpg`.

---

## 3. Añadir contenido

Todo el contenido son tres archivos de texto en `public/content/`. Cada elemento es un bloque entre
llaves `{ ... }`, separado del siguiente por una coma. **Lo nuevo se pega al principio de la lista**
(justo después del primer `[`).

### La forma fácil: el generador

Abre `tu-web/admin` (o `http://localhost:5173/admin` en local), elige el tipo, rellena el formulario y
pulsa **Copiar**. Pega el resultado en el archivo que te indica y guarda. Esa página solo prepara texto:
no guarda nada ni modifica la web, y por eso no necesita contraseña.

### Añadir un vídeo (`videos.json`)

```json
{
  "slug": "mi-nuevo-video",
  "title": "Título del vídeo",
  "description": "Una o dos frases.",
  "date": "2026-12-20",
  "category": "Guía",
  "duration": "12:30",
  "platform": "YouTube",
  "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  "tags": ["rotaciones", "guía"]
}
```

- `platform` puede ser `YouTube`, `Twitch`, `TikTok` u `Otra`.
- En YouTube la miniatura se saca sola. En las demás, añade `"thumbnail": "/img/mi-miniatura.jpg"`;
  si no pones nada se dibuja una portada generada.
- `"featured": true` lo muestra en «Contenido destacado» de la portada.
- Las categorías son libres: el filtro de la web se crea solo con las que uses.

### Añadir una VOD review (`vod-reviews.json`)

```json
{
  "slug": "ranked-trios-rotacion",
  "title": "Ranked Tríos: rotación tardía",
  "player": "Nombre del jugador",
  "date": "2026-12-20",
  "rank": "Campeón",
  "mode": "Ranked Tríos",
  "region": "EU",
  "season": "Temporada actual",
  "matchType": "Ranked",
  "result": "Top 4 · 5 eliminaciones",
  "problem": "Rotaciones",
  "summary": "Resumen del análisis en 2 o 3 frases.",
  "errors": ["Error 1", "Error 2"],
  "goodDecisions": ["Acierto 1", "Acierto 2"],
  "improvements": ["Qué mejorar 1", "Qué mejorar 2"],
  "finalTips": ["Consejo final 1"],
  "moments": [
    { "time": "02:10", "label": "Aterrizaje" },
    { "time": "14:20", "label": "Rotación tardía" }
  ],
  "tags": ["rotaciones", "ranked"],
  "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX"
}
```

- Los filtros de la web (nivel, región, temporada, tipo de partida y problema) se rellenan solos con
  los valores que escribas en `rank`, `region`, `season`, `matchType` y `problem`. Escríbelos siempre igual
  («EU» y no «eu») para que no salgan duplicados.
- En YouTube y Twitch, al pulsar un momento, el vídeo salta a ese minuto. En el resto de plataformas solo
  se muestra la lista.
- `result` y `thumbnail` son opcionales. Si usas otra plataforma que permite incrustar, puedes añadir
  `"embed": "https://...la url del src del iframe..."`.

### Añadir una guía (`guias.json`)

```json
{
  "slug": "mi-nueva-guia",
  "title": "Título de la guía",
  "date": "2026-12-20",
  "category": "Edición",
  "summary": "Resumen corto para la tarjeta.",
  "tags": ["edición"],
  "sections": [
    { "title": "Primera sección", "body": "Un párrafo.\n\nOtro párrafo con **negrita**." },
    { "title": "Segunda sección", "body": "- Punto uno\n- Punto dos" }
  ]
}
```

- En `body`, `\n\n` separa párrafos, una línea que empieza por `- ` es una lista y `**texto**` es negrita.
- Cada sección admite `"image": "/img/foto.jpg"` y `"video": "https://www.youtube.com/watch?v=..."`.
- El tiempo de lectura se calcula solo (o pon `"readMinutes": 6`).
- Categorías sugeridas: Mecánicas, Piezas y construcciones, Edición, Aim, Rotaciones, Toma de decisiones,
  Endgame, Mentalidad competitiva, Configuración, Análisis de errores.

### Errores típicos al editar los JSON

- Falta o sobra una coma entre bloques. Si la web dice «No se pudo cargar el contenido», casi siempre es eso.
- Comillas dentro de un texto: escríbelas como `\"`.
- Para comprobar un archivo, pégalo en https://jsonlint.com.

### Contenido de ejemplo

Los 17 elementos de ejemplo llevan `"sample": true` y la web los marca con una etiqueta «Ejemplo».
Ahora están **ocultos** (`showSamples: false` en `src/config/site.ts`): hasta que subas la primera review verás mensajes de «Todavía no hay...».
- Para ver cómo queda la web con contenido, pon `showSamples: true`.
- Cuando subas el tuyo, puedes borrar los ejemplos de los tres archivos (los que llevan `"sample": true`).
- Tus propios elementos no llevan `sample`, así que se muestran siempre y cuentan en las estadísticas.
- Los enlaces de ejemplo (`REEMPLAZA`) no llevan a ningún vídeo real.

---

## 4. Probarla en tu ordenador (opcional)

No es obligatorio: puedes publicar sin instalar nada (apartado 5, opción A). Pero para ver los cambios antes de subirlos:

1. Instala **Node.js** (versión LTS) desde https://nodejs.org.
2. Abre una terminal en la carpeta del proyecto (en Windows: clic en la barra de direcciones de la carpeta, escribe `cmd` y Enter).
3. Ejecuta, una vez: `npm install`
4. Ejecuta: `npm run dev`
5. Abre http://localhost:5173. Los cambios que guardes se ven al momento.

Para generar la versión final: `npm run build` (crea la carpeta `dist`).

---

## 5. Publicarla gratis (paso a paso)

Recomendación para alguien que no programa: **opción A, GitHub + Netlify**. No necesitas instalar nada en tu ordenador,
porque Netlify compila la web por ti en la nube, y cada vez que cambias un archivo en GitHub se republica sola.

### Opción A (recomendada): GitHub + Netlify → `https://tumarca.netlify.app`

**1. Cuenta en GitHub**
- Ve a https://github.com/signup, crea la cuenta con tu email y verifícalo.

**2. Crear el repositorio**
- Arriba a la derecha: **+ → New repository**.
- Nombre, por ejemplo `mi-web-fortnite`. Déjalo en **Public** (Netlify gratis funciona con repos públicos y privados, pero público es lo más simple).
- Pulsa **Create repository**.

**3. Subir los archivos**
- Descomprime el `.zip` del proyecto en tu ordenador.
- En la página del repositorio recién creado pulsa **uploading an existing file**.
- Arrastra **el contenido** de la carpeta descomprimida (los archivos y carpetas de dentro, no la carpeta contenedora). Si existe `node_modules` o `dist`, no los subas.
- Abajo, **Commit changes**.
- Comprueba que en la raíz del repositorio se ven `package.json`, `index.html`, `src` y `public`.

**4. Conectar Netlify**
- Entra en https://app.netlify.com/signup y regístrate con **Continue with GitHub**.
- **Add new site → Import an existing project → GitHub**, autoriza y elige tu repositorio.
- Netlify rellena solo: *Build command* `npm run build` y *Publish directory* `dist`. Si no lo hace, escríbelos tú.
- Pulsa **Deploy**. En 1 o 2 minutos tienes una dirección tipo `https://nombre-raro-123.netlify.app`.

**5. Elegir una URL bonita**
- En Netlify: **Site configuration → Change site name** y escribe el que quieras, por ejemplo `tumarca`. Quedará `https://tumarca.netlify.app` si está libre.

**6. Último retoque**
- En `src/config/site.ts` pon tu dirección en `url: "https://tumarca.netlify.app"` (sirve para los enlaces de compartir). Para generar también el `sitemap.xml`, en Netlify: **Site configuration → Environment variables → Add variable**, `SITE_URL` = tu dirección.

### Opción B: Cloudflare Pages → `https://tumarca.pages.dev`

- Cuenta gratuita en https://dash.cloudflare.com/sign-up. Sube el proyecto a GitHub como en los pasos 1 a 3 de arriba.
- **Workers & Pages → Create → Pages → Connect to Git**, elige el repositorio.
- *Framework preset:* **Vite** (o *Build command* `npm run build` y *Output directory* `dist`).
- **Save and Deploy**. El nombre del proyecto es el que aparece en la URL `.pages.dev`.
- Variable opcional `SITE_URL` para el sitemap, igual que en Netlify.

### Opción C: GitHub Pages → `https://tuusuario.github.io/mi-web-fortnite/`

- Sube el proyecto a GitHub (pasos 1 a 3). Asegúrate de que subes también la carpeta oculta `.github` (el archivo `.github/workflows/deploy.yml` es el que publica).
- En el repositorio: **Settings → Pages → Source: GitHub Actions**.
- Cada vez que subas cambios a la rama `main` se compila y publica solo. Mira el progreso en la pestaña **Actions**.
- La web vive en una subcarpeta (`/mi-web-fortnite/`); ya está preparado.

Si prefieres que la URL sea solo `https://tuusuario.github.io/`, crea el repositorio con el nombre exacto `tuusuario.github.io` y en el archivo `.github/workflows/deploy.yml` cambia `VITE_BASE: /${{ github.event.repository.name }}/` por `VITE_BASE: /`.

---

## 6. Actualizarla después

Con las opciones A y B (y C), el proceso es el mismo:

1. En GitHub, abre tu repositorio y entra en el archivo, por ejemplo `public/content/videos.json`.
2. Pulsa el icono del **lápiz** (Edit this file).
3. Pega el nuevo bloque (puedes generarlo en `/admin`) y comprueba las comas.
4. **Commit changes**.
5. Espera 1 o 2 minutos: la web se republica sola.

Si trabajas en local: guarda los cambios, comprueba con `npm run dev` y sube los archivos modificados a GitHub
(botón **Add file → Upload files**).

---

## 7. Formulario de contacto

Un formulario de una web estática no puede mandar emails por sí solo. Las dos opciones gratuitas:

**Opción 1 (la más sencilla): Web3Forms.**
1. Entra en https://web3forms.com y escribe el email donde quieres recibir los mensajes.
2. Te mandan una *Access Key* por correo.
3. Pégala en `src/config/site.ts`: `web3formsKey: "tu-clave"`.
4. Listo: los mensajes te llegan al correo. Esa clave es pública por diseño, no es un secreto, pero solo sirve para enviarte mensajes a ti.
5. Plan gratuito: unos 250 envíos al mes.

**Opción 2: sin servicio externo.** Deja `web3formsKey: ""`. Al pulsar «Enviar», se abre el programa de correo
del visitante con el mensaje ya escrito y dirigido a tu `email`. Funciona, pero depende de que el visitante tenga
un correo configurado en su dispositivo.

**Ahora mismo** no hay ni clave ni email, así que la página de Contacto no muestra formulario: solo los botones de X y Discord.
Cuando pongas `web3formsKey` o `email` en `src/config/site.ts`, el formulario aparece solo.

---

## 8. Dominio propio en el futuro

Ahora no hace falta comprar nada. Cuando quieras uno:

1. Compra el dominio en cualquier registrador.
2. **Netlify:** Domain management → Add a domain. **Cloudflare Pages:** Custom domains → Set up. **GitHub Pages:** Settings → Pages → Custom domain.
3. Sigue las instrucciones que da cada servicio para apuntar el dominio (un registro DNS).
4. Actualiza `url` en `src/config/site.ts` y `SITE_URL` si lo usas.

El HTTPS lo ponen ellos gratis.

---

## 9. Límites y cosas que debes saber

| Servicio | Gratis incluye | Límite a tener en cuenta |
|---|---|---|
| Netlify | Alojamiento, HTTPS, URL `.netlify.app`, compilación automática | Cuota mensual de ancho de banda y minutos de compilación; una web como esta queda lejos |
| Cloudflare Pages | Alojamiento, HTTPS, URL `.pages.dev`, tráfico ilimitado | Número limitado de compilaciones al mes |
| GitHub Pages | Alojamiento con URL `.github.io` | Pensado para webs ligeras; sin servidor propio |
| Web3Forms | Formulario de contacto | Unos 250 mensajes al mes |
| YouTube / Twitch / TikTok | Almacenamiento y reproducción de los vídeos | La web solo enlaza o incrusta |

Los límites exactos cambian con el tiempo: míralos en la página de precios de cada servicio.

**Vídeos:** no se suben a la web. Se enlazan desde YouTube, Twitch, TikTok o Drive. Así no pagas almacenamiento.

**Compartir enlaces (Discord, X, WhatsApp):** la vista previa usa el título, la descripción y la imagen generales
de la web (`index.html` y `public/og.png`), no los de cada guía o review. Esto es una limitación de las webs estáticas.

**Buscadores:** cada página cambia su título y su descripción al abrirse, y hay `robots.txt` y sitemap. Google puede tardar días o
semanas en mostrarte. Puedes pedir la indexación en Google Search Console (gratis). En GitHub Pages, al recargar
una página interna el servidor responde con un código 404 antes de mostrar la web; funciona para los visitantes pero no es ideal para SEO.
Netlify y Cloudflare Pages no tienen ese problema.

**Fortnite Tracker:** la web enlaza a tu perfil, pero no lee los números automáticamente (el tracker no ofrece una forma gratuita
y sin clave de hacerlo desde una web estática). Los objetivos se actualizan a mano en `src/config/site.ts`.

**`/admin`:** no es un panel protegido. Es un generador de texto sin conexión a nada: no puede cambiar tu web. Está
excluido en `robots.txt` y marcado como `noindex`.

**Imágenes y derechos:** las portadas de ejemplo están dibujadas con código y no tienen copyright. Tus propios vídeos y
sus miniaturas son tuyos. Si usas capturas del juego, logos u otros recursos de Fortnite o de Epic Games, revisa antes las
normas de uso de contenido de Epic. La web incluye en el pie un aviso de que no es oficial ni está afiliada a Epic.

**Seguridad:** el proyecto no contiene claves privadas. No añadas nunca contraseñas ni claves secretas a estos archivos:
todo lo que hay en `src` y `public` es visible para cualquiera que abra la web.

**Cambiar la identidad visual:** los colores están en `tailwind.config.js` (`volt` azul, `violet` morado, `gold` acento,
`ink` fondo) y las fuentes en `index.html` y `tailwind.config.js`.

---

## 10. Aviso automático a Discord cuando subes una review

Cada vez que añades una VOD review, guía o vídeo nuevo, la web puede avisar sola en un canal de tu Discord (con título, resumen y enlace). Es gratis y solo funciona si el código está en **GitHub**.

1. En Discord: canal donde quieras los avisos → ⚙️ **Editar canal** → **Integraciones** → **Webhooks** → **Nuevo webhook** → **Copiar URL del webhook**.
2. En GitHub, en tu repositorio: **Settings → Secrets and variables → Actions**.
   - Pestaña **Secrets** → **New repository secret**: nombre `DISCORD_WEBHOOK_URL`, valor: la URL copiada.
   - Pestaña **Variables** → **New repository variable**: nombre `SITE_URL`, valor: la dirección de tu web (por ejemplo `https://04vods.netlify.app`, sin barra al final).
3. Listo. Cuando subas cambios en `public/content/*.json`, la acción «Anunciar en Discord» espera unos 150 segundos (para que la web ya esté publicada) y envía el aviso.

Importante:
- **Nunca pegues la URL del webhook en un archivo ni en un chat.** Quien la tenga puede escribir en tu canal. Si se filtra, bórrala en Discord y crea otra.
- Los contenidos con `"sample": true` no se anuncian.
- Solo se anuncian elementos **nuevos** (un slug que no existía antes). Editar uno existente no envía nada.
- Si no configuras el secreto, la acción no hace nada y no da error.
- Se probó el script en modo simulación, pero el envío real a Discord depende de tu webhook: haz una prueba subiendo una review de prueba y bórrala después.

## 11. Revisión automática del contenido

Antes de cada publicación se ejecuta `scripts/validate-content.mjs`. Comprueba comas, campos obligatorios, fechas (`AAAA-MM-DD`), enlaces, tiempos (`03:25`) y slugs repetidos. Si algo falla, explica en español qué archivo y qué elemento, y **no publica**: tu web sigue online con la versión anterior hasta que lo arregles. En tu ordenador puedes lanzarlo con `npm run validate`.

## 12. Extras opcionales

- **Feed RSS** (`/feed.xml`) y **sitemap**: se generan solos si defines la variable `SITE_URL` al compilar (en Netlify: Site configuration → Environment variables).
- **Estadísticas de visitas sin cookies**: crea una cuenta gratis en goatcounter.com y escribe tu código en `goatcounter` dentro de `src/config/site.ts`. Si lo dejas vacío no se carga nada.
- **Aspecto**: portadas generadas con línea de tiempo para cada VOD, logo propio, transiciones suaves entre páginas, botones de compartir, navegación anterior/siguiente entre reviews y la sección «Cómo hacemos una review» (se edita en `about.method`).
