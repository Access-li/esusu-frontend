"use client";

import { useState } from "react";
import * as XLSX from "xlsx";

export default function BulkAccounts() {
  const [uploadedCustomers, setUploadedCustomers] = useState([]);

  // ----------------------------------------------------------------------
  // 1. DOWNLOAD TEMPLATE
  // ----------------------------------------------------------------------
  const downloadTemplate = () => {
    const template = [
      {
        fullName: "",
        business: "",
        unique: "",
        mobile: "",
        email: "",
        openBalance: "",
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(template);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Template");

    XLSX.writeFile(workbook, "customer_bulk_template.xlsx");
  };

  // ----------------------------------------------------------------------
  // 2. UPLOAD THE FILLED SHEET
  // ----------------------------------------------------------------------
  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const binaryStr = event.target.result;
      const workbook = XLSX.read(binaryStr, { type: "binary" });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const data = XLSX.utils.sheet_to_json(sheet);

      setUploadedCustomers(data);
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="p-8 space-y-10 w-full font-poppins">
      <h2 className="text-2xl text-gray-800">Add Bulk Accounts</h2>

      {/* Upload + Download Buttons */}
      <div className="flex gap-6">

        <button
          onClick={downloadTemplate}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Download Sheet
        </button>

        <label className="bg-green-600 text-white px-5 py-3 rounded-lg cursor-pointer">
          Upload Sheet
          <input
            type="file"
            accept=".xlsx,.xls"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>

      {/* Uploaded preview */}
      <div>
        <h3 className="text-xl font-medium mt-8">Preview Uploaded Customers</h3>

        {uploadedCustomers.length === 0 ? (
          <p className="text-gray-500 mt-4">No file uploaded yet.</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-blue-100 text-gray-700">
                <tr>
                  <th className="p-2 border">Full Name</th>
                  <th className="p-2 border">Business</th>
                  <th className="p-2 border">Unique ID</th>
                  <th className="p-2 border">Phone</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Open Balance</th>
                </tr>
              </thead>

              <tbody>
                {uploadedCustomers.map((c, index) => (
                  <tr key={index} className="border text-sm">
                    <td className="p-2 border">{c.fullName}</td>
                    <td className="p-2 border">{c.business}</td>
                    <td className="p-2 border">{c.unique}</td>
                    <td className="p-2 border">{c.mobile}</td>
                    <td className="p-2 border">{c.email}</td>
                    <td className="p-2 border">{c.openBalance}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg">
              Register All Customers
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
