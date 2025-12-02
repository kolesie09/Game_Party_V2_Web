import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="p-4 bg-slate-900 text-white flex gap-3">
      <Link to="/" className="px-3 py-2 rounded hover:bg-white/5">
        Dashboard
      </Link>
      <Link to="/game" className="px-3 py-2 rounded hover:bg-white/5">
        Gra
      </Link>
    </nav>
  );
}
