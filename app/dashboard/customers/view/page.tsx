"use client";

import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function ViewCustomers() {
  // Leave empty – no customer shows unless added from form
  const [customers, setCustomers] = useState([]);

  const [sortType, setSortType] = useState("name");

  // Sorting (client-side only for now)
  const sortedCustomers = [...customers].sort((a, b) => {
    if (sortType === "name") return a.fullName.localeCompare(b.fullName);
    if (sortType === "account") return a.unique.localeCompare(b.unique);
    return 0;
  });

  return (
    <div className="p-8 space-y-8 w-full font-poppins">
      <h2 className="text-2xl text-gray-800">View Customers</h2>

      {/* Search + Sort + Export */}
      <div className="flex items-center justify-between w-full text-black">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search Customers"
          className="border rounded-lg px-4 py-2 w-60"
        />

        <div className="flex items-center gap-4">

          {/* Sort By */}
          <select
            className="border px-3 py-2 rounded-lg"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="name">Sort by: Name</option>
            <option value="account">Sort by: Account No</option>
          </select>

          {/* Export */}
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Export Data
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto w-full">
        <table className="w-full border">
          <thead className="bg-blue-100 text-gray-700">
            <tr>
              <th className="p-2 border">Account Name</th>
              <th className="p-2 border">Account No.</th>
              <th className="p-2 border">Phone No.</th>
              <th className="p-2 border">Balance</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {sortedCustomers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-6 text-gray-500">
                  No customers found. Add a customer to display them here.
                </td>
              </tr>
            ) : (
              sortedCustomers.map((c) => (
                <tr key={c.id} className="border">
                  <td className="p-2 border">{c.fullName}</td>
                  <td className="p-2 border">{c.unique}</td>
                  <td className="p-2 border">{c.mobile}</td>
                  <td className="p-2 border">{c.openBalance}</td>

                  <td className="p-2 border">
                    <div className="flex gap-3">
                      <Eye size={18} className="text-blue-600 cursor-pointer" />
                      <Pencil size={18} className="text-yellow-500 cursor-pointer" />
                      <Trash2 size={18} className="text-red-600 cursor-pointer" />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center pt-4">
        <span>
          Showing {customers.length === 0 ? 0 : 1} to {customers.length} entries
        </span>

        <div className="flex gap-2">
          <button className="border px-3 py-1 rounded text-black">Previous</button>
          <button className="bg-blue-600 text-white px-3 py-1 rounded">1</button>
          <button className="border px-3 py-1 rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
