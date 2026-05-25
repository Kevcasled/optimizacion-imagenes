import ImageEditor from "./ImageEditor";
import TestEjercicio3 from "./TestEjercicio3";

const Ejercicio3 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 3: Manipulación de Imágenes con Canvas</h1>
      <p className="mb-6 text-gray-600">
        Sube una imagen y aplica efectos en tiempo real usando la API Canvas de JavaScript.
      </p>
      <ImageEditor />
      <TestEjercicio3 />
    </div>
  );
};

export default Ejercicio3;
