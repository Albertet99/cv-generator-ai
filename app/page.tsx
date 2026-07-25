"use client";

import { useState } from "react";
import Hero from "./components/Hero";
import PersonalForm from "./components/PersonalForm";
import ExperienceForm from "./components/ExperienceForm";

export default function Home() {
  const [pantalla, setPantalla] = useState<"inicio" | "personal" | "experiencia">("inicio");

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">

        {pantalla !== "inicio" && (
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`bg-blue-600 h-3 rounded-full transition-all ${
                  pantalla === "personal" ? "w-1/2" : "w-full"
                }`}
              ></div>
            </div>

            <p className="text-center text-gray-700 mt-2 font-semibold">
              {pantalla === "personal" ? "Paso 1 de 2" : "Paso 2 de 2"}
            </p>
          </div>
        )}

        {pantalla === "inicio" && (
          <Hero onStart={() => setPantalla("personal")} />
        )}

        {pantalla === "personal" && (
          <>
            <button
              onClick={() => setPantalla("inicio")}
              className="mb-6 bg-gray-700 hover:bg-gray-800 text-white px-6 py-3 rounded-xl"
            >
              ← Volver al inicio
            </button>

            <PersonalForm onNext={() => setPantalla("experiencia")} />
          </>
        )}

        {pantalla === "experiencia" && (
          <ExperienceForm
            onBack={() => setPantalla("personal")}
            onNext={() => alert("¡Perfecto! El siguiente paso será Educación.")}
          />
        )}

      </div>
    </main>
  );
}