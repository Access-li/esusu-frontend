"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Users,
  CreditCard,
  Lock,
  Briefcase,
  BarChart,
  Database,
  Cog,
  Mail,
  BarChart3,
  Shield,
  Building2,
  Calculator,
  Network,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  // rotating words for intro section
  const words = [
    "cooperative banking",
    "microfinance banking",
    "agency banking",
    "thrift & credit banking",
  ];
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  const [step, setStep] = useState(1);
const [formData, setFormData] = useState({
  fullName: "",
  businessName: "",
  institutionType: "",
  phone: "",
  address: "",
  smsId: "",
  termsAccepted: false,
});

const nextStep = () => setStep((prev) => Math.min(prev + 1, 7));
const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
};

const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Form Submitted:", formData);
  setIsSignupOpen(false);
  setStep(1);
};


  return (
    <div className="min-h-screen flex flex-col">
      <main id="top" className="flex-grow flex flex-col">
        {/* NAVBAR */}
        <nav className="w-full flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
          {/* Logo only */}
          <div className="flex items-center space-x-2">
            <Image
              src="/luys-access-logo.jpg.jpg"
              alt="LUYS ACCESS Logo"
              width={200}
              height={50}
              priority
            />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="text-blue-900 hover:text-orange-600">
              ABOUT
            </Link>
            <Link
              href="/features"
              className="text-blue-900 hover:text-orange-600"
            >
              FEATURES
            </Link>
            <Link
              href="/career"
              className="text-blue-900 hover:text-orange-600"
            >
              CAREER
            </Link>
            <Link
              href="/signup"
              className="text-blue-900 hover:text-orange-600"
            >
              SIGNUP
            </Link>
            {/* Search icon */}
            <Search className="w-5 h-5 cursor-pointer text-orange-600 hover:text-blue-700" />
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            {isOpen ? (
              <X
                className="w-8 h-8 cursor-pointer text-blue-900"
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <Menu
                className="w-8 h-8 cursor-pointer text-blue-900"
                onClick={() => setIsOpen(true)}
              />
            )}
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg flex flex-col items-start px-6 py-4 space-y-4 absolute top-16 right-4 rounded-lg z-50">
            <Link
              href="/about"
              className="text-blue-900 hover:text-orange-600"
              onClick={() => setIsOpen(false)}
            >
              ABOUT
            </Link>
            <Link
              href="/features"
              className="text-blue-900 hover:text-orange-600"
              onClick={() => setIsOpen(false)}
            >
              FEATURES
            </Link>
            <Link
              href="/career"
              className="text-blue-900 hover:text-orange-600"
              onClick={() => setIsOpen(false)}
            >
              CAREER
            </Link>
            <Link
              href="/signup"
              className="text-blue-900 hover:text-orange-600"
              onClick={() => setIsOpen(false)}
            >
              SIGNUP
            </Link>
            <Search className="w-5 h-5 cursor-pointer text-orange-600 hover:text-blue-700" />
          </div>
        )}

        {/* HERO SECTION */}
        <section className="relative flex-grow flex flex-col items-center justify-center text-center px-6 py-20">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
          >
            <source src="/hero-bg-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>

          {/* Foreground content */}
          <div className="relative z-20 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Expanding Digital Financial Participation
            </h1>
            <p className="text-lg md:text-xl mb-8">
              An IT Solutions Company Tailored To Automate & Digitalize Day to
              Day Operations
            </p>
           <div className="flex justify-center gap-4">
  <button
    onClick={() => setIsSignupOpen(true)}
    className="bg-orange-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
  >
    Get Started
  </button>
            </div>
          </div>
        </section>

        {/* INTRODUCING ACCESSLITE SECTION */}
        <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-white">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-3xl font-bold text-gray-900">
              Introducing Accesslite
            </h2>
            <p className="mt-4 text-lg text-gray-700">
              Explore Accesslite to digitize all your thrift operations and
              empower your community with modern financial tools.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-block px-6 py-3 bg-orange-700 text-white rounded-lg shadow hover:bg-blue-800 transition"
            >
              Get Started
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <Image
              src="/electronicesusu_platform.png"
              alt="Accesslite Platform"
              width={500}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </section>

        {/* Video Tutorial Section */}
        <section className="relative z-20 py-16 bg-[#001a33]">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Watch How AccessLite Works
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              A simple guide to help you get started with AccessLite quickly and
              easily.
            </p>
            <div className="aspect-w-16 aspect-h-9 w-full max-w-4xl mx-auto shadow-lg rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/nUHIENT7heU"
                title="AccessLite Tutorial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-gray-100 py-20 text-center">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-blue-700">
              A multi-channel digital finance management platform
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              Explore AccessLite to digitize all your thrift operations.
            </p>

            {/* Feature Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <Users className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Personal and Group Contributions
                </p>
              </div>
              <div>
                <CreditCard className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Savings and Loan Management
                </p>
              </div>
              <div>
                <Briefcase className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Cloud Based, User-Friendly & Low Cost
                </p>
              </div>
              <div>
                <Mail className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Instant SMS & Email Alerts
                </p>
              </div>
              <div>
                <BarChart3 className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Automated Field Operations
                </p>
              </div>
              <div>
                <Shield className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Access & Permission Management
                </p>
              </div>
              <div>
                <Building2 className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Branch & Employee Management
                </p>
              </div>
              <div>
                <Calculator className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Integrated Accounting System
                </p>
              </div>
              <div>
                <Network className="w-12 h-12 mx-auto text-blue-600" />
                <p className="mt-4 font-medium text-blue-900">
                  Open API for Digital Services
                </p>
              </div>
            </div>

            {/* Button */}
            <div className="mt-12">
              <Link
                href="#signup"
                className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </section>

