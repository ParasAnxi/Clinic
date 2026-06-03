import { Stethoscope, HeartPulse, Baby, FlaskConical, MonitorSmartphone } from "lucide-react";
// Lucide doesn't have a specific tooth icon that looks like a classic dental tooth in some versions, but let's use a placeholder or something close if needed, like 'Activity' or just define a custom SVG for Dental Care. Let's use a custom SVG for the tooth.

export default function ServicesSection() {
  const services = [
    {
      title: "General Consultation",
      description: "Routine checkups, diagnosis, and treatment plans.",
      icon: <Stethoscope className="w-10 h-10 text-primary" />,
    },
    {
      title: "Dental Care",
      description: "Professional dental cleaning and oral health treatment.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
          <path d="M12 2C8.686 2 6 4.686 6 8c0 3.314 2.686 6 6 6s6-2.686 6-6c0-3.314-2.686-6-6-6z" opacity="0.3"/>
          <path d="M10.5 13.5V19a2.5 2.5 0 0 0 5 0v-5.5"/>
          <path d="M13.5 13.5V19a2.5 2.5 0 0 1-5 0v-5.5"/>
          <path d="M12 2C8.686 2 6 4.686 6 8c0 1.95 1.05 3.65 2.5 4.5v1.5a3.5 3.5 0 1 0 7 0v-1.5c1.45-.85 2.5-2.55 2.5-4.5 0-3.314-2.686-6-6-6z"/>
        </svg>
      ),
    },
    {
      title: "Cardiology",
      description: "Heart health assessment and specialist consultations.",
      icon: <HeartPulse className="w-10 h-10 text-primary" />,
    },
    {
      title: "Pediatrics",
      description: "Healthcare services for infants and children.",
      icon: <Baby className="w-10 h-10 text-primary" />,
    },
    {
      title: "Laboratory Testing",
      description: "Fast and accurate diagnostic services.",
      icon: <FlaskConical className="w-10 h-10 text-primary" />,
    },
    {
      title: "Telemedicine",
      description: "Online consultations from the comfort of your home.",
      icon: <MonitorSmartphone className="w-10 h-10 text-primary" />,
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-semibold tracking-wider text-sm uppercase mb-2">Our Services</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Comprehensive Medical Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 text-center group flex flex-col items-center"
            >
              <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
        
        {/* Pagination Dots placeholder for styling */}
        <div className="flex justify-center mt-12 space-x-2">
          <div className="w-8 h-2.5 bg-primary rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-border rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-border rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-border rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
