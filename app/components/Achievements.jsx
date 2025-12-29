import { Sparkles } from 'lucide-react';
import Card from './ui/Card';

const achievements = [
  {
    title: "50+ MVPs Delivered",
    description: "We have a proven track record of turning innovative ideas into reality.",
    image: "https://placehold.co/400x300/f3f4f6/374151?text=Logos+Grid"
  },
  {
    title: "Track Record Of Being Fast",
    description: "Speed is our competitive advantage, delivering a high-quality product to market faster than anyone else.",
    image: "https://placehold.co/400x300/ffedd5/9a3412?text=Fast"
  },
  {
    title: "5+ Years of Experience",
    description: "We provide the seasoned expertise needed to confidently launch your successful digital product.",
    image: "https://placehold.co/400x300/fef3c7/92400e?text=Team+Tags"
  }
];

export default function Achievements() {
  return (
    <section className="w-full py-20 relative overflow-hidden">
      {/* Vertical Dashed Lines */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex justify-center mb-4">
            <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            Our Achievements
          </h2>
          <p className="text-gray-600 text-lg">
            Curious about what we've accomplished?
            <br />
            Let our track record speak for itself.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {achievements.map((item, index) => (
            <Card key={index} className="flex flex-col h-full p-6 shadow-none border-2 border-gray-100 rounded-3xl hover:shadow-lg transition-shadow duration-300 bg-white">
              {/* Image Container */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-gray-100">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-black mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
