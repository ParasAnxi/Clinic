import { Star } from "lucide-react";
import Image from "next/image";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      review: "Excellent service and very professional doctors. The staff was friendly and the treatment process was smooth.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Rahul Verma",
      review: "Modern facilities and quick appointments. Highly recommended for family healthcare.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    {
      name: "Anjali Gupta",
      review: "The doctors explained everything clearly and provided outstanding care.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-semibold tracking-wider text-sm uppercase mb-2">Patient Reviews</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Our Patients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image 
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <div className="flex space-x-1 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <h3 className="font-bold text-foreground">{testimonial.name}</h3>
                </div>
              </div>
              <p className="text-muted-foreground italic leading-relaxed">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-border rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-border rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
