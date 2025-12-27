"use client";

import { useState } from "react";
import { Camera } from "lucide-react";

export default function CreateCustomerAccount() {
  const [autoAccountNumber] = useState(
    "ACC-" + Math.floor(100000 + Math.random() * 900000)
  );

  return (
    <div className="flex justify-center items-start p-10 w-full">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-4xl border border-gray-100 space-y-12">

        {/* ============================== */}
        {/*        HEADER SECTION          */}
        {/* ============================== */}

        <h2 className="text-2xl font-poppins text-gray-800">
          Please Fill Your Information
        </h2>

        {/* ============================== */}
        {/*      PASSPORT UPLOAD FIXED     */}
        {/* ============================== */}

        <div className="space-y-3">
          <label className="block text-gray-600 text-sm">Passport / Picture</label>

          <div className="flex flex-col items-center space-y-4 p-6 bg-gray-50 rounded-xl border border-gray-200 shadow-sm w-full max-w-xs">
            {/* Camera icon box */}
            <div className="w-32 h-32 bg-white rounded-xl flex items-center justify-center border border-gray-300">
              <Camera size={48} className="text-gray-500" />
            </div>

            <div className="flex flex-col w-full space-y-3">
              <button className="w-full py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
                Take Photo
              </button>

              <button className="w-full py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                Upload Photo
              </button>
            </div>
          </div>
        </div>

        {/* ============================== */}
        {/* SAVINGS PRODUCT + ACCOUNT TYPE */}
        {/* ============================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Product Name</label>
            <input className="w-full border rounded-lg px-4 py-3 text-gray-600 "/>
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Account Type</label>
            <select className="w-full border rounded-lg px-4 py-3 text-gray-600">
              <option>Individual</option>
              <option>Corporate</option>
            </select>
          </div>
        </div>

        {/* ============================== */}
        {/*         BVN + NIN              */}
        {/* ============================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">BVN (Optional)</label>
            <input className="w-full border rounded-lg px-4 py-3 text-gray-600" placeholder="e.g 123456789" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">NIN (Optional)</label>
            <input className="w-full border rounded-lg px-4 py-3 text-gray-600" placeholder="756387744" />
          </div>
        </div>

        {/* ============================== */}
        {/*   ACCOUNT NUMBER + SERIAL      */}
        {/* ============================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Account Number</label>
            <input
              value={autoAccountNumber}
              readOnly
              className="w-full border rounded-lg px-4 py-3 bg-gray-100 text-gray-600"
            />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Serial Number</label>
            <input
              className="w-full border rounded-lg px-4 py-3"
              placeholder="Enter Serial Number"
            />
          </div>
        </div>

        {/* SECTION 2 – PERSONAL INFO */}
        <h2 className="text-2xl font-semibold text-gray-800">Personal Information</h2>

        {/* Names */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">First Name</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Last Name</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Middle Name</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* DOB + ORIGIN + RESIDENCE STATE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Date of Birth</label>
            <input type="date" className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">State of Origin</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">State of Residence</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Residential Address</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Landmark</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* CONTACT SECTION */}
        <h2 className="text-2xl font-semibold text-gray-800">Contact Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Phone Number</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Email Address</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* OFFICE INFO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Office Address</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Office Landmark</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Office State</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* NEXT OF KIN */}
        <h2 className="text-2xl font-semibold text-gray-800">Next of Kin</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Full Name</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Address</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Phone Number</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* ASSIGNED STAFF */}
        <div>
          <label className="block text-gray-600 text-sm mb-2">Assigned Staff</label>
          <input className="w-full border rounded-lg px-4 py-3" />
        </div>

        {/* LOGIN SECTION */}
        <h2 className="text-2xl font-semibold text-gray-800">Login & Security</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">OTP (Enable Withdrawal)</label>
            <select className="w-full border rounded-lg px-4 py-3">
              <option>Enabled</option>
              <option>Disabled</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Username</label>
            <input className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">Password</label>
            <input type="password" className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* ATTACHMENTS */}
        <h3 className="text-lg font-semibold text-gray-700">Attachments</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Signature</label>
            <input type="file" className="w-full border rounded-lg px-4 py-3" />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-2">NIN Document</label>
            <input type="file" className="w-full border rounded-lg px-4 py-3" />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end">
          <button className="px-10 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold">
            Create Account
          </button>
        </div>

      </div>
    </div>
  );
}
