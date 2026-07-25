"use client";

type ExperienceFormProps = {
  onBack: () => void;
  onNext: () => void;
};

export default function ExperienceForm({
  onBack,
  onNext,
}: ExperienceFormProps) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-5xl w-full border border-gray-200">

      <h2 className="text-4xl font-bold text-black mb-10">
        Experiencia laboral
      </h2>

      <div className="space-y-6">

        <div>
          <label className="block mb-2 font-semibold text-black">
            Empresa
          </label>

          <input
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-black">
            Puesto
          </label>

          <input
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-black">
            Descripción
          </label>

          <textarea
            rows={5}
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

      </div>

      <div className="flex justify-between mt-10">

        <button
          onClick={onBack}
          className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-4 rounded-xl font-bold"
        >
          ← Atrás
        </button>

        <button
          onClick={onNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold"
        >
          Continuar →
        </button>

      </div>

    </div>
  );
}