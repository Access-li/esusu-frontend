"use client";

import { useState } from "react";
import { Home, Users, DollarSign, Calendar, FileText, Settings, ChevronDown } from "lucide-react";

type SidebarProps = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function Sidebar({ open, setOpen }: SidebarProps) {

  const [customerOpen, setCustomerOpen] = useState(false);
const [activeMenu, setActiveMenu] = useState(""); // to track active item



  return (
    <div className={`h-screen ${open ? "w-64" : "w-20"} bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 fixed`}>
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <h1 className={`text-xl font-bold ${!open && "hidden"}`}>Company Name</h1>
        <button onClick={() => setOpen(!open)} className="text-gray-400 hover:text-white">
          ☰
        </button>
      </div>

      <nav className="mt-6 space-y-3">
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <Home size={18}/> {open && "Home Branch"}
        </a>
        {/* CUSTOMER MANAGER DROPDOWN */}
<div>
  {/* MAIN BUTTON */}
  <button
    onClick={() => {
      setCustomerOpen(!customerOpen);
      setActiveMenu("customers");
    }}
    className={`w-full flex items-center justify-between px-4 py-2 text-sm
      hover:bg-slate-700 transition
      ${activeMenu === "customers" ? "border-l-4 border-blue-500 bg-slate-800" : "border-l-4 border-transparent"}
    `}
  >
    <div className="flex items-center gap-3">
      <Users size={18} />
      {open && "Customer Manager"}
    </div>

    {/* arrow */}
    {open && (
      <span className="text-xs">{customerOpen ? "▼" : "▶"}</span>
    )}
  </button>

  {/* SUBMENU */}
  {customerOpen && open && (
    <div className="ml-10 mt-1 flex flex-col text-sm text-slate-300">
    

      <a href="/dashboard/customers" className="py-1 flex items-center gap-2 hover:text-white">
        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
        Add individual  ledger account 
      </a>

      <a href="/dashboard/customers/view" className="py-1 flex items-center gap-2 hover:text-white">
        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
       Add bulk Account creation 
      </a>

        <a href="#" className="py-1 flex items-center gap-2 hover:text-white">
        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
        View Customers
      </a>

    </div>
  )}
</div>

<nav className="mt-6 space-y-3">
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <Home size={18}/> {open && "Branch Manager"}
        </a>

        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <DollarSign size={18}/> {open && "Loans"}
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <Calendar size={18}/> {open && "Calendar"}
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <FileText size={18}/> {open && "Reports"}
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-700">
          <Settings size={18}/> {open && "Settings"}
        </a>
      </nav>
    </div>
  );
}
