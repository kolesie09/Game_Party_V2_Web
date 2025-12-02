import React from "react";

export default function StatsCard({ title, value, delta }) {
  const deltaClass =
    delta && delta.startsWith("+") ? "text-emerald-400" : "text-rose-400";
  return (
    <div className="p-4 bg-white/5 rounded-lg">
      <div className="text-sm text-gray-300">{title}</div>
      <div className="mt-2 flex items-baseline justify-between">
        <div className="text-2xl font-semibold">{value}</div>
        {delta && <div className={`text-sm ${deltaClass}`}>{delta}</div>}
      </div>
    </div>
  );
}
