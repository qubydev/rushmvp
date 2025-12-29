"use client";

import { useState } from 'react';
import { Check, DollarSign, Sparkles, MousePointer2 } from 'lucide-react';
import Card from './ui/Card';

const features = [
  {
    icon: Check,
    iconBg: "bg-green-400",
    title: "Our Team Handles Everything",
    description: "Your vision, our expertise. We manage the entire journey from concept to launch."
  },
  {
    icon: DollarSign,
    iconBg: "bg-yellow-400",
    title: "Monetize Your App",
    description: "We build your app using proven strategies to maximize revenue and improve user engagement."
  },
  {
    icon: Sparkles,
    iconBg: "bg-purple-400",
    title: "Your Idea, Our Expertise",
    description: "Transform your vision into an app that defines its era. We will guide you every step of the way."
  }
];

const topTags = [
  { name: "Ankur", left: "10%", arrowRotation: "rotate-180" },
  { name: "Yona", left: "30%", arrowRotation: "rotate-180" },
  { name: "Brice", left: "50%", arrowRotation: "rotate-180" },
  { name: "Anoir", left: "70%", arrowRotation: "-rotate-90" },
  { name: "Laura", left: "90%", arrowRotation: "-rotate-90" },
];

const bottomTags = [
  { name: "Shubh", left: "15%", arrowRotation: "rotate-90" },
  { name: "Santanu", left: "35%", arrowRotation: "rotate-90" },
  { name: "Arthur", left: "55%", arrowRotation: "rotate-0" },
  { name: "Roy", left: "75%", arrowRotation: "rotate-0" },
  { name: "Orrin", left: "90%", arrowRotation: "rotate-0" },
];

function CursorTag({ name, className, style, arrowRotation, position = 'top' }) {
  return (
    <div className={`absolute flex flex-col items-center gap-1 z-10 hidden md:flex ${className}`} style={style}>
      {position === 'top' && (
        <div className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          {name}
        </div>
      )}
      
      <MousePointer2 className={`w-5 h-5 text-black fill-white ${arrowRotation}`} />
      
      {position === 'bottom' && (
        <div className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          {name}
        </div>
      )}
    </div>
  );
}

export default function Features() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      id="services"
      className="relative w-full py-20 overflow-hidden cursor-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
       {/* Custom User Cursor */}
       {isHovering && (
        <div 
          className="absolute z-50 pointer-events-none"
          style={{ 
            left: mousePosition.x, 
            top: mousePosition.y,
          }}
        >
           <MousePointer2 className="w-6 h-6 text-black fill-[#FFD700] rotate-15" />
           <div className="absolute top-5 left-3 bg-[#FFD700] text-black border-2 border-black text-xs font-bold px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap">
              You
           </div>
        </div>
      )}

       {/* Grid Background (continued from Hero) - REMOVED */}

      {/* Vertical Dashed Lines */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">
            Your App <span className="text-4xl md:text-6xl">📱</span> , At Your Service
          </h2>
          <p className="text-gray-600 font-medium text-lg">
            Expert Development at your Fingertips, On any platform.
          </p>
        </div>

        {/* Features Container with Floating Tags */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Top Tags */}
          <div className="absolute -top-12 left-0 w-full h-12 hidden md:block">
            {topTags.map((tag, idx) => (
              <CursorTag 
                key={idx} 
                name={tag.name} 
                style={{ left: tag.left }}
                arrowRotation={tag.arrowRotation}
                position="top"
              />
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col items-start text-left h-full hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-12 h-12 ${feature.iconBg} rounded-lg border-2 border-black flex items-center justify-center mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                  <feature.icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>

          {/* Bottom Tags */}
          <div className="absolute -bottom-16 left-0 w-full h-12 hidden md:block">
             {bottomTags.map((tag, idx) => (
              <CursorTag 
                key={idx} 
                name={tag.name} 
                style={{ left: tag.left }}
                arrowRotation={tag.arrowRotation}
                position="bottom"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
