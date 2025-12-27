"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";



export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex">
      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* MAIN CONTENT */}
      <div
        className={`
          min-h-screen flex-1 bg-slate-50 transition-all duration-300
          ${open ? "ml-64" : "ml-20"}
        `}
      >
        <Topbar open={open} setOpen={setOpen} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
