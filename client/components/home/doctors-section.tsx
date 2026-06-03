import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Facebook = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Twitter = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const Linkedin = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;

export default function DoctorsSection() {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      exp: "10+ Years Exp.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Dr. Michael Smith",
      specialty: "General Physician",
      exp: "8+ Years Exp.",
      image: "https://images.unsplash.com/photo-1612349317150-e410f624c4a5?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Dr. Emily Davis",
      specialty: "Pediatrician",
      exp: "7+ Years Exp.",
      image: "https://images.unsplash.com/photo-1594824432258-f9b1f795db28?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "Dr. Robert Wilson",
      specialty: "Dental Surgeon",
      exp: "12+ Years Exp.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
    }
  ];

  return (
    <section id="doctors" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Nav Arrows */}
        <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h4 className="text-primary font-semibold tracking-wider text-sm uppercase mb-2">Our Doctors</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet Our Specialists</h2>
          </div>
          <div className="flex space-x-3">
            <button className="p-3 rounded-full border border-border bg-card hover:bg-primary hover:text-white hover:border-primary transition-colors text-foreground">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="p-3 rounded-full border border-border bg-card hover:bg-primary hover:text-white hover:border-primary transition-colors text-foreground">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 group">
              {/* Doctor Image */}
              <div className="relative aspect-square overflow-hidden bg-secondary/50">
                <Image 
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              
              {/* Doctor Details */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-foreground mb-1">{doctor.name}</h3>
                <p className="text-primary font-medium text-sm mb-1">{doctor.specialty}</p>
                <p className="text-muted-foreground text-sm mb-4">{doctor.exp}</p>
                
                {/* Social Links */}
                <div className="flex justify-center space-x-3">
                  <Link href="#" className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary hover:bg-primary hover:text-white transition-colors">
                    <Facebook className="w-4 h-4" />
                  </Link>
                  <Link href="#" className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary hover:bg-primary hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </Link>
                  <Link href="#" className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary hover:bg-primary hover:text-white transition-colors">
                    <Twitter className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
