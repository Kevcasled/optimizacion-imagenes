import LazyImage from "./LazyImage";
import TestEjercicio2 from "./TestEjercicio2";

const images = [
  { src: "https://picsum.photos/seed/lazy1/600/400", alt: "Imagen 1 — paisaje" },
  { src: "https://picsum.photos/seed/lazy2/600/400", alt: "Imagen 2 — ciudad" },
  { src: "https://picsum.photos/seed/lazy3/600/400", alt: "Imagen 3 — naturaleza" },
  { src: "https://picsum.photos/seed/lazy4/600/400", alt: "Imagen 4 — arquitectura" },
  { src: "https://picsum.photos/seed/lazy5/600/400", alt: "Imagen 5 — tecnología" },
  { src: "https://picsum.photos/seed/lazy6/600/400", alt: "Imagen 6 — personas" },
];

const Ejercicio2 = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ejercicio 2: Lazy Loading en Imágenes</h1>
      <p className="mb-4 text-gray-600">
        Las siguientes imágenes solo se cargarán cuando sean visibles en la pantalla.
        Abre las DevTools → Network → Img para comprobarlo.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {images.map((img, index) => (
          <LazyImage key={index} src={img.src} alt={img.alt} />
        ))}
      </div>
      <TestEjercicio2 />
    </div>
  );
};

export default Ejercicio2;
