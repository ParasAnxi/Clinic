import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import WhyChooseUsSection from "@/components/home/why-choose-us";
import DoctorsSection from "@/components/home/doctors-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import CTABanner from "@/components/home/cta-banner";
import AppointmentSection from "@/components/home/appointment-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <DoctorsSection />
      <TestimonialsSection />
      <CTABanner />
      <AppointmentSection />
    </>
  );
}
