import React from "react";

export default function Header({ title = "Dashboard" }) {
  return (
    <header className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="flex items-center gap-3">
        <input
          className="bg-white/5 border border-white/10 text-sm rounded-md px-3 py-2 placeholder:text-gray-400"
          placeholder="Szukaj..."
        />
        <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
          U
        </div>
      </div>
    </header>
  );
}
