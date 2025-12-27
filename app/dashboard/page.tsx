"use client";

import { useState } from "react";


export default function DashboardPage() {
  // You can hardcode or later pass data via props
  const [user] = useState({ email: "frontend@luysaccess.com" });

  // --- dashboard stats cards ---
  const cards = [
    { title: "Borrowers", value: "0", color: "bg-blue-500" },
    { title: "Principal Released", value: "₦0", color: "bg-green-500" },
    { title: "Collections incl. Fees", value: "₦0", color: "bg-teal-500" },
    { title: "New Borrowers", value: "0", color: "bg-purple-500" },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Welcome, {user.email}</p>
        </div>
        
      </div>

      {/* cards section */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl shadow-md text-white ${card.color}`}
          >
            <h3 className="text-lg font-semibold">{card.title}</h3>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
