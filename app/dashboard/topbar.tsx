"use client";

import { Bell, User, Menu } from "lucide-react";

type TopbarProps = {
  open: boolean;
  setOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
};

export default function Topbar({ open, setOpen }: TopbarProps) {
  return (
    <div className="flex justify-between items-center bg-white shadow-md px-6 py-3 sticky top-0 z-10">
      
      {/* LEFT SIDE WITH TOGGLE BUTTON */}
      <div className="flex items-center gap-3">
       {/*  <button
          onClick={() => setOpen((prev) => !prev)}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <Menu className="text-gray-700" />
        </button>  */}

        <h2 className="font-semibold text-gray-700">Dashboard Overview</h2>
      </div>

      {/* RIGHT SIDE ICONS */}
      <div className="flex items-center gap-5">
        <Bell className="text-gray-500" />
        <div className="flex items-center gap-2">
          <User className="text-gray-600" />
          <span className="font-medium text-gray-600">Joshua Eviokpere</span>
        </div>
      </div>
    </div>
  );
}
