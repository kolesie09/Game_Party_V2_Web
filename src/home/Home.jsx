import React from "react";
import StatsCard from "../dashboard/components/StatsCard.jsx";
const stats = [
  { title: "Nowi użytkownicy", value: "1,234", delta: "+12%" },
  { title: "Rozpoczęte gry", value: "3,456", delta: "+4%" },
  { title: "Zwycięzcy", value: "98", delta: "-2%" },
  { title: "Średni czas gry", value: "12m", delta: "+1%" },
];
export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page!</h1>
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatsCard key={i} {...s} />
        ))}
      </section>
    </div>
  );
}
