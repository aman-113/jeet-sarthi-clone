"use client";
import React from "react";

const SuccessFormSection = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-20 sm:px-20"
      style={{ backgroundImage: "url('/images/insian-student-web-3-scaled.webp')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-900/70"></div>

      <div className="relative container mx-auto px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">
          Start Your Success Journey With{" "}
          <span className="text-green-400 hover:text-white transform duration-500">JEET SARTHI</span>
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-transparent text-white">
          {/* Name */}
          <div>
            <label className="font-semibold">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>

          {/* Phone Number */}
          <div className="relative">
            <label className="font-semibold">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              placeholder="+91"
              className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
            <button
              type="button"
              className="absolute right-3 bottom-2 text-red-500 text-sm hover:text-red-600"
            >
              Send OTP
            </button>
          </div>

          {/* Student Class */}
          <div>
            <label className="font-semibold">
              Student Class <span className="text-red-500">*</span>
            </label>
            <select className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none">
              <option>Dropper</option>
              <option>12th Appearing</option>
              <option>11th Student</option>
            </select>
          </div>

          {/* Exam Type */}
          <div>
            <label className="font-semibold">
              Exam Type <span className="text-red-500">*</span>
            </label>
            <select className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none">
              <option>NEET</option>
              <option>JEE</option>
              <option>CUET</option>
            </select>
          </div>

          {/* City */}
          <div>
            <label className="font-semibold">City</label>
            <input
              type="text"
              placeholder="City"
              className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>

          {/* Help */}
          <div className="md:col-span-2">
            <label className="font-semibold">How Can We Help?</label>
            <select className="w-full mt-1 p-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none">
              <option>Backlog Management</option>
              <option>Time Table Guidance</option>
              <option>Doubt Solving</option>
              <option>Mentorship Plan</option>
            </select>
          </div>

          {/* Button */}
          <div className="md:col-span-2 flex justify-center">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 transition-all text-white font-semibold px-10 py-3 rounded-md w-full md:w-1/2 hover:cursor-pointer"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SuccessFormSection;
