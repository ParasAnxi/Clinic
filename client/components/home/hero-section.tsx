import { Calendar, Phone, Clock, Award, Activity, Users, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background pattern (optional subtlety) */}
      <div className="absolute inset-0 bg-primary/5 [mask-image:linear-gradient(to_bottom,white,transparent)] dark:bg-primary/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-24 md:pt-24 md:pb-32 lg:flex lg:items-center lg:gap-12">
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
          <div className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-primary px-3 py-1 rounded-full text-sm font-medium mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted Healthcare Since 2010</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Expert Medical Care <br className="hidden md:block" />
            For A <span className="text-primary">Healthier Tomorrow</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
            Providing comprehensive healthcare services with experienced doctors, modern technology, and compassionate patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-primary text-white px-8 py-3.5 rounded-lg font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/30">
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-background text-foreground border border-border px-8 py-3.5 rounded-lg font-medium hover:bg-secondary transition-all">
              <Phone className="w-5 h-5 text-primary" />
              <span>Emergency Contact</span>
            </button>
          </div>

          {/* Stats Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="flex flex-col items-center lg:items-start p-3 bg-card rounded-xl border border-border shadow-sm">
              <Clock className="w-6 h-6 text-primary mb-2" />
              <div className="font-semibold text-sm">24/7</div>
              <div className="text-xs text-muted-foreground">Emergency Support</div>
            </div>
            <div className="flex flex-col items-center lg:items-start p-3 bg-card rounded-xl border border-border shadow-sm">
              <Award className="w-6 h-6 text-primary mb-2" />
              <div className="font-semibold text-sm">Certified</div>
              <div className="text-xs text-muted-foreground">Medical Specialists</div>
            </div>
            <div className="flex flex-col items-center lg:items-start p-3 bg-card rounded-xl border border-border shadow-sm">
              <Activity className="w-6 h-6 text-primary mb-2" />
              <div className="font-semibold text-sm">Advanced</div>
              <div className="text-xs text-muted-foreground">Diagnostic Equipment</div>
            </div>
            <div className="flex flex-col items-center lg:items-start p-3 bg-card rounded-xl border border-border shadow-sm">
              <Users className="w-6 h-6 text-primary mb-2" />
              <div className="font-semibold text-sm">10,000+</div>
              <div className="text-xs text-muted-foreground">Trusted Patients</div>
            </div>
          </div>
        </div>

        {/* Right Content - Doctor Image */}
        <div className="lg:w-1/2 relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5] shadow-2xl">
             <Image 
                src="https://images.unsplash.com/photo-1612349317150-e410f624c4a5?q=80&w=1000&auto=format&fit=crop"
                alt="Smiling confident doctor with arms crossed"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
             />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl border border-border hidden md:flex items-center space-x-3 z-20">
             <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full">
                <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
             </div>
             <div>
                <p className="font-bold text-foreground">100% Secure</p>
                <p className="text-xs text-muted-foreground">Patient Data</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
