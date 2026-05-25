# Optimización y Manipulación de Imágenes

Práctica de **M9 — Diseño de Interfaces Web** (2DAW).  
Web interactiva con 5 ejercicios sobre optimización y manipulación de imágenes.

## Stack

| Tecnología | Versión |
|---|---|
| React | 19 |
| Vite | latest |
| Tailwind CSS | 4 (`@tailwindcss/vite`) |
| TypeScript | latest |
| react-router-dom | latest |
| react-markdown | latest |
| lucide-react | latest |
| jspdf | latest |

## Arrancar el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## Estructura

```
src/
├── components/
│   ├── Navbar.tsx          # Glassmorphism sticky + Lucide icons + ThemeToggle
│   ├── Footer.tsx          # Glassmorphism + Lucide icons
│   ├── ThemeToggle.tsx     # Dark/light mode con persistencia en localStorage
│   ├── Home.tsx            # Página de inicio con lista de ejercicios
│   ├── Ejercicio1.tsx      # Optimización de imágenes
│   ├── ImageOptimizer.tsx  # Conversión WebP/JPEG/PNG con Canvas API
│   ├── TestEjercicio1.tsx  # Test 10 preguntas — formatos de imagen
│   ├── Ejercicio2.tsx      # Lazy Loading
│   ├── LazyImage.tsx       # IntersectionObserver — carga diferida
│   ├── TestEjercicio2.tsx  # Test 5 preguntas — Lazy Loading
│   ├── Ejercicio3.tsx      # Canvas API
│   ├── ImageEditor.tsx     # Filtros: escala de grises, inversión, brillo
│   ├── TestEjercicio3.tsx  # Test 5 preguntas — Canvas
│   ├── Ejercicio4.tsx      # Integración de diseño externo en React
│   ├── FigmaComponent.tsx  # Diseño exportado de Stitch (SVG)
│   ├── TestEjercicio4.tsx  # Test 5 preguntas — Figma/Stitch + React
│   ├── Ejercicio5.tsx
│   └── tutorial/
│       ├── Tutorial.tsx        # Página principal del tutorial
│       ├── EjercicioCard.tsx   # Tarjeta con enlace a cada ejercicio
│       ├── MarkdownEditor.tsx  # Editor Markdown + export PDF + subida imágenes
│       └── Test.tsx            # Test final aleatorio con todas las preguntas
├── App.tsx     # React.lazy + Suspense + dark mode wrapper
├── main.tsx
└── index.css   # Tailwind v4 + custom-variant dark
```

## Ejercicios

### Ejercicio 1 — Optimización de imágenes
Sube cualquier imagen y el componente la convierte a **WebP**, **JPEG** y **PNG** usando la Canvas API, mostrando el tamaño estimado de cada formato con opción de descarga.

Formatos comparados con Squoosh sobre la imagen original (~977 KB):

| Formato | Tamaño optimizado | Reducción |
|---|---|---|
| JPEG (q 0.75) | 557 KB | 43% |
| WebP (q 75) | 484 KB | 50% |
| AVIF (q 50) | 226 KB | 77% |
| PNG | ~1.2 MB | — |
| SVG | — | Solo vectorial |

### Ejercicio 2 — Lazy Loading
Implementación de **IntersectionObserver** en React para cargar imágenes solo cuando son visibles. Umbral configurable (`threshold: 0.1`).

### Ejercicio 3 — Canvas API
Editor de imágenes en tiempo real con 3 filtros implementados sobre los datos de píxeles:
- Escala de grises (promedio RGB)
- Inversión de colores (`255 - valor`)
- Brillo +40% (factor × 1.4)

### Ejercicio 4 — Diseño externo en React
Diseño generado con **Stitch (Google AI)** y exportado como SVG. Integrado como componente React reutilizable (`FigmaComponent.tsx`).

### Ejercicio 5 — Tutorial interactivo
- Tarjetas de navegación a cada ejercicio
- Editor Markdown con persistencia en **localStorage**
- Subida de imágenes al editor (inserción como data URL en Markdown)
- Exportación de notas a **PDF** (jsPDF)
- **Test final** con las preguntas de todos los ejercicios en orden aleatorio

## Mejoras implementadas

| Mejora | Descripción |
|---|---|
| Modo oscuro/claro | ThemeToggle con persistencia en localStorage, sin FOUC |
| React.lazy + Suspense | Code splitting — un chunk JS por ejercicio |
| Glassmorphism navbar | `backdrop-blur-md`, sticky, con Lucide icons y active state |
| Export PDF | jsPDF con `splitTextToSize` para wrap correcto |
| Subida de imágenes | Inserción de imágenes en el editor Markdown (guard 1 MB) |

## Licencias de imágenes

- Imagen de Ejercicio 1: [Tran Mau Tri Tam — Unsplash](https://unsplash.com/@tranmautritam) (Licencia Unsplash — uso libre)
- Imágenes de Ejercicio 2: [picsum.photos](https://picsum.photos) (uso libre)
- Diseño de Ejercicio 4: generado con Stitch AI (Google Labs)
