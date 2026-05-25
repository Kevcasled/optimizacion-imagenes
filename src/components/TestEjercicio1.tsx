import { useState } from "react";

const questions = [
  {
    question: "¿Cuál de estos formatos soporta transparencia (canal alfa)?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "PNG",
  },
  {
    question: "¿Qué formato ofrece la mejor compresión con calidad visual en la web moderna?",
    options: ["PNG", "JPEG", "WebP", "BMP"],
    answer: "WebP",
  },
  {
    question: "¿Qué significa 'compresión con pérdida'?",
    options: [
      "El archivo se corrompe",
      "Se eliminan datos de la imagen para reducir tamaño",
      "La imagen se hace más grande",
      "No se aplica compresión",
    ],
    answer: "Se eliminan datos de la imagen para reducir tamaño",
  },
  {
    question: "¿Qué formato es ideal para iconos y gráficos escalables sin perder calidad?",
    options: ["JPEG", "PNG", "SVG", "GIF"],
    answer: "SVG",
  },
  {
    question: "¿Cuál de estas herramientas permite convertir imágenes a WebP online?",
    options: ["Photoshop", "Squoosh", "MS Paint", "Notepad"],
    answer: "Squoosh",
  },
  {
    question: "¿AVIF es un formato más moderno que WebP?",
    options: ["Sí", "No", "Son el mismo formato", "Depende del navegador"],
    answer: "Sí",
  },
  {
    question: "¿Qué herramienta online permite comprimir PNG y JPEG de forma masiva?",
    options: ["TinyPNG", "Figma", "Git", "VSCode"],
    answer: "TinyPNG",
  },
  {
    question: "¿Cuál es la principal ventaja del formato WebP frente a JPEG?",
    options: [
      "Mayor compatibilidad con navegadores antiguos",
      "Mejor compresión con calidad similar o superior",
      "Soporta animaciones de larga duración",
      "Es más fácil de editar",
    ],
    answer: "Mejor compresión con calidad similar o superior",
  },
  {
    question: "¿Cuál de estos formatos NO soporta animaciones?",
    options: ["GIF", "WebP", "AVIF", "JPEG"],
    answer: "JPEG",
  },
  {
    question: "¿Qué servicio en la nube permite procesar y servir imágenes optimizadas automáticamente?",
    options: ["GitHub", "Cloudinary", "npm", "Vite"],
    answer: "Cloudinary",
  },
];

const TestEjercicio1 = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (index: number, option: string) => {
    if (submitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[index] = option;
    setSelectedAnswers(newAnswers);
  };

  const correct = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;

  return (
    <div className="p-6 mt-8 border-t border-gray-200">
      <h2 className="text-2xl font-bold mb-4">Test de Conocimientos — Formatos de Imagen</h2>
      {questions.map((q, i) => (
        <div key={i} className="mb-5">
          <p className="font-semibold mb-2">
            {i + 1}. {q.question}
          </p>
          <div className="flex flex-wrap gap-2">
            {q.options.map((opt) => {
              let cls = "px-4 py-2 rounded border text-sm ";
              if (submitted) {
                if (opt === q.answer) cls += "bg-green-500 text-white border-green-500";
                else if (opt === selectedAnswers[i]) cls += "bg-red-400 text-white border-red-400";
                else cls += "bg-gray-100 text-gray-500 border-gray-300";
              } else {
                cls +=
                  selectedAnswers[i] === opt
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-200 border-gray-300 hover:bg-gray-300 cursor-pointer";
              }
              return (
                <button key={opt} className={cls} onClick={() => handleSelect(i, opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Verificar respuestas
        </button>
      ) : (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded">
          <p className="text-lg font-bold">
            Resultado: {correct} / {questions.length} correctas
          </p>
          <button
            onClick={() => {
              setSelectedAnswers(Array(questions.length).fill(""));
              setSubmitted(false);
            }}
            className="mt-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
};

export default TestEjercicio1;
