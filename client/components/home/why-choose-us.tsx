import { CheckCircle2, HeartHandshake } from "lucide-react";
import Image from "next/image";

export default function WhyChooseUsSection() {
  const benefits = [
    "Experienced Medical Team",
    "Modern Medical Equipment",
    "Personalized Treatment Plans",
    "Same-Day Appointments",
    "Affordable Healthcare",
    "Emergency Care Available",
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:w-1/2">
            <h4 className="text-primary font-semibold tracking-wider text-sm uppercase mb-2">Why Choose Us</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Your Health Is Our Priority</h2>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-lg text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Image with Badge */}
          <div className="lg:w-1/2 w-full mt-10 lg:mt-0 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white dark:border-gray-800">
               <Image 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop"
                  alt="Modern Hospital Room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
               />
            </div>
            
            {/* Blue floating badge */}
            <div className="absolute -bottom-8 -left-4 sm:left-[-2rem] bg-primary text-white p-6 rounded-2xl shadow-xl flex items-center space-x-4 max-w-[260px]">
              <div className="bg-white/20 p-3 rounded-full flex-shrink-0">
                <HeartHandshake className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Quality Care You Can Trust</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
