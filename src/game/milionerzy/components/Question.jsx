import React from "react";

export default function Question({ question, options = [], onAnswer }) {
  // options ma domyślnie pustą tablicę, więc .map nie wyrzuci błędu
  return (
    <section className="mt-8 text-center max-w-2xl mx-auto">
      <div className="bg-slate-800 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-6">
          {question?.question ?? "Brak pytania"}
        </h2>
        <ul className="space-y-3">
          {options.map((option, index) => (
            <li key={index}>
              <button
                onClick={() => onAnswer && onAnswer(option)}
                className="w-full text-left bg-slate-700 hover:bg-slate-600 p-4 rounded cursor-pointer transition"
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
