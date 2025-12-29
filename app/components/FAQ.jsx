"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    question: "Who Is Behind BuildMVPFast?",
    answer: "We are a team of experienced developers, designers, and product managers passionate about helping founders launch their ideas. Our team has built and shipped over 50+ successful products."
  },
  {
    question: "Who Owns The Code, Design And Intellectual Property?",
    answer: "You do! Once the project is delivered and paid for, you have 100% ownership of all source code, design assets, and intellectual property. We just build it for you."
  },
  {
    question: "How Long Does It Take To Build An MVP?",
    answer: "Typically, we deliver a fully functional MVP in 15-21 days. The exact timeline depends on the complexity of features, but we specialize in rapid development without compromising quality."
  },
  {
    question: "What Is Your Development And Delivery Process?",
    answer: "We follow a streamlined process: 1. Discovery & Planning, 2. Design & Prototyping, 3. Development & Testing, and 4. Launch & Handover. You'll be kept in the loop with regular updates throughout the journey."
  },
  {
    question: "Do You Offer Post-Launch Support And Maintenance?",
    answer: "Yes, we include 30 days of free support and maintenance with every project to ensure everything runs smoothly. After that, we offer flexible maintenance packages if you need ongoing support."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-20 relative overflow-hidden">
      {/* Vertical Dashed Lines */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div key={index} className="flex items-start gap-4">
              {/* Question & Answer Box */}
              <div 
                className="flex-grow bg-[#FFF0EB] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                onClick={() => toggleFAQ(index)}
              >
                <div className="p-6 md:p-8">
                  <h3 className="text-base md:text-lg font-semibold text-black">
                    {faq.question}
                  </h3>
                  
                  <div 
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      openIndex === index ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow Button */}
              <button 
                onClick={() => toggleFAQ(index)}
                className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-[#FFF0EB] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#ffe4db] transition-colors mt-3 md:mt-5"
              >
                <ChevronDown 
                  className={cn(
                    "w-6 h-6 text-gray-600 transition-transform duration-300",
                    openIndex === index ? "rotate-180" : "rotate-0"
                  )} 
                />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
