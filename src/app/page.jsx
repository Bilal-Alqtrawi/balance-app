import CTAAndFooter from "@/views/CTAAndFooter";
import Features from "@/views/Features";
import Header from "@/views/Header";
import Hero from "@/views/Hero";
import HowItWorks from "@/views/HowItWorks";
import Pricing from "@/views/Pricing";
import Testimonials from "@/views/Testimonials";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTAAndFooter />
    </main>
  );
}
