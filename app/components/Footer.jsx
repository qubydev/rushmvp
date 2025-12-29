import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Rocket } from 'lucide-react';
import Button from './ui/Button';

export default function Footer() {
  return (
    <footer className="w-full pt-20 pb-8">
      <div className="container mx-auto px-8 md:px-16">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-20">
          
          {/* Logo Column */}
          <div className="lg:w-1/4">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center border border-yellow-300">
                    <span className="text-yellow-600 font-bold text-xl">⚡</span>
                </div>
                <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-1 text-black">
                BuildMVPF<Rocket className="w-5 h-5 text-orange-500" />st
                </Link>
            </div>
          </div>

          {/* Links Columns */}
          <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Services */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-black text-lg">Services</h4>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">MVP Development</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Continuous Support</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Maintenance</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Need an MVP Idea?</Link>
            </div>

            {/* Sections */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-black text-lg">Sections</h4>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Why Us?</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Our Projects</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">How it works?</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Achievements</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Pricing</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">FAQ</Link>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-black text-lg">Legal</h4>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-gray-600 hover:text-black transition-colors">Terms of Service</Link>
            </div>

          </div>

          {/* CTA Column */}
          <div className="lg:w-auto">
            <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-black font-bold py-3 px-8 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              Let's Talk?
            </Button>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t-2 border-dashed border-gray-300 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 Build MVP Fast. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <Link href="#" className="text-gray-400 hover:text-black transition-all duration-300 hover:scale-110">
              <Twitter className="w-8 h-8" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-black transition-all duration-300 hover:scale-110">
              <Instagram className="w-8 h-8" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-black transition-all duration-300 hover:scale-110">
              <Linkedin className="w-8 h-8" />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
