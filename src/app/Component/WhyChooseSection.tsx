"use client";

import Image from "next/image";

export default function WhyChooseSection() {
  const features = [
    {
      title: "One-on-One Guidance",
      description: "Personalized strategies by top-ranking mentors.",
      icon: "/images/job-interview.png",
    },
    {
      title: "Mock Tests & Feedback",
      description: "Real exam simulation + analysis = higher scores.",
      icon: "/images/onboarding.svg",
    },
    {
      title: "Constant Doubt Support",
      description: "Get answers instantly from your junior mentor.",
      icon: "/images/Iconos gratuitos de Pregunta diseñados por Freepik.jpg",
    },
    {
      title: "Progress Tracking",
      description:
        "Regular reviews with your senior mentor keep you aligned.",
      icon: "/images/Learning-Growth-1-150x150.png",
    },
    {
      title: "Time Mastery",
      description: "Practice managing every second in the exam hall.",
      icon: "/images/20277182_ffd33931-164d-4df9-8c3b-4680050a1f24_lg.avif",
    },
    {
      title: "Stress-Free Prep",
      description: "Build confidence and mental resilience for exam day.",
      icon: "/images/76SQwuntitleddesign21.png",
    },
    {
      title: "Dual Support System",
      description:
        "Senior mentor sets your roadmap, junior mentor ensures you follow it daily.",
      icon: "/images/support-icon.svg",
    },
    {
      title: "Proven Shortcuts & Techniques",
      description: "Learn to solve smarter, faster, and with accuracy.",
      icon: "/images/4447946.png",
    },
    {
      title: "Notes & Resources",
      description: "Expert-curated, precise, and effective study material.",
      icon: "/images/notepad_14558184.png",
    },
  ];

  return (
    <section className="py-20 bg-white text-center">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        <span>Why Choose</span>
        <span className="block mt-2 text-blue-700">
          JEET <span className="text-green-500 hover:text-blue-600 transform duration-500">SARTHI</span> Mentorship?
        </span>
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10 px-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-5 border rounded-lg shadow-sm hover:shadow-md transition bg-white"
          >
            <div className="group flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow transition">
              <Image
                src={feature.icon}
                alt={feature.title}
                width={50}
                height={50}
                className="object-contain transition-transform duration-300 group-hover:scale-90 hover:cursor-pointer"
              />
            </div>

            <div className="text-left">
              <h3 className="font-semibold text-gray-800 mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-12">
        <button className="bg-blue-700 text-white font-semibold px-6 py-3 rounded-md hover:bg-green-600 transition duration-500 hover:cursor-pointer">
          Enroll For Mentorship
        </button>
      </div>
    </section>
  );
}