<a
  href="https://wa.me/2348012345678?text=Hi,%20I%20want%20to%20inquire"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center animate-pulse-bounce"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 448 512"
    className="w-6 h-6"
    fill="currentColor"
  >
    <path d="M380.9 97.1C339-2.9 213.6-32 119.3 22.6c-94.3 54.7-124.2 179-69.6 273.3L7.4 504.1c-2.8 11.5 8 22.2 19.5 19.5l111.8-22.7c28.5 15.6 60.7 23.8 93.2 23.8 126.8 0 229.6-102.8 229.6-229.6 0-59.7-23.4-115.8-65.1-157.5zm-155 296c-27.3 0-54.1-7.3-77.3-21.2l-5.5-3.3-66.3 13.4 13.9-64.7-3.6-5.9c-13.8-22.4-21-48.1-21-74.3 0-80.6 65.6-146.2 146.2-146.2 39 0 75.7 15.2 103.3 42.8 27.6 27.6 42.8 64.3 42.8 103.3 0 80.6-65.6 146.1-146.5 146.1zm82.6-110.4c-4.5-2.2-26.5-13.1-30.6-14.6-4.1-1.5-7.1-2.2-10.2 2.2s-11.7 14.6-14.3 17.7c-2.6 3-5.3 3.4-9.8 1.1-26.5-13.3-43.8-23.8-61.1-54.1-4.6-7.9 4.6-7.3 13.3-24.4 1.5-3 0.8-5.6-0.4-7.8s-10.2-24.7-13.9-33.9c-3.6-8.6-7.3-7.4-10.2-7.5-2.6-.1-5.6-.1-8.6-.1s-7.8 1.1-11.9 5.6c-4.1 4.5-15.6 15.3-15.6 37.4s16 43.4 18.3 46.4c2.2 3 31.5 48.2 76.4 67.6 10.7 4.6 19.1 7.3 25.6 9.3 10.8 3.4 20.6 2.9 28.4 1.7 8.7-1.3 26.5-10.8 30.3-21.3 3.8-10.4 3.8-19.3 2.6-21.3-1.2-1.9-4.1-3-8.6-5.2z" />
  </svg>
</a>


      </main>

