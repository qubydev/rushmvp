import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Portfolio from "./components/Portfolio";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import HowItWorks from "./components/HowItWorks";
import Achievements from "./components/Achievements";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Portfolio />
      <WhyUs />
      <Process />
      <HowItWorks />
      <Achievements />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}