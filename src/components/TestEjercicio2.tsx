import { useState } from "react";

const questions = [
  {
    question: "¿Qué hace Lazy Loading?",
    options: [
      "Carga todas las imágenes de inmediato",
      "Carga imágenes solo cuando son visibles en pantalla",
      "Reduce la calidad de las imágenes",
      "Convierte imágenes a WebP automáticamente",
    ],
    answer: "Carga imágenes solo cuando son visibles en pantalla",
  },
  {
    question: "¿Qué API de JavaScript se usa para detectar si un elemento es visible?",
    options: ["Fetch API", "Intersection Observer", "Canvas API", "Storage API"],
    answer: "Intersection Observer",
  },
  {
    question: "¿Qué atributo HTML5 activa Lazy Loading de forma nativa?",
    options: ['loading="eager"', 'defer="lazy"', 'loading="lazy"', 'async="true"'],
    answer: 'loading="lazy"',
  },
  {
    question: "¿Cuál es el principal beneficio de Lazy Loading?",
    options: [
      "Mejorar el SEO",
      "Reducir el tiempo de carga inicial de la página",
      "Comprimir las imágenes",
      "Aumentar la resolución de las imágenes",
    ],
    answer: "Reducir el tiempo de carga inicial de la página",
  },
  {
    question: "En el componente LazyImage, ¿qué hook de React gestiona si la imagen es visible?",
    options: ["useContext", "useReducer", "useState", "useMemo"],
    answer: "useState",
  },
];

const TestEjercicio2 = () => {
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
      <h2 className="text-2xl font-bold mb-4">Test de Lazy Loading</h2>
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

export default TestEjercicio2;
