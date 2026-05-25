import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { jsPDF } from "jspdf";

const STORAGE_KEY = "tutorialContent";

const MarkdownEditor = () => {
  const [text, setText] = useState<string>(
    () =>
      localStorage.getItem(STORAGE_KEY) ||
      "## Mis notas\n\nEscribe aquí tus reflexiones sobre los ejercicios..."
  );
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, text);
  }, [text]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1_000_000) {
      alert("La imagen es demasiado grande (máx. 1 MB). Usa una imagen más pequeña.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setText((prev) => prev + `\n\n![${file.name}](${reader.result})`);
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    const lines = doc.splitTextToSize(text, 180);
    doc.text(lines, 10, 10);
    doc.save("Tutorial_Notas.pdf");
  };

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2 mb-2">
        <button
          onClick={() => setPreview(false)}
          className={`px-3 py-1 rounded text-sm ${
            !preview ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          Editar
        </button>
        <button
          onClick={() => setPreview(true)}
          className={`px-3 py-1 rounded text-sm ${
            preview ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          Vista previa
        </button>

        <label className="cursor-pointer px-3 py-1 rounded text-sm bg-purple-500 text-white hover:bg-purple-600">
          📎 Adjuntar imagen
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>

        <button
          onClick={exportToPDF}
          className="px-3 py-1 rounded text-sm bg-green-500 text-white hover:bg-green-600"
        >
          📄 Exportar PDF
        </button>
      </div>

      {!preview ? (
        <textarea
          className="w-full h-48 border p-3 rounded font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe en Markdown..."
        />
      ) : (
        <div className="p-4 border rounded bg-gray-50 dark:bg-gray-800 dark:border-gray-600 prose dark:prose-invert max-w-none min-h-[12rem]">
          <ReactMarkdown>{text}</ReactMarkdown>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-1">
        El contenido se guarda automáticamente en localStorage.
      </p>
    </div>
  );
};

export default MarkdownEditor;
