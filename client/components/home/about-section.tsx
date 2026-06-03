import { Users, UserCheck, Calendar, Smile } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Text */}
          <div className="lg:w-1/2 space-y-6">
            <h4 className="text-primary font-semibold tracking-wider text-sm uppercase">About Us</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Caring For Your Health <br />
              <span className="text-primary">Since 2010</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              At HealthCare Clinic, we are committed to delivering high-quality medical services with a patient-first approach. Our experienced healthcare professionals ensure personalized treatment and compassionate care for every patient.
            </p>
            <div className="pt-4">
              <Link href="/about" className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors group">
                Learn More
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Stats Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform duration-300 hover:shadow-md">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">15,000+</h3>
              <p className="text-muted-foreground">Patients Treated</p>
            </div>
            
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform duration-300 hover:shadow-md sm:translate-y-6">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
                <UserCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">25+</h3>
              <p className="text-muted-foreground">Experienced Doctors</p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform duration-300 hover:shadow-md">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">15+</h3>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform duration-300 hover:shadow-md sm:translate-y-6">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
                <Smile className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">98%</h3>
              <p className="text-muted-foreground">Patient Satisfaction</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
