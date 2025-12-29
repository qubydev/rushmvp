"use client";

import { useState } from 'react';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import Card from './ui/Card';
import IconButton from './ui/IconButton';

const testimonials = [
    {
        text: "As a non-technical founder, I was worried about communicating my ideas clearly. The team guided me through the process and delivered exactly what I needed.",
        author: "Mark M.",
        role: "Happy Client",
        initial: "M"
    },
    {
        text: "Such a refreshing experience! The team was always responsive and actually cared about my project. I already recommended them to two friends!",
        author: "Tom V.",
        role: "Happy Client",
        initial: "T",
        highlight: true
    },
    {
        text: "I really enjoyed working with BuildMVPFast. They were professional, friendly, and delivered on schedule. The experience was smooth and pleasant!",
        author: "Emily H.",
        role: "Happy Client",
        initial: "E"
    },
    {
        text: "The speed of delivery was incredible. I went from a napkin sketch to a fully functional MVP in just 3 weeks. Highly recommended!",
        author: "Sarah L.",
        role: "Happy Client",
        initial: "S"
    },
    {
        text: "Professionalism at its best. They understood our business requirements perfectly and translated them into a beautiful user interface.",
        author: "David K.",
        role: "Happy Client",
        initial: "D",
        highlight: true
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % (testimonials.length - 2));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + (testimonials.length - 2)) % (testimonials.length - 2));
    };

    return (
        <section className="w-full py-20 relative overflow-hidden">
            {/* Vertical Dashed Lines */}
            <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex justify-center gap-1 mb-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className="w-6 h-6 fill-orange-500 text-orange-500" />
                        ))}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-black mb-4 leading-tight">
                        They thought the same things<br />
                        as you, so do as they did
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Real stories from real people who turned their crazy ideas into successful apps
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="relative max-w-6xl mx-auto">

                    {/* Navigation Buttons */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-20 z-20">
            <IconButton onClick={prevSlide} aria-label="Previous testimonial">
              <ArrowLeft className="w-6 h-6 text-black" />
            </IconButton>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-20 z-20">
            <IconButton onClick={nextSlide} aria-label="Next testimonial">
              <ArrowRight className="w-6 h-6 text-black" />
            </IconButton>
          </div>

                    {/* Slider Window */}
                    <div className="overflow-hidden -mx-4 px-4 py-4">
                        <div
                            className="flex transition-transform duration-500 ease-in-out gap-8"
                            style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
                        >
                            {testimonials.map((item, index) => (
                                <div key={index} className="min-w-full md:min-w-[calc(33.333%-22px)]">
                                    <Card
                                        className={`flex flex-col h-full p-8 shadow-none border-2 border-gray-100 rounded-3xl transition-all duration-300 ${
                                            // Highlight the middle card relative to current view
                                            index === currentIndex + 1 ? 'bg-[#FFE4D6] border-none' : 'bg-white'
                                            }`}
                                    >
                                        <p className="text-gray-600 leading-relaxed mb-12 flex-grow">
                                            {item.text}
                                        </p>

                                        <div className="flex items-center gap-1 mb-4">
                                            {[1, 2, 3, 4, 5].map((i) => (
                                                <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center bg-white text-black font-bold">
                                                {item.initial}
                                            </div>
                                            <div>
                                                <div className="font-bold text-black text-sm">{item.author}</div>
                                                <div className="text-xs text-gray-500">{item.role}</div>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
