# Portfolio de Ciencia de Datos

Página web (hecha con **React + Vite**) donde muestro mis proyectos de Machine Learning y Análisis de Datos.
Los proyectos se cargan desde un archivo de datos (`src/data/projects.json`): para sumar uno nuevo **solo agregás una entrada**, sin tocar código.

---

## 1. Por qué este stack

| Herramienta | Qué es | Por qué la elegimos |
|---|---|---|
| **Node.js + npm** | Node ejecuta JavaScript fuera del navegador; npm instala librerías (como `pip` en Python). | Lo necesitan Vite y React. Ya lo tenés instalado (Node v24). |
| **React** | Librería para armar páginas a partir de "componentes" (piezas reutilizables, como funciones que devuelven HTML). | Es la más usada en el mercado: suma al portfolio en sí. |
| **Vite** | Herramienta que levanta un servidor local con recarga instantánea y "compila" la página para publicarla. | Es el modo recomendado hoy para empezar con React: rápido y con muy poca configuración. |
| **CSS plano** | Un solo archivo de estilos. | Sin librerías extra que aprender. |

No usamos base de datos ni backend: es una **página estática** (archivos HTML/CSS/JS), por eso se puede publicar gratis.

---

## 2. Cómo correrla en tu compu

Abrí una terminal (PowerShell o la terminal de VS Code) en la carpeta del proyecto:

```powershell
cd D:\portfolio
```

La primera vez (o si borrás la carpeta `node_modules`), instalá las dependencias:

```powershell
npm install
```

Levantá el servidor de desarrollo:

```powershell
npm run dev
```

