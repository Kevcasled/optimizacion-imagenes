import ImageOptimizer from "./ImageOptimizer";
import TestEjercicio1 from "./TestEjercicio1";

const Ejercicio1 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 1: Optimización de Imágenes</h1>
      <p className="mb-2 text-gray-600">
        Sube una imagen y conviértela a diferentes formatos. Compara los tamaños de archivo.
      </p>
      <p className="mb-6 text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 p-2 rounded">
        ⚠️ Recuerda usar imágenes con licencia libre (p.ej. Unsplash).
      </p>
      <ImageOptimizer />
      <TestEjercicio1 />
    </div>
  );
};

export default Ejercicio1;
