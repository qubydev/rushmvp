import Link from 'next/link';
import { Rocket } from 'lucide-react';
import Button from './ui/Button';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full py-4 px-6 md:px-12 flex items-center justify-between bg-[#FFF8F6] border-b-2 border-dashed border-gray-200">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="relative">
            {/* Placeholder for the logo icon from screenshot - using a simple shape or icon */}
            <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center border border-yellow-300">
                <span className="text-yellow-600 font-bold text-xl">⚡</span>
            </div>
        </div>
        <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-1">
          BuildMVPF<Rocket className="w-5 h-5 text-orange-500" />st
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        <Link href="/" className="hover:text-orange-500 transition-colors">
          Home
        </Link>
        <Link href="#services" className="hover:text-orange-500 transition-colors">
          Services
        </Link>
        <Link href="#pricing" className="hover:text-orange-500 transition-colors">
          Pricing
        </Link>
        <Link href="/contact" className="hover:text-orange-500 transition-colors">
          Contact Us
        </Link>
      </div>

      {/* CTA Button */}
      <div>
        <Button>
          Let's Talk?
        </Button>
      </div>
    </nav>
  );
}
