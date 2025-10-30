"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

const testimonials = [
    {
        text: "The one-on-one mentorship at JEET SARTHI helped me balance school with NEET prep. My mentor taught me how to study smarter, attempt tests strategically, and stay consistent. With constant check-ins and motivation, I could see my scores improve. Every aspirant should have this kind of personalized mentorship.",
        name: "Amaiya Singhal",
    },
    {
        text: "JEET SARTHI mentors helped me solve problems faster and manage my time better. I loved how my junior mentor kept me on track with regular tasks, while my senior mentor showed me exam strategies that really worked. Their constant guidance and motivation made me feel confident and stress-free about my preparation.",
        name: "Namrata Jha",
    },
    {
        text: "Before joining JEET SARTHI, I was overwhelmed with too many books and no clear direction. My mentors simplified everything — senior mentor guided me with proven study strategies, and my junior mentor kept me consistent with daily follow-ups. This constant push made me more confident and disciplined.",
        name: "Mayank Goyal",
    },
    {
        text: "JEET SARTHI gave me the structure and accountability I needed. Regular sessions and mentorship helped me maintain focus and improve steadily. My mentors made the entire learning process engaging and stress-free.",
        name: "Rohit Sharma",
    },
    {
        text: "JEET SARTHI gave me the structure and accountability I needed. Regular sessions and mentorship helped me maintain focus and improve steadily. My mentors made the entire learning process engaging and stress-free.",
        name: "Rohit Sharma",
    },
    {
        text: "JEET SARTHI gave me the structure and accountability I needed. Regular sessions and mentorship helped me maintain focus and improve steadily. My mentors made the entire learning process engaging and stress-free.",
        name: "Rohit Sharma",
    },
];

const SuccessStories = () => {
    return (
        <section className="py-20 bg-white text-center">
            <h2 className="text-4xl md:text-4xl font-bold mb-12">
                <span className="text-blue-600">Success </span>
                <span className="text-green-600 hover:text-blue-600 transform duration-500">Stories</span>
            </h2>

            <div className="max-w-6xl mx-auto px-4">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    loop={true}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-10"
                >
                    {testimonials.map((story, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-green-50 p-6 rounded-xl shadow-sm text-gray-700 min-h-[350px] flex flex-col justify-between hover:shadow-md transition-shadow duration-500">
                                <div>
                                    <div className="mb-4 flex justify-center">
                                        <Image
                                            src="/images/quote-line.svg"
                                            alt="quote icon"
                                            width={80}
                                            height={80}
                                            className="text-blue-500"
                                        />
                                    </div>
                                    <p className="text-sm leading-relaxed">{story.text}</p>
                                </div>
                            </div>
                            <p className="mt-6 mb-10 font-semibold text-gray-800">{story.name}</p>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default SuccessStories;
