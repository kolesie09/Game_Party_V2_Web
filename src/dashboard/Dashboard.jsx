import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

export default function Dashboard() {
  return (
    <div className="min-h-screen w-screen flex bg-slate-950 text-white">
      <Sidebar />
      <main className="flex-1 p-6 space-y-6">
        <Header />
        <main className="p-6 flex-1">
          <section className=" gap-4">
            <Outlet />
          </section>
        </main>
      </main>
    </div>
  );
}
