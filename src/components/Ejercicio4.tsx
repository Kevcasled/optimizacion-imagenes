import FigmaComponent from "./FigmaComponent";
import TestEjercicio4 from "./TestEjercicio4";

const Ejercicio4 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 4: Integración de Figma en React</h1>
      <p className="mb-4 text-gray-600">
        El siguiente diseño ha sido exportado desde Figma y convertido en un componente React
        con Tailwind CSS.
      </p>
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm">
        <strong>Plugins útiles:</strong> Figma to Code · Anima for Figma · SVG Export · Tailwind CSS for Figma
      </div>
      <FigmaComponent />
      <TestEjercicio4 />
    </div>
  );
};

export default Ejercicio4;
