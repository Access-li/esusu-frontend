"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      setLoading(false);
      return;
    }

    // Simulate login delay
    setTimeout(() => {
      if (email === "admin@example.com" && password === "1234") {

        // Save a demo session
        if (remember) {
          localStorage.setItem("demo_user", JSON.stringify({ email }));
        }

        router.push("/dashboard");
      } else {
        setError("Invalid credentials (demo only)");
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-pink-100 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1500&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-white/50 backdrop-blur-xl"></div>

      <div className="relative z-10 bg-white/30 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-2xl p-8 w-full max-w-sm text-center">
        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-4 bg-teal-600 rounded-full flex items-center justify-center text-white text-3xl">
          <i className="fas fa-user"></i>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Log In</h2>

        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <i className="fas fa-envelope absolute left-3 top-3 text-gray-400"></i>
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <i className="fas fa-lock absolute left-3 top-3 text-gray-400"></i>
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="w-4 h-4"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <a href="#" className="hover:text-teal-600">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-semibold transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-sm text-gray-700 mt-4">
            Don’t have an account?{" "}
            <a href="#" className="text-teal-600 font-medium hover:underline">
              Register here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
