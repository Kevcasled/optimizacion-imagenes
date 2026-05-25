import { Link } from "react-router-dom";

const EjercicioCard = ({
  id,
  title,
  path,
  description,
}: {
  id: number;
  title: string;
  path: string;
  description: string;
}) => {
  return (
    <div className="p-4 border rounded-lg shadow-md bg-white hover:shadow-lg transition-shadow">
      <span className="text-xs font-bold text-blue-500 uppercase">Ejercicio {id}</span>
      <h3 className="text-lg font-semibold mt-1">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
      <Link
        to={path}
        className="mt-3 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm"
      >
        Ver Ejercicio
      </Link>
    </div>
  );
};

export default EjercicioCard;
