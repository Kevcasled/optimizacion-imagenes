import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Práctica: Optimización y Manipulación de Imágenes
      </h1>
      <p className="text-lg mb-4">
        En esta práctica aprenderás a optimizar imágenes, implementar carga
        diferida (Lazy Loading) y manipular imágenes con Canvas en React 19.
      </p>
      <ul className="text-left list-disc list-inside space-y-2 text-gray-700">
        <li><Link className="text-blue-600 hover:underline" to="/ejercicio1"><strong>Ejercicio 1:</strong> Optimización y conversión de formatos</Link></li>
        <li><Link className="text-blue-600 hover:underline" to="/ejercicio2"><strong>Ejercicio 2:</strong> Lazy Loading con IntersectionObserver</Link></li>
        <li><Link className="text-blue-600 hover:underline" to="/ejercicio3"><strong>Ejercicio 3:</strong> Filtros con Canvas API</Link></li>
        <li><Link className="text-blue-600 hover:underline" to="/ejercicio4"><strong>Ejercicio 4:</strong> Integración de diseños de Figma</Link></li>
        <li><Link className="text-blue-600 hover:underline" to="/ejercicio5"><strong>Ejercicio 5:</strong> Tutorial interactivo con test final</Link></li>
      </ul>
      <p className="mt-6 text-gray-500">
        Selecciona un ejercicio en el menú superior para comenzar.
      </p>
    </div>
  );
};

export default Home;
