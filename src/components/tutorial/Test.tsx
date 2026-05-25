import { useState, useMemo } from "react";

const allQuestions = [
  // Ejercicio 1
  {
    question: "¿Cuál de estos formatos soporta transparencia?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "PNG",
  },
  {
    question: "¿Qué formato ofrece la mejor compresión con calidad visual moderna?",
    options: ["PNG", "JPEG", "WebP", "BMP"],
    answer: "WebP",
  },
  {
    question: "¿Qué herramienta permite convertir imágenes a WebP online?",
    options: ["Photoshop", "Squoosh", "MS Paint", "Notepad"],
    answer: "Squoosh",
  },
  {
    question: "¿Qué formato es ideal para iconos y gráficos escalables?",
    options: ["JPEG", "PNG", "SVG", "GIF"],
    answer: "SVG",
  },
  // Ejercicio 2
  {
    question: "¿Qué hace Lazy Loading?",
    options: [
      "Carga todas las imágenes",
      "Carga imágenes solo cuando son visibles",
      "Reduce la calidad",
      "Convierte a WebP",
    ],
    answer: "Carga imágenes solo cuando son visibles",
  },
  {
    question: "¿Qué API detecta si un elemento es visible en pantalla?",
    options: ["Fetch API", "Intersection Observer", "Canvas API", "Storage API"],
    answer: "Intersection Observer",
  },
  {
    question: "¿Qué atributo HTML5 activa Lazy Loading nativo?",
    options: ['loading="eager"', 'loading="lazy"', 'defer="lazy"', 'async="true"'],
    answer: 'loading="lazy"',
  },
  // Ejercicio 3
  {
    question: "¿Qué API permite manipular imágenes píxel a píxel?",
    options: ["WebGL", "Canvas API", "Intersection Observer", "Fetch API"],
    answer: "Canvas API",
  },
  {
    question: "¿Cuál método obtiene los datos de píxeles de un canvas?",
    options: ["getContext()", "getImageData()", "drawImage()", "setTimeout()"],
    answer: "getImageData()",
  },
  {
    question: "¿Cómo se aplica el filtro de inversión de colores?",
    options: [
      "data[i] = 0",
      "data[i] = 255 - data[i]",
      "data[i] = data[i] * 2",
      "data[i] = data[i] / 2",
    ],
    answer: "data[i] = 255 - data[i]",
  },
  // Ejercicio 4
  {
    question: "¿Qué formato es ideal para exportar iconos desde Figma?",
    options: ["JPEG", "PNG", "SVG", "BMP"],
    answer: "SVG",
  },
  {
    question: "¿Qué plugin exporta código JSX desde Figma?",
    options: ["TinyPNG", "Anima for Figma", "SVG Export", "Squoosh"],
    answer: "Anima for Figma",
  },
  {
    question: "¿Para qué sirve 'Tailwind CSS for Figma'?",
    options: [
      "Comprimir PNG",
      "Transformar diseños en clases Tailwind",
      "Exportar AVIF",
      "Crear animaciones",
    ],
    answer: "Transformar diseños en clases Tailwind",
  },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

const Test = () => {
  const questions = useMemo(() => shuffle(allQuestions), []);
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
    <div className="mt-8 border-t border-gray-200 pt-6">
      <h2 className="text-2xl font-bold mb-2">Test Final</h2>
      <p className="text-sm text-gray-500 mb-4">
        {questions.length} preguntas aleatorias de todos los ejercicios.
      </p>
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
                else if (opt === selectedAnswers[i])
                  cls += "bg-red-400 text-white border-red-400";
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
          Enviar respuestas
        </button>
      ) : (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded">
          <p className="text-xl font-bold">
            {correct} / {questions.length} correctas (
            {Math.round((correct / questions.length) * 100)}%)
          </p>
          <button
            onClick={() => {
              setSelectedAnswers(Array(questions.length).fill(""));
              setSubmitted(false);
            }}
            className="mt-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Repetir test
          </button>
        </div>
      )}
    </div>
  );
};

export default Test;
