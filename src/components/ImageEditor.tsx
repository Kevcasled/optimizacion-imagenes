import { useRef, useState } from "react";

type Filter = "grayscale" | "invert" | "brightness" | "original";

const ImageEditor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<Filter>("original");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setActiveFilter("original");
      };
      reader.readAsDataURL(file);
    }
  };

  const applyFilter = (filter: Filter) => {
    setActiveFilter(filter);
    const canvas = canvasRef.current;
    if (!canvas || !image) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = Math.min(img.width, 600);
      canvas.height = Math.round((img.height / img.width) * canvas.width);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      if (filter === "original") return;

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        if (filter === "grayscale") {
          const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
          data[i] = data[i + 1] = data[i + 2] = avg;
        } else if (filter === "invert") {
          data[i] = 255 - data[i];
          data[i + 1] = 255 - data[i + 1];
          data[i + 2] = 255 - data[i + 2];
        } else if (filter === "brightness") {
          const factor = 1.4;
          data[i] = Math.min(255, data[i] * factor);
          data[i + 1] = Math.min(255, data[i + 1] * factor);
          data[i + 2] = Math.min(255, data[i + 2] * factor);
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };
    img.src = image;
  };

  const filters: { label: string; value: Filter; color: string }[] = [
    { label: "Original", value: "original", color: "bg-gray-500" },
    { label: "Escala de Grises", value: "grayscale", color: "bg-blue-500" },
    { label: "Invertir Colores", value: "invert", color: "bg-red-500" },
    { label: "Brillo +40%", value: "brightness", color: "bg-yellow-500" },
  ];

  return (
    <div className="text-center p-4">
      <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Subir imagen
        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
      </label>
      {image && (
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {filters.map(({ label, value, color }) => (
            <button
              key={value}
              onClick={() => applyFilter(value)}
              className={`${color} text-white px-4 py-2 rounded ${
                activeFilter === value ? "ring-2 ring-offset-2 ring-black" : ""
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <canvas ref={canvasRef} className="border mt-4 max-w-full rounded shadow"></canvas>
      {!image && (
        <p className="mt-4 text-gray-400">Sube una imagen para aplicar filtros.</p>
      )}
    </div>
  );
};

export default ImageEditor;
