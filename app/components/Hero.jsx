import { Calendar, Star, Play } from 'lucide-react';
import Button from './ui/Button';
import Badge from './ui/Badge';
import HighlightText from './ui/HighlightText';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 w-full h-full" 
           style={{
             backgroundImage: 'linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             opacity: 0.5,
             maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
             WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)'
           }}>
      </div>

      {/* Vertical Dashed Lines (Decorative - mimicking the container width) */}
      <div className="absolute inset-0 container mx-auto border-x-2 border-dashed border-gray-200 pointer-events-none opacity-50"></div>

      <div className="relative container mx-auto px-4 pt-12 pb-20 flex flex-col items-center text-center z-10">
        
        {/* Platform Badges */}
        <div className="flex gap-4 mb-8">
          {['iOS', 'Android', 'Web'].map((platform) => (
            <Badge key={platform}>
              {platform}
            </Badge>
          ))}
        </div>

        {/* Rating */}
        <div className="flex flex-col md:flex-row items-center gap-2 mb-8">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
            ))}
          </div>
          <span className="font-medium text-gray-800">50+ MVPs successfully designed and launched.</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-black text-black leading-tight mb-6 max-w-4xl tracking-tight">
          We build 
          <HighlightText className="transform -rotate-2">Crazy</HighlightText>
          Quality Apps
          <br className="hidden md:block" />
          At the 
          <HighlightText className="transform rotate-1">Craziest</HighlightText>
          Prices.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl font-medium">
          Quality apps delivered fast without breaking the bank.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col items-center gap-3 mb-16">
          <Button className="flex items-center gap-2 py-3 px-8 text-lg">
            <Calendar className="w-5 h-5" />
            Book a Call →
          </Button>
          <span className="text-sm text-gray-500 flex items-center gap-1 font-medium">
            Free 30 Mins Consultation <span className="text-lg">✨</span>
          </span>
        </div>

        {/* Video Placeholder */}
        <div className="w-full max-w-3xl aspect-video bg-gray-100 rounded-xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group cursor-pointer">
            <img 
              src="https://placehold.co/800x450/png" 
              alt="Video thumbnail" 
              className="w-full h-full object-cover"
            />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
            </div>
        </div>

      </div>
    </section>
  );
}
