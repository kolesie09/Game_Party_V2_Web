import React from "react";

const NavItem = ({ children, active }) => (
  <a
    className={`flex items-center gap-3 px-4 py-2 rounded-md hover:bg-white/5 ${
      active ? "bg-white/5 font-semibold" : ""
    }`}
    href={children === "Dashboard" ? "/" : `/${children}`}
  >
    {children}
  </a>
);

export default function Sidebar() {
  return (
    <aside className="w-64 p-4 bg-linear-to-b from-slate-900 to-slate-800 text-white min-h-screen">
      <div className="mb-6 text-xl font-bold text-center ">Game Party</div>
      <nav className="flex flex-col gap-2">
        <NavItem>Dashboard</NavItem>
        <NavItem children>Gry</NavItem>
        <NavItem>Użytkownicy</NavItem>
        <NavItem>Ustawienia</NavItem>
      </nav>
      <div className="mt-auto pt-6 text-sm opacity-80">
        © {new Date().getFullYear()}
      </div>
    </aside>
  );
}
