import EjercicioCard from "./EjercicioCard";
import MarkdownEditor from "./MarkdownEditor";
import Test from "./Test";

const ejercicios = [
  {
    id: 1,
    title: "Optimización de Imágenes",
    path: "/ejercicio1",
    description: "Convierte y compara formatos JPEG, PNG, WebP, AVIF, SVG.",
  },
  {
    id: 2,
    title: "Lazy Loading",
    path: "/ejercicio2",
    description: "Carga diferida con IntersectionObserver y React hooks.",
  },
  {
    id: 3,
    title: "Canvas API",
    path: "/ejercicio3",
    description: "Filtros en tiempo real: escala de grises, inversión y brillo.",
  },
  {
    id: 4,
    title: "Figma a React",
    path: "/ejercicio4",
    description: "Diseña en Figma, exporta y conviértelo en componente React.",
  },
];

const Tutorial = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Tutorial Interactivo</h1>
      <p className="mb-6 text-gray-600">
        Aquí puedes repasar los ejercicios, escribir tus notas y hacer el test final.
      </p>

      <h2 className="text-xl font-bold mb-3">Ejercicios completados</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {ejercicios.map((e) => (
          <EjercicioCard key={e.id} {...e} />
        ))}
      </div>

      <h2 className="text-xl font-bold mb-3">Notas del estudiante</h2>
      <MarkdownEditor />

      <Test />
    </div>
  );
};

export default Tutorial;
