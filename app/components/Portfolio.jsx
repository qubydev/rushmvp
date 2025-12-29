"use client";

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Users, Building2, Sparkles } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import IconButton from './ui/IconButton';

const projects = [
  {
    title: "Mondial Relay",
    description: "Post service application across Europe with Box 24/7 service.",
    image: "https://placehold.co/600x400/png?text=Mondial+Relay",
    icon: "M",
    stats: [
      { label: "Time", value: "2months" },
      { label: "Users", value: "1M+" }
    ]
  },
  {
    title: "The LockedIn Mindset",
    description: "AI-powered habit tracking and motivation app for building discipline.",
    image: "https://placehold.co/600x400/1a1a1a/white?text=LockedIn",
    icon: <Clock className="w-5 h-5" />,
    stats: [
      { label: "Time", value: "24days" },
      { label: "Waitlist", value: "3000+" }
    ]
  },
  {
    title: "Baked Design",
    description: "Frontend development collaboration with leading design agency.",
    image: "https://placehold.co/600x400/f3f4f6/black?text=Baked+Design",
    icon: "B",
    stats: [
      { label: "Time", value: "15days" },
      { label: "Partner", value: "Agency" }
    ]
  },
  {
    title: "FitTrack Pro",
    description: "Comprehensive fitness tracking application with social features.",
    image: "https://placehold.co/600x400/e5e7eb/black?text=FitTrack",
    icon: <Users className="w-5 h-5" />,
    stats: [
      { label: "Time", value: "1month" },
      { label: "Users", value: "50k+" }
    ]
  },
  {
    title: "EcoMarket",
    description: "Marketplace for sustainable and eco-friendly products.",
    image: "https://placehold.co/600x400/dcfce7/black?text=EcoMarket",
    icon: <Building2 className="w-5 h-5" />,
    stats: [
      { label: "Time", value: "3weeks" },
      { label: "Sellers", value: "200+" }
    ]
  },
  {
    title: "AI Writer",
    description: "Next-gen content generation tool for marketers.",
    image: "https://placehold.co/600x400/f3e8ff/black?text=AI+Writer",
    icon: <Sparkles className="w-5 h-5" />,
    stats: [
      { label: "Time", value: "10days" },
      { label: "Users", value: "10k+" }
    ]
  }
];

export default function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (projects.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + (projects.length - 2)) % (projects.length - 2));
  };

  return (
    <section className="w-full py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">
            Our Work Speaks for Itself
          </h2>
          <p className="text-gray-600 font-medium text-lg">
            Real projects, real results. See what we've built in record time.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Navigation Buttons - Wrapped to fix hover jump */}
          <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10">
            <IconButton onClick={prevSlide}>
              <ArrowLeft className="w-6 h-6 text-black" />
            </IconButton>
          </div>
          
          <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10">
            <IconButton onClick={nextSlide}>
              <ArrowRight className="w-6 h-6 text-black" />
            </IconButton>
          </div>

          {/* Projects Slider Window */}
          <div className="overflow-hidden -mx-4 px-4 py-4">
            <div 
              className="flex transition-transform duration-500 ease-in-out translate-x-[calc(var(--slide-index)*-100%)] md:translate-x-[calc(var(--slide-index)*-33.333333%)]"
              style={{ '--slide-index': currentIndex }}
            >
              {projects.map((project, index) => (
                <div key={index} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <Card className="p-0 overflow-hidden flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
                    {/* Project Image */}
                    <div className="w-full h-48 bg-gray-100 border-b-2 border-black relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      {/* Title Row */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center font-bold text-lg bg-white shadow-sm shrink-0">
                          {project.icon}
                        </div>
                        <h3 className="text-xl font-bold text-black leading-tight">
                          {project.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 mb-6 flex-grow">
                        {project.description}
                      </p>

                      {/* Stats & Action */}
                      <div className="flex items-end justify-between mt-auto">
                        <div className="flex gap-6">
                          {project.stats.map((stat, idx) => (
                            <div key={idx} className="flex flex-col">
                              <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{stat.label}</span>
                              <span className="text-sm font-bold text-black">{stat.value}</span>
                            </div>
                          ))}
                        </div>
                        
                        <Button className="py-1.5 px-4 text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none">
                          View More
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {Array.from({ length: projects.length - 2 }).map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-orange-500 w-8' : 'bg-gray-300 w-2.5 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
