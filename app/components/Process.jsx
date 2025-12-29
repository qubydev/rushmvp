import { PenTool, Code2, Terminal, Hammer, MousePointer2, Calendar } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

const steps = [
  {
    icon: PenTool,
    iconBg: "bg-purple-400",
    title: "Design",
    description: "Beautiful and intuitive UI/UX design that converts."
  },
  {
    icon: Code2,
    iconBg: "bg-orange-400",
    title: "Development",
    description: "Clean and maintainable code."
  },
  {
    icon: Terminal,
    iconBg: "bg-pink-500",
    title: "Testing",
    description: "Thorough testing and quality assurance."
  }
];

export default function Process() {
  return (
    <section className="w-full pt-20 pb-12 relative overflow-hidden">
       {/* Grid Background (continued) - REMOVED */}

      {/* Vertical Dashed Lines */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        
        {/* Top CTA */}
        <div className="mb-16">
            <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-sm">
                View Pricing →
            </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">
            We Take Care of Everything
          </h2>
          <p className="text-gray-600 font-medium text-lg max-w-2xl">
            From concept to launch, we handle every aspect of your MVP development journey.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-16">
          {steps.map((step, index) => (
            <Card key={index} className="relative flex flex-col items-start text-left h-full hover:-translate-y-1 transition-transform duration-300 overflow-hidden">
              
              <div className={`w-12 h-12 ${step.iconBg} rounded-lg border-2 border-black flex items-center justify-center mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-10`}>
                <step.icon className="w-6 h-6 text-black" />
              </div>
              
              <h3 className="text-2xl font-bold text-black mb-3 z-10">
                {step.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed z-10">
                {step.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div>
          <Button className="flex items-center gap-2 py-3 px-8 text-lg">
            <Calendar className="w-5 h-5" />
            Book a Call →
          </Button>
          <div className="text-center mt-3">
             <span className="text-sm text-gray-500 font-medium">
                Free 30 Mins Consultation <span className="text-lg">✨</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
