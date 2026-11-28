# Portafolio Personal – Juan José Cruz

Proyecto final del curso **Interfaces de Usuario con React** — *Desarrollo de Apps asistido con IA*
Institución Universitaria Antonio José Camacho (UNIAJC)

Portafolio personal desarrollado con **React** donde presento mi perfil, mi stack tecnológico, mis proyectos, un chat conectado a un modelo de Inteligencia Artificial y mi propuesta de valor.

**Línea de desarrollo:** 3.35 Portafolio personal
**Autor:** Juan José Cruz — Tecnología en Sistemas de Información, 7.º semestre

---

## 1. Descripción de las vistas

| Vista | Descripción | Estado |
|---|---|---|
| **Presentación y Biografía** | Página de inicio. Muestra un banner con nombre, rol, frase, ciudad y foto de perfil, dos botones de acción, la biografía y las redes sociales. | ✅ Lista |
| **Stack tecnológico y estudios** | Muestra las tecnologías que uso, las herramientas de IA, mis estudios y mi experiencia laboral en una línea de tiempo. | ✅ Lista |
| **Proyectos** | Lista de proyectos en tarjetas con paginación, filtros y un panel lateral (sidebar) con el detalle del proyecto seleccionado. | 🚧 En desarrollo |
| **Chat y contacto** | Chat conectado por API a un modelo de IA y formulario de contacto con validaciones. | 🚧 En desarrollo |
| **Propuesta de valor** | Sección libre con un carrusel de información, una sección secundaria y footer. | 🚧 En desarrollo |

Todas las vistas comparten un **navbar** (menú superior) y un **footer** con información de resumen.

---

## 2. Requerimientos de cada vista

### Presentación y Biografía ✅
- [x] Banner de presentación.
- [x] Navbar para las demás secciones de la página.
- [x] Header con el nombre (logo con iniciales).
- [x] Imagen representativa del perfil y descripción.
- [x] Biografía con mínimo 3 elementos (Formación, Experiencia en marketing, Mi diferencial).
- [x] Mínimo 2 redes sociales (GitHub, LinkedIn, Instagram).
- [x] 2 botones de call to action (Ver proyectos y Contáctame).
- [x] Footer con información de resumen.

### Stack tecnológico y estudios ✅
- [x] Mínimo 3 tarjetas de stack tecnológico con imágenes (React, JavaScript, HTML5, CSS3, Vite, Git).
- [x] Mínimo 2 herramientas de IA usadas (Claude, GitHub Copilot, Google Gemini).
- [x] Estudios realizados.
- [x] Timeline con 3 experiencias laborales.

### Proyectos 🚧
- [ ] Lista que carga inicialmente los 10 primeros proyectos.
- [ ] Paginación de 10 elementos por página.
- [ ] Cada proyecto se muestra como tarjeta con 5 atributos obligatorios.
- [ ] Botón en cada tarjeta para ver el detalle con los 8 atributos.
- [ ] El detalle se despliega en un sidebar.
- [ ] Filtro por 2 atributos: uno con selector y otro de libre elección.
- [ ] Botones de Filtrar y Limpiar filtros.

### Chat y contacto 🚧
- [ ] Conexión vía API con un modelo de inteligencia artificial.
- [ ] Componente para enviar y recibir mensajes del modelo.
- [ ] Almacenar el historial de conversación.
- [ ] Formulario: Nombre, Apellidos, Correo, Teléfono y descripción del proyecto.
- [ ] Nombre y apellidos: solo letras, máximo 20 caracteres.
- [ ] Correo válido y teléfono solo con números.
- [ ] Todos los campos obligatorios.
- [ ] Botón de enviar y mensaje de confirmación.

### Propuesta de valor 🚧
- [ ] Sección principal con carrusel de información.
- [ ] Sección secundaria.
- [ ] Footer.

---

## 3. Características de las partes del sistema

### Tecnologías
- **React** — librería para construir la interfaz con componentes.
- **Vite** — herramienta para crear y ejecutar el proyecto.
- **react-icons** — íconos usados como componentes.
- **CSS** — estilos propios con variables de color, Flexbox, Grid y diseño responsive.

### Estructura de carpetas
```
portafolio_react/
├── public/
│   ├── datos.json        → toda la información del portafolio
│   └── foto.jpg          → foto de perfil
└── src/
    ├── main.jsx          → punto de entrada, envuelve la app en el contexto
    ├── App.jsx           → componente principal, controla qué vista se muestra
    ├── App.css           → estilos de los componentes y vistas
    ├── index.css         → colores, fuentes y estilos generales
    ├── context/
    │   └── PortafolioContext.jsx
    ├── components/
    │   ├── Boton.jsx
    │   ├── Tarjeta.jsx
    │   ├── Redes.jsx
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    └── views/
        ├── Presentacion.jsx
        ├── Stack.jsx
        └── EnConstruccion.jsx
```

### Datos (`public/datos.json`)
Toda la información está en un archivo JSON organizado en **objetos y arreglos**: `perfil`, `biografia`, `redes`, `stack`, `herramientasIA`, `estudios` y `experiencia`. Para cambiar cualquier texto del portafolio solo se edita este archivo.

### Contexto (`context/PortafolioContext.jsx`)
- Usa **`fetch`** para traer `datos.json`. Es un proceso asíncrono con **Promesas** (`.then`, `.catch`, `.finally`).
- La carga se hace dentro de un **`useEffect`** con `[]`, así que se ejecuta una sola vez cuando la app se monta (ciclo de vida del componente).
- Guarda la información con **`useState`** en tres estados: `datos`, `cargando` y `error`.
- Comparte los datos con toda la app usando **`useContext`**, con el atajo `usePortafolio()`.

### Componente principal (`App.jsx`)
- Usa **`useState`** para guardar la vista actual (`inicio`, `proyectos`, `stack`, `contacto` o `propuesta`).
- La función `cambiarVista` se pasa por **props** al Navbar, al Footer y a la vista de Presentación para que sus botones puedan cambiar de vista.
- Muestra un mensaje mientras los datos cargan o si ocurre un error.

### Componentes reutilizables (`components/`)
| Componente | Función |
|---|---|
| `Boton` | Botón que recibe por props el texto, la clase y el evento `onClick`. |
| `Tarjeta` | Tarjeta con imagen **o** ícono, título y texto. Se reutiliza en la biografía, el stack y las herramientas de IA. |
| `Redes` | Lista de redes sociales. Con la prop `soloIconos` muestra solo los íconos (se usa así en el footer). |
| `Navbar` | Menú superior. Recorre un arreglo de opciones con `.map()` y resalta la vista activa. |
| `Footer` | Pie de página con resumen del perfil, enlaces a secciones, correo y redes. |

### Vistas (`views/`)
| Vista | Función |
|---|---|
| `Presentacion` | Banner con foto y 2 botones, biografía con tarjetas y redes sociales. |
| `Stack` | Tecnologías, herramientas de IA, estudios y timeline de experiencia. |
| `EnConstruccion` | Vista temporal para las secciones que aún están en desarrollo. |

### Uso de Inteligencia Artificial
- **Claude** — apoyo para planear el proyecto, generar y explicar el código.
- **Google Gemini** — modelo que se conectará por API en la vista de chat.

---

## 4. Procedimiento para poner en funcionamiento el proyecto

### Requisitos previos
- [Node.js](https://nodejs.org/) versión 20 o superior.
- [Git](https://git-scm.com/).

### Pasos
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/jjcruzs/portafolio_react.git
   ```
2. Entrar a la carpeta del proyecto:
   ```bash
   cd portafolio_react
   ```
3. Instalar las dependencias:
   ```bash
   npm install
   ```
4. Ejecutar el proyecto en modo desarrollo:
   ```bash
   npm run dev
   ```
5. Abrir en el navegador la dirección que aparece en la terminal, por defecto:
   ```
   http://localhost:5173
   ```

Para generar la versión de producción se usa `npm run build`.

---

## Historial del proyecto
El desarrollo se gestiona con **Git** y se sube a **GitHub** mediante commits por cada parte del proyecto. El historial completo se puede ver en la pestaña *Commits* del repositorio.