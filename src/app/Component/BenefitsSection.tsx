"use client";
import React from "react";
import Image from "next/image";

const benefits = [
  {
    icon: "/images/daily-schedule.svg",
    title: "Daily Routine Guidance",
    desc: "Stay disciplined and consistent.",
  },
  {
    icon: "/images/tips-tricks.svg",
    title: "Tips & Tricks from Toppers",
    desc: "Learn what actually works in the exam.",
  },
  {
    icon: "/images/interactive.svg",
    title: "Interactive Sessions",
    desc: "Insights on exam patterns and preparation hacks.",
  },
  {
    icon: "/images/one-one-one-3.svg",
    title: "Dedicated One-on-One Mentorship",
    desc: "Personalized support at every step.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-10 md:py-16 bg-white overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 lg:px-16">
        {/* ✅ Left Image Section */}
        <div className="relative flex justify-center items-center mb-10 md:mb-0 w-full md:w-1/2">
          {/* Blue Circle Behind Image */}
          <div className="absolute bg-[#0268B6] rounded-full w-[180px] h-[180px] sm:w-[250px] sm:h-[250px] md:w-[320px] md:h-[320px] lg:w-[400px] lg:h-[400px] z-0 opacity-90"></div>

          {/* Student Image */}
          <Image
            src="/images/indian-student-web.webp"
            alt="Student"
            width={520}
            height={520}
            className="relative z-10 object-contain w-[260px] sm:w-[320px] md:w-[380px] lg:w-[480px]"
          />
        </div>

        {/* ✅ Right Content Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-10 leading-tight">
            Exclusive{" "}
            <span className="text-green-600 hover:text-blue-600 transform duration-500">JEET </span>
            <span className="text-blue-600">SARTHI</span>
            <span className="block">Benefits</span>
          </h1>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-10 mb-10">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex flex-col items-center md:items-start text-center md:text-left"
              >
                <Image
                  src={benefit.icon}
                  alt={benefit.title}
                  width={60}
                  height={60}
                  className="mb-3"
                />
                <h4 className="font-semibold text-gray-800 text-lg">
                  {benefit.title}
                </h4>
                <p className="text-gray-600 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-md shadow-md hover:bg-green-600 transition-colors duration-500 cursor-pointer">
            Enroll For Mentorship
          </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
