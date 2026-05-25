import { useState, useEffect } from "react";

type OptimizedImage = { format: string; url: string; size: string };

const ImageOptimizer = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [optimizedImages, setOptimizedImages] = useState<OptimizedImage[]>([]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const newUrl = URL.createObjectURL(file);
      setOriginalFile(file);
      setOriginalSize((file.size / 1024).toFixed(1) + " KB");
      setPreviewUrl(newUrl);
      generateOptimizedImages(file);
    }
  };

  const generateOptimizedImages = (file: File) => {
    let cancelled = false;
    const canvas = document.createElement("canvas");
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      if (cancelled) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      const formats: { format: string; mime: string; quality: number }[] = [
        { format: "WebP", mime: "image/webp", quality: 0.8 },
        { format: "JPEG", mime: "image/jpeg", quality: 0.8 },
        { format: "PNG", mime: "image/png", quality: 1 },
      ];

      const results: OptimizedImage[] = formats.map(({ format, mime, quality }) => {
        const dataUrl = canvas.toDataURL(mime, quality);
        const bytes = Math.round((dataUrl.length * 3) / 4);
        const size =
          bytes > 1024 * 1024
            ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
            : `${(bytes / 1024).toFixed(1)} KB`;
        return { format, url: dataUrl, size };
      });

      if (!cancelled) setOptimizedImages(results);
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
    return () => { cancelled = true; };
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Seleccionar imagen
        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      </label>

      {originalFile && previewUrl && (
        <div className="w-full">
          <h2 className="text-xl font-bold mt-4">
            Imagen original — {originalSize} ({originalFile.type})
          </h2>
          <img
            src={previewUrl}
            alt="Original"
            className="w-60 mt-2 rounded shadow"
          />
        </div>
      )}

      {optimizedImages.length > 0 && (
        <div className="mt-6 w-full">
          <h2 className="text-xl font-bold mb-2">Comparativa de formatos</h2>
          <table className="border-collapse border border-gray-300 w-full text-center text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Formato</th>
                <th className="border border-gray-300 p-2">Tamaño estimado</th>
                <th className="border border-gray-300 p-2">Vista previa</th>
                <th className="border border-gray-300 p-2">Descargar</th>
              </tr>
            </thead>
            <tbody>
              {optimizedImages.map((img) => (
                <tr key={img.format} className="border border-gray-300">
                  <td className="border border-gray-300 p-2 font-semibold">{img.format}</td>
                  <td className="border border-gray-300 p-2">{img.size}</td>
                  <td className="border border-gray-300 p-2">
                    <img src={img.url} alt={img.format} className="w-24 mx-auto" />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <a
                      href={img.url}
                      download={`imagen.${img.format.toLowerCase()}`}
                      className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600"
                    >
                      Descargar
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ImageOptimizer;
