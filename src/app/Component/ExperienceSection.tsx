"use client";

import Image from "next/image";

export default function ExperienceSection() {
    const features = [
        {
            img: "/images/teacher.png",
            title: "100+ Years of combined Mentorship Expertise",
        },
        {
            img: "/images/Group-1171279441-300x300.webp",
            title: "Thousands of Aspirants Guided by Rankers",
        },
        {
            img: "/images/online-meeting.png",
            title: "One-on-One Daily Support to Keep You Disciplined",
        },
        {
            img: "/images/16-1.jpg",
            title: "Tailored Plans That Save Time & Maximize Practice",
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-r from-[#0D71AA] to-[#00C269] text-center text-white">
            {/* Heading */}
            <h2 className="text-4xl font-bold mb-12">
                Our Experience = Your Results
            </h2>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="bg-white text-gray-900 p-8 rounded-[2rem] shadow-md flex flex-col items-center justify-center hover:shadow-lg transition"
                    >
                        <Image
                            src={feature.img}
                            alt={feature.title}
                            width={80}
                            height={80}
                            className="mb-6"
                        />
                        <h3 className="font-semibold text-lg leading-snug text-center">
                            {feature.title}
                        </h3>
                    </div>
                ))}
            </div>

            {/* Button */}
            <div className="mt-12">
                <button className="bg-white text-green-600 font-semibold px-8 py-3 rounded-md shadow hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors duration-500">
                    Enroll For Mentorship
                </button>

            </div>  
        </section>
    );
}
