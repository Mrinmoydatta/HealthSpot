// import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BookingSection from "@/components/BookingSection";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Specialists from "@/components/Specialists";
// import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

export default function Index() {
  return (
    <div className="min-h-screen bg-white font-manrope">
      {/* <Header /> */}
      <Hero />
      <BookingSection />
      <Services />
      <HowItWorks />
      <Testimonials />
      <Specialists />
      <ContactSection />
      {/* <Footer /> */}
    </div>
  );
}
