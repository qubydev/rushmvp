import { MousePointer2, Rocket, Check } from 'lucide-react';
import Button from './ui/Button';

const features = [
  "Core Features",
  "Mobile and Web Responsive Design",
  "Technical Setup",
  "Support and Ownership",
  "iOS, Android & Web App Development",
  "30 Days Maintenance",
  "Modern Tech Stacks (Nextjs, React, etc)",
  "Source Code Ownership",
  "15-21 Days Delivery",
  "30 Days Data Tracking and Report",
  "User Authentication",
  "Payment Integration",
  "Database and API Setup"
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 relative overflow-hidden">
      {/* Vertical Dashed Lines */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="relative inline-block mb-6">
            <div className="border-2 border-orange-400 rounded-lg px-8 py-4 relative transform -rotate-2">
                {/* Corner markers for the selection box look */}
                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-orange-400 rounded-full"></div>
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-orange-400 rounded-full"></div>
                <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-orange-400 rounded-full"></div>
                <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-orange-400 rounded-full"></div>
                
                <h2 className="text-3xl md:text-5xl font-black text-black">
                  Simple & Transparent Pricing
                </h2>
            </div>
            {/* Cursor Icon */}
            <MousePointer2 className="absolute -bottom-6 -right-6 w-8 h-8 text-black fill-orange-500 -rotate-12 stroke-[1.5px]" />
          </div>
          
          <p className="text-gray-600 font-medium text-lg max-w-2xl">
            Choose the perfect plan for your project
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border-2 border-gray-100 shadow-lg relative overflow-hidden">
            
            {/* Top Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-md rotate-3">
                        <Rocket className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-black">MVP Development</h3>
                        <p className="text-gray-600">Get your app build crazy fast.</p>
                    </div>
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-orange-500">$3460</span>
                    <span className="text-gray-600 font-bold">Fixed price</span>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-12">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-gray-700 flex-shrink-0" strokeWidth={3} />
                        <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                ))}
            </div>

            {/* Blue Banner */}
            <div className="bg-orange-100 rounded-xl py-4 px-6 text-center mb-8 text-orange-800 font-bold">
                Bring your dream app to life in days not months.
            </div>

            {/* CTA Button */}
            <Button className="w-full py-4 text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Build My Crazy App
            </Button>

        </div>

      </div>
    </section>
  );
}
