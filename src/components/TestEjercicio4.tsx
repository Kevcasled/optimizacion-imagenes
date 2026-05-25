import { useState } from "react";

const questions = [
  {
    question: "¿Qué formato es ideal para exportar iconos desde Figma para la web?",
    options: ["JPEG", "PNG", "SVG", "BMP"],
    answer: "SVG",
  },
  {
    question: "¿Qué plugin de Figma permite exportar código JSX directamente?",
    options: ["TinyPNG", "Anima for Figma", "SVG Export", "Squoosh"],
    answer: "Anima for Figma",
  },
  {
    question: "¿Cuál es la ventaja de exportar SVG desde Figma frente a PNG?",
    options: [
      "Menor compatibilidad con navegadores",
      "Se escala sin perder calidad a cualquier tamaño",
      "Ocupa más espacio",
      "No se puede usar en React",
    ],
    answer: "Se escala sin perder calidad a cualquier tamaño",
  },
  {
    question: "¿Para qué sirve el plugin 'Tailwind CSS for Figma'?",
    options: [
      "Comprimir imágenes PNG",
      "Transformar diseños Figma en clases de Tailwind",
      "Exportar a formato AVIF",
      "Crear animaciones",
    ],
    answer: "Transformar diseños Figma en clases de Tailwind",
  },
  {
    question: "¿Cuál es el flujo correcto para integrar un diseño de Figma en React?",
    options: [
      "Diseñar en Figma → Exportar → Crear componente React",
      "Crear componente React → Diseñar en Figma → Ignorar exportación",
      "Exportar de Figma → Diseñar → Importar en React",
      "Usar solo CSS sin exportar nada",
    ],
    answer: "Diseñar en Figma → Exportar → Crear componente React",
  },
];

const TestEjercicio4 = () => {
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
      <h2 className="text-2xl font-bold mb-4">Test sobre Figma y React</h2>
      {questions.map((q, i) => (
        <div key={i} className="mb-5">
          <p className="font-semibold mb-2">{i + 1}. {q.question}</p>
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

export default TestEjercicio4;
