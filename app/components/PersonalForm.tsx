"use client";

import { useState } from "react";

type PersonalFormProps = {
  onNext: () => void;
};

export default function PersonalForm({ onNext }: PersonalFormProps) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-5xl w-full border border-gray-200">

      <h2 className="text-4xl font-bold text-black mb-10">
        Datos personales
      </h2>

      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-semibold text-black">
            Nombre completo
          </label>

          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-black">
            Correo electrónico
          </label>

          <input
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-black">
            Teléfono
          </label>

          <input
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-black">
            Ciudad
          </label>

          <input
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            className="w-full border rounded-xl p-4 text-black"
          />
        </div>

      </div>

      <div className="mt-10 p-5 bg-gray-100 rounded-xl text-black">

        <h3 className="font-bold mb-4">
          Vista previa
        </h3>

        <p><strong>Nombre:</strong> {nombre}</p>

        <p><strong>Correo:</strong> {correo}</p>

        <p><strong>Teléfono:</strong> {telefono}</p>

        <p><strong>Ciudad:</strong> {ciudad}</p>

      </div>
<div className="flex justify-end mt-8">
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