Abrí en el navegador la dirección que aparece (normalmente http://localhost:5173). Cada vez que guardás un archivo, la página se actualiza sola. Para cortar el servidor: `Ctrl + C` en la terminal.

Otros comandos:

- `npm run build` → genera la versión final en la carpeta `dist/` (es lo que se publica).
- `npm run preview` → muestra esa versión final en local, para revisarla antes de publicar.

---

## 3. Qué es cada archivo

```
portfolio/
├── index.html                 ← la única página HTML; React se dibuja dentro de <div id="root">
├── package.json               ← nombre del proyecto, comandos (dev, build) y librerías que usa
├── package-lock.json          ← versiones exactas instaladas (lo genera npm, no se edita a mano)
├── vite.config.js             ← configuración de Vite (activa React y usa rutas relativas)
├── .gitignore                 ← carpetas que git ignora (node_modules, dist)
├── .github/workflows/deploy.yml ← publica solo en GitHub Pages cada vez que hacés push
├── public/
│   └── favicon.svg            ← el iconito de la pestaña del navegador
└── src/                       ← todo el código de la app
    ├── main.jsx               ← arranca React y carga los estilos
    ├── App.jsx                ← componente principal: arma la página y maneja el filtro
    ├── index.css              ← todos los estilos (colores en variables al principio)
    ├── components/
    │   ├── Header.jsx         ← cabecera con tu nombre, presentación y links
    │   ├── CategoryFilter.jsx ← los botones para filtrar por categoría
    │   ├── ProjectCard.jsx    ← la tarjeta de un proyecto
    │   └── Footer.jsx         ← pie de página
    └── data/
        ├── projects.json      ← ⭐ LA LISTA DE PROYECTOS (acá agregás los nuevos)
        └── profile.json       ← tus datos: nombre, rol, presentación, GitHub, LinkedIn, email
```

### Conceptos de React que aparecen

- **Componente**: una función de JavaScript cuyo nombre empieza con mayúscula y que devuelve algo parecido a HTML. Ejemplo: `ProjectCard` recibe un proyecto y devuelve su tarjeta.
- **JSX**: esa sintaxis "HTML adentro de JavaScript". Las diferencias principales con HTML: se escribe `className` en vez de `class`, y lo que va entre `{ }` es JavaScript (por ejemplo `{titulo}` muestra el valor de la variable `titulo`).
- **Props**: los datos que un componente le pasa a otro, como los argumentos de una función. En `App.jsx`, `<ProjectCard project={p} />` le pasa un proyecto a la tarjeta.
- **Estado (`useState`)**: un valor que, cuando cambia, hace que React vuelva a dibujar la página. En `App.jsx`, `categoria` guarda qué filtro está elegido; al hacer clic en un botón se llama a `setCategoria(...)` y la lista se actualiza.
- **`.map()`**: recorre una lista y genera un elemento por cada ítem (una tarjeta por proyecto, un botón por categoría). React pide un `key` único en cada uno; por eso cada proyecto tiene un `id`.
- **`condición && (...)`**: muestra algo solo si la condición es verdadera. Así, el botón "Ver demo" solo aparece si el proyecto tiene `demo`.

---

## 4. Cómo agregar un proyecto nuevo

1. Abrí `src/data/projects.json`.
2. El archivo es una lista `[ ... ]` de proyectos separados por comas. Después del `}` del último proyecto, poné una coma y pegá esta plantilla:

```json
{
  "id": "nombre-corto-sin-espacios",
  "titulo": "Título del proyecto",
  "categoria": "Análisis de datos",
  "descripcion": "Qué problema resuelve y qué hiciste, en 2 o 3 oraciones.",
  "tecnologias": ["Python", "pandas", "matplotlib"],
  "detalles": "Opcional: detalle técnico en una línea.",
  "resultados": [
    { "metrica": "Accuracy", "valor": "0.91" },
    { "metrica": "F1", "valor": "0.87", "detalle": "opcional: texto chico abajo" }
  ],
  "repo": "https://github.com/ValentinoL15/nombre-del-repo",
  "demo": "https://link-a-la-demo-si-existe",
  "nota": "Opcional: aclaración en letra chica."
}
```

3. Guardá. Si `npm run dev` está corriendo, el proyecto aparece al instante.

### Campos

| Campo | ¿Obligatorio? | Qué va |
|---|---|---|
| `id` | Sí | Identificador único, en minúsculas y con guiones. No puede repetirse. |
| `titulo` | Sí | Título del proyecto. |
| `categoria` | Sí | `"Machine Learning"` o `"Análisis de datos"`, **escrito exactamente así** (con tilde y mayúsculas). Si ponés otra categoría nueva, aparece sola como un botón más en el filtro. |
| `descripcion` | Sí | Descripción corta. |
| `tecnologias` | Sí | Lista de tecnologías entre corchetes. |
| `resultados` | No | Métricas destacadas: cada una con `metrica`, `valor` y, opcional, `detalle`. Para un análisis de datos podés usar hallazgos (ej. `{ "metrica": "Registros analizados", "valor": "120k" }`). |
| `repo` | Sí | Link al repositorio de GitHub. |
| `demo` | No | Link a la demo. Si no hay, borrá la línea entera. |
| `detalles`, `nota` | No | Texto extra. Si no lo usás, borrá la línea. |

### Errores comunes en el JSON

- Falta la **coma** entre un proyecto y otro (`},` antes del `{` siguiente).
- Sobra una coma **después del último** elemento de una lista: `["Python", "pandas",]` da error.
- Se usan comillas simples `'...'`: en JSON tienen que ser dobles `"..."`.

Si la página queda en blanco o la terminal muestra un error que menciona `projects.json`, casi siempre es uno de estos tres. VS Code marca en rojo la línea con el problema.

### Tus datos personales

Editá `src/data/profile.json`: completá `nombre` (ahora dice "Tu Nombre"), y si querés `linkedin` y `email`. Los links que dejes vacíos (`""`) no se muestran.

---

## 5. Cómo publicarla gratis

Las tres opciones son gratis para una página estática como esta:

| Opción | Cómo funciona | Dirección que te queda | Ventajas | Desventajas |
|---|---|---|---|---|
| **GitHub Pages** (recomendada) | GitHub compila y publica la página cada vez que hacés push. | `https://valentinol15.github.io/portfolio/` | No necesitás otra cuenta: todo queda en GitHub, junto a tus proyectos. Ya está configurado (`.github/workflows/deploy.yml`). | Hay que activar una opción en la configuración del repo (una sola vez). |
| **Vercel** | Conectás tu repo de GitHub y Vercel publica en cada push. | `https://portfolio-xxxx.vercel.app` | Muy simple, detecta Vite solo, publica vistas previas. | Otra cuenta más. |
| **Netlify** | Igual que Vercel. | `https://xxxx.netlify.app` | Muy simple. | Otra cuenta más. |

Te recomiendo **GitHub Pages** porque ya usás GitHub y quien vea tu perfil tiene todo en un mismo lugar. La configuración de Vite (`base: './'`) funciona con las tres, así que podés cambiar de opción cuando quieras.

### Paso 1 — Subir el código a GitHub (lo hacés vos)

1. En https://github.com/new creá un repositorio llamado `portfolio` (público, **sin** README ni .gitignore, porque ya los tenemos).
2. En la terminal, dentro de `D:\portfolio` (el repo de git ya está inicializado en la rama `main`):

```powershell
git add .
```

```powershell
git commit -m "Primera versión del portfolio"
```

```powershell
git remote add origin https://github.com/ValentinoL15/portfolio.git
```

```powershell
git push -u origin main
```

### Paso 2A — Publicar con GitHub Pages

1. En GitHub, entrá al repo `portfolio` → **Settings** → **Pages** (menú de la izquierda).
2. En **Build and deployment → Source**, elegí **GitHub Actions**.
3. Andá a la pestaña **Actions**: vas a ver el flujo "Publicar en GitHub Pages". Si no arrancó solo (porque el push fue antes de activar Pages), entrá al flujo y tocá **Run workflow**.
4. Cuando termine (tilde verde, ~1 minuto), la página queda en `https://valentinol15.github.io/portfolio/`.

A partir de ahí, **cada `git push` a `main` vuelve a publicar la página sola**.

### Paso 2B — (alternativa) Publicar con Vercel

1. Entrá a https://vercel.com e iniciá sesión con tu cuenta de GitHub.
2. **Add New → Project** → elegí el repo `portfolio` → **Import**.
3. Vercel detecta Vite solo (Build Command `npm run build`, Output Directory `dist`). Tocá **Deploy**.

(Con Netlify es igual: **Add new site → Import an existing project**, build `npm run build`, carpeta `dist`.)

Si usás Vercel o Netlify, podés borrar la carpeta `.github` para no publicar dos veces.

### Flujo de trabajo para sumar un proyecto ya publicado

1. Agregás la entrada en `src/data/projects.json`.
2. Revisás con `npm run dev`.
3. `git add .` → `git commit -m "Agregar proyecto X"` → `git push`.
4. En un minuto, la página publicada se actualiza sola.
