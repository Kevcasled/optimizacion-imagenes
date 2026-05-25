const FigmaComponent = () => {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* SVG design exported from Stitch */}
      <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700">
        <img
          src="/componente.svg"
          alt="Diseño exportado de Stitch"
          className="w-full h-auto block"
        />
      </div>

      {/* Explanation card */}
      <div className="w-full max-w-sm bg-gray-50 dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 dark:text-blue-400">
            Diseño exportado
          </span>
        </div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
          Stitch → React
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Diseño generado con Stitch (Google AI) y exportado como SVG para
          integrarlo como componente React reutilizable.
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-medium">
            SVG
          </span>
          <span className="px-2 py-1 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 font-medium">
            Stitch AI
          </span>
          <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 font-medium">
            React
          </span>
        </div>
      </div>
    </div>
  );
};

export default FigmaComponent;
