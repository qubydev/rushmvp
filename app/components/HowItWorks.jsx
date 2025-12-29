import { Rocket, Code2, Lightbulb } from 'lucide-react';
import Card from './ui/Card';

const steps = [
    {
        icon: Rocket,
        title: "1. Refine Your Idea",
        description: "We help you shape your idea into a product that users will love. Together, we'll identify the key features that will attract your first customers.",
        footer: "Product strategy focused on user acquisition"
    },
    {
        icon: Code2,
        title: "2. Design and Build",
        description: "Our team handles all the design and development while keeping you in the loop. We create a beautiful, functional product that's ready to launch.",
        footer: "A polished product ready for the market"
    },
    {
        icon: Lightbulb,
        title: "3. Launch and Grow",
        description: "We help you launch your product and implement strategies to attract and convert users. From marketing to optimization, we're here to help you succeed.",
        footer: "A growing user base and revenue stream"
    }
];

export default function HowItWorks() {
    return (
        <section className="w-full py-20 relative overflow-hidden">
            {/* Grid Background - REMOVED */}

            {/* Vertical Dashed Lines */}
            <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
                        How It Works?
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Your journey from idea to success
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {steps.map((step, index) => (
                        <Card key={index} className="flex flex-col h-full p-8 pb-0 shadow-none border-2 border-black rounded-2xl hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-300 bg-white">
                            {/* Icon */}
                            <div className="w-14 h-14 bg-[#FFD700] rounded-xl border-2 border-black flex items-center justify-center mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <step.icon className="w-7 h-7 text-black" strokeWidth={1.5} />
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-bold text-black mb-4">
                                {step.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                                {step.description}
                            </p>

                            {/* Footer Box */}
                            <div className="border-2 border-black border-b-0 rounded-tl-xl rounded-tr-xl p-4 bg-[#FFF0EB] text-sm font-medium text-gray-700 text-center mt-8">
                                {step.footer}
                            </div>
                        </Card>
                    ))}
                </div>

            </div>
        </section>
    );
}
