"use client";
import React from "react";
import Image from "next/image";

const steps = [
    {
        title: "Onboarding",
        desc: "Understand your goals & challenges.",
        color: "text-green-600",
        icon: "/images/onboarding.svg",
        position: "top",
    },
    {
        title: "Personal Roadmap",
        desc: "Senior mentor sets your plan.",
        color: "text-pink-500",
        icon: "/images/roadmap.svg",
        position: "bottom",
    },
    {
        title: "Daily Support",
        desc: "Junior mentor checks in regularly.",
        color: "text-blue-500",
        icon: "/images/review.svg",
        position: "top",
    },
    {
        title: "Review & Adjust",
        desc: "Senior mentor tracks performance weekly.",
        color: "text-red-500",
        icon: "/images/progress2.svg",
        position: "bottom",
    },
    {
        title: "Result",
        desc: "Consultancy + confidence + success.",
        color: "text-yellow-500",
        icon: "/images/result.svg",
        position: "top",
    },
];

const HowItWorks = () => {
    return (
        <section className="py-20 bg-white text-center relative overflow-hidden">
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">
                How{" "}
                <span className="text-green-600 hover:text-blue-600 transform duration-500">JEET </span>
                <span className="text-blue-600">SARTHI </span>
                Mentorship Works?
            </h2>

            <div className="relative max-w-6xl mx-auto px-4">
                {/* Horizontal Line (desktop/tablet) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-[3px] bg-green-500 rounded-full transform -translate-y-1/2">
                    
                </div>

                {/* Vertical Line (mobile) */}
                <div className="md:hidden absolute left-1/2 top-0 h-full w-[3px] bg-green-500 rounded-full transform -translate-x-1/2"></div>

                {/* Steps */}
                <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10 p-2 md:p-0">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`flex flex-col md:flex-col items-center ${step.position === "top" ? " md:mb-32" : "md:mt-48"
                                } ${index % 2 === 0
                                    ? "flex-row"
                                    : "flex-row-reverse"
                                } md:flex-col`}
                        >
                            {/* Step Content - Mobile zig-zag layout */}
                            <div
                                className={`flex flex-col items-center transition-transform duration-300 hover:scale-105  md:${step.position === "top" ? "order-1 w-[48.5%] md:w-full" : "order-3 w-[48.5%] md:w-full"
                                    } ${index % 2 === 0 ? "text-left items-start" : "text-right items-end"
                                    } md:text-center md:items-center md:mx-0`}
                            >
                                <Image
                                    src={step.icon}
                                    alt={step.title}
                                    width={80}
                                    height={80}
                                    className="mb-4 object-contain"
                                />
                                <h4
                                    className={`font-semibold ${step.color} text-lg mb-2`}
                                >
                                    {step.title}
                                </h4>
                                <p className="text-gray-600 text-sm max-w-[180px] leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>

                            {/* Dot */}
                            <div
                                className={`w-5 h-5 bg-blue-500 rounded-full border-[3px] border-green-600 shadow-lg z-10 transition-transform duration-300 hover:scale-125 flex-shrink-0 ${step.position === "top" ? "md:order-2 md:mt-4" : "md:order-2 md:mb-4"
                                    }`}
                            ></div>

                            {/* Empty spacer for mobile zig-zag */}
                            {/* <div className="flex-1 md:hidden "></div> */}
                        </div>
                    ))}
                </div>
            </div>

            {/* Button */}
            <button className="mt-16 bg-blue-600 text-white font-semibold px-8 py-3 rounded-md shadow-lg transition-all duration-500 hover:scale-105 hover:bg-green-600 hover:cursor-pointer">
                Enroll For Mentorship
            </button>
        </section>
    );
};

export default HowItWorks;