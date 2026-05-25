import { useState } from "react";

const questions = [
  {
    question: "¿Qué API de JavaScript permite manipular imágenes píxel a píxel?",
    options: ["WebGL", "Canvas API", "Intersection Observer", "Fetch API"],
    answer: "Canvas API",
  },
  {
    question: "¿Cuál de estos métodos obtiene los datos de píxeles de un canvas?",
    options: ["getContext()", "getImageData()", "drawImage()", "setTimeout()"],
    answer: "getImageData()",
  },
  {
    question: "Para convertir una imagen a escala de grises, ¿qué se hace con los valores RGB?",
    options: [
      "Se multiplican por 0",
      "Se promedian y se asigna el promedio a R, G y B",
      "Se invierten",
      "Se suman",
    ],
    answer: "Se promedian y se asigna el promedio a R, G y B",
  },
  {
    question: "¿Qué hook de React se usa para referenciar el elemento <canvas>?",
    options: ["useState", "useEffect", "useRef", "useContext"],
    answer: "useRef",
  },
  {
    question: "¿Cómo se aplica el filtro de inversión de colores en Canvas?",
    options: [
      "data[i] = data[i] / 2",
      "data[i] = 255 - data[i]",
      "data[i] = data[i] + 128",
      "data[i] = Math.sqrt(data[i])",
    ],
    answer: "data[i] = 255 - data[i]",
  },
];

const TestEjercicio3 = () => {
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
      <h2 className="text-2xl font-bold mb-4">Test de Manipulación de Imágenes con Canvas</h2>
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

export default TestEjercicio3;
