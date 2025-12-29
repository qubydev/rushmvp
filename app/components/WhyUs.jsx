import { Lightbulb, DollarSign, BarChart3, ClipboardList, HandCoins, Rocket, MousePointer2 } from 'lucide-react';

const features = [
  {
    icon: Lightbulb,
    iconBg: "bg-orange-200",
    title: "Problem Solving",
    description: "We solve your brand challenges with innovative solutions that drive real results."
  },
  {
    icon: DollarSign,
    iconBg: "bg-green-200",
    title: "Revenue-Focused Strategy",
    description: "We build your app using proven strategies to maximize revenue and improve user engagement."
  },
  {
    icon: BarChart3,
    iconBg: "bg-blue-200",
    title: "Conversion-Focused Design",
    description: "Every app is built with a deep focus on improving user engagement and retention."
  },
  {
    icon: ClipboardList,
    iconBg: "bg-blue-300",
    title: "Full Project Management",
    description: "We handle every detail, from the initial concept to the final launch, so you can focus on your business."
  },
  {
    icon: HandCoins,
    iconBg: "bg-purple-200",
    title: "Competitive Pricing",
    description: "We build crazy quality apps at craziest price without breaking your bank."
  },
  {
    icon: Rocket,
    iconBg: "bg-pink-200",
    title: "Rapid Go-to-Market",
    description: "Our accelerated development cycle gets your high-quality app to market in record time, typically within 15-20 days."
  }
];

export default function WhyUs() {
  return (
    <section className="w-full py-20 relative overflow-hidden">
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
                Why BuildMVPFast?
                </h2>
            </div>
            {/* Cursor Icon */}
            <MousePointer2 className="absolute -bottom-6 -right-6 w-8 h-8 text-black fill-orange-500 -rotate-12 stroke-[1.5px]" />
          </div>
          
          <p className="text-gray-600 font-medium text-lg max-w-2xl">
            Our highly skilled team delivers quality apps with competitive pricing and fast delivery.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className={`w-16 h-16 ${feature.iconBg} rounded-xl border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-1 group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-300`}>
                <feature.icon className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
