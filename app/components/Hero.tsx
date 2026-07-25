"use client";

type HeroProps = {
  onStart: () => void;
};

export default function Hero({ onStart }: HeroProps) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-4xl w-full">
      <h1 className="text-6xl font-extrabold text-center text-gray-900">
        CV Generator AI
      </h1>

      <p className="text-center text-gray-600 text-xl mt-6">
        Crea un currículum profesional en menos de un minuto utilizando
        Inteligencia Artificial.
      </p>

      <div className="flex justify-center mt-10">
        <button
          onClick={onStart}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xl px-10 py-4 rounded-xl font-bold transition"
        >
          Crear mi CV Gratis
        </button>
      </div>
    </div>
  );
}