{/* Footer */}
<footer className="bg-[#001a33] text-white py-12 relative">
  <div className="max-w-7xl mx-auto px-6 text-center">
    {/* Social Icons */}
    <div className="flex justify-center space-x-6 mb-6">
      <a
        href="#"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        <i className="fab fa-facebook-f"></i>
      </a>
      <a
        href="#"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        <i className="fab fa-twitter"></i>
      </a>
      <a
        href="#"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        <i className="fab fa-linkedin-in"></i>
      </a>
      <a
        href="#"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        <i className="fab fa-youtube"></i>
      </a>
      <a
        href="#"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
      >
        <i className="fab fa-instagram"></i>
      </a>
    </div>

    {/* Contact Info */}
    <p className="mb-2 font-semibold">
      +2348034185597 | +2347067032355 | admin@luysaccess
    </p>
    <p className="mb-4 font-bold">
      Asaba, Delta state, Nigeria.
    </p>

    {/* Copyright */}
    <p className="text-sm text-gray-300">
      Copyright © {new Date().getFullYear()} Luys Access. All Rights
      Reserved.
    </p>
  </div>

  {/* Logo at the corner */}
  <div className="absolute bottom-6 left-6">
    <img
      src="/luys-access-logo.jpg.jpg"
      alt="AccessLite Logo"
      className="w-50 h-10"
    />
  </div>

  {/* Back to Top Arrow */}
  <a
    href="#top"
    className="absolute bottom-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-6 h-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 15l7-7 7 7"
      />
    </svg>
  </a>

   {/* signup pop up */}

{isSignupOpen && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 overflow-y-auto">
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-5xl relative flex flex-col md:flex-row overflow-hidden animate-popup">

      {/* Left Side (Form) */}
      <div className="w-full md:w-1/2 bg-white p-6 rounded-lg md:rounded-r-none overflow-y-auto max-h-[90vh]">
        <button
          onClick={() => setIsSignupOpen(false)}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-800"
        >
          ✕
        </button>
        
        <img src="/luys-access-logo.jpg.jpg" alt="Logo" className="w-32 mb-6" />

        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Setup your COOPERATIVE, MINI-BANK, THRIFT BUSINESS on AccessLite
        </h2>

        <form className="space-y-4 text-gray-700">
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Business Name</label>
            <input
              type="text"
              placeholder="Enter business name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Institution Type</label>
            <input
              type="text"
              placeholder="e.g. Cooperative, Thrift, Bank"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Address</label>
            <input
              type="text"
              placeholder="Enter address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Licence Number</label>
            <input
              type="text"
              placeholder="e.g. 12454646"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Official Email Address</label>
            <input
              type="email"
              placeholder="Enter official email address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Preferred Username</label>
            <input
              type="text"
              placeholder="Choose a username"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">NIN</label>
            <input
              type="text"
              placeholder="Enter NIN"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">BVN</label>
            <input
              type="text"
              placeholder="Enter BVN"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          {/* Upload Passport Photo */}
          <div>
            <label className="block mb-1 font-medium">Upload Passport Photo</label>
            <div className="flex space-x-3">
              <label className="flex-1 bg-gray-100 hover:bg-gray-200 text-center py-2 rounded-lg cursor-pointer">
                Upload from Device
                <input type="file" accept="image/*" className="hidden" />
              </label>
              <label className="flex-1 bg-gray-100 hover:bg-gray-200 text-center py-2 rounded-lg cursor-pointer">
                Take Photo
                <input type="file" accept="image/*" capture="environment" className="hidden" />
              </label>
            </div>
          </div>

          {/* Upload Business Certificate */}
          <div>
            <label className="block mb-1 font-medium">Upload Business Certificate</label>
            <input
              type="file"
              accept="application/pdf,image/*"
              className="w-full text-sm border border-gray-300 rounded-lg cursor-pointer focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">RC No</label>
            <input
              type="text"
              placeholder="Enter RC Number"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="terms" className="w-4 h-4" />
            <label htmlFor="terms" className="text-sm">
              I accept the <a href="#" className="text-orange-600 underline">terms and conditions</a>.
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg font-semibold"
          >
            Create Account
          </button>

          <p className="text-center text-sm mt-3 text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-orange-600 hover:underline">Log in</a>
          </p>
        </form>
      </div>

      {/* Right Side (Blurred Glass Section) */}
      <div
        className="hidden md:flex md:w-1/2 bg-cover bg-center relative items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80')",
        }}
      >
        {/* Frosted Overlay */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-3xl border-l border-white/30"></div>

        {/* Text Content */}
        <div className="relative z-10 p-8 text-center">
          <h3 className="text-3xl font-bold mb-4 drop-shadow-lg">AccessLite</h3>
          <p className="text-lg font-medium drop-shadow-md">
            Empowering your financial ecosystem with speed, trust, and simplicity.
          </p>
        </div>
      </div>
    </div>
  </div>
)}




</footer>

    </div>
  );
}
