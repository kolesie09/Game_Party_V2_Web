const levels = [
  "1 000 000",
  "500 000",
  "250 000",
  "125 000",
  "75 000",
  "40 000",
  "20 000",
  "10 000",
  "5 000",
  "2 000",
  "1 000",
  "500",
];

export default function Ladder({ aclevel }) {
  return (
    <section className="mt-8 text-center">
      <ul className="list-decimal list-inside space-y-2">
        {levels.map((amount, index) => (
          <li
            key={index}
            className={`text-lg ${
              index + 1 === aclevel ? "text-amber-500 font-bold" : ""
            } p-2 rounded`}
          >
            Poziom {index + 1}: {amount} PLN
          </li>
        ))}
      </ul>
    </section>
  );
}
