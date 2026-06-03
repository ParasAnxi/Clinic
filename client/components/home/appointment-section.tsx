import { Calendar, Clock, MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";

export default function AppointmentSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Side: Booking Form */}
          <div className="lg:w-7/12 bg-card p-8 rounded-2xl border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-8">Book An Appointment</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <input type="tel" placeholder="Enter your phone number" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Select Department</label>
                  <select defaultValue="" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none">
                    <option value="" disabled>Choose department</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="dental">Dental</option>
                    <option value="neurology">Neurology</option>
                    <option value="pediatrics">Pediatrics</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Preferred Date</label>
                  <div className="relative">
                    <input type="date" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all [&::-webkit-calendar-picker-indicator]:opacity-0" />
                    <Calendar className="w-5 h-5 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Preferred Time</label>
                  <div className="relative">
                    <input type="time" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all [&::-webkit-calendar-picker-indicator]:opacity-0" />
                    <Clock className="w-5 h-5 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message (Optional)</label>
                <textarea rows={4} placeholder="Tell us about your concern" className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"></textarea>
              </div>
              
              <button type="submit" className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all flex justify-center items-center space-x-2">
                <span>Book Appointment</span>
                <Calendar className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Side: Contact Info & Map */}
          <div className="lg:w-5/12 bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col">
            <h2 className="text-2xl font-bold text-foreground mb-8">Get In Touch</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Address</h4>
                  <p className="text-sm text-muted-foreground">123 Medical Center Road,<br />New Delhi, India</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Phone</h4>
                  <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Email</h4>
                  <p className="text-sm text-muted-foreground">info@healthcareclinic.com</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-sm font-semibold text-foreground mb-3">Working Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Saturday</span>
                  <span>9:00 AM - 3:00 PM</span>
                </div>
                <div className="flex justify-between font-medium text-destructive">
                  <span>Sunday</span>
                  <span>Emergency Only</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="flex-1 min-h-[200px] relative rounded-xl overflow-hidden border border-border">
               <Image 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
                  alt="Map location"
                  fill
                  className="object-cover opacity-60 dark:opacity-40"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg font-medium text-primary shadow-sm flex items-center space-x-2 border border-border">
                   <MapPin className="w-4 h-4" />
                   <span>View on Google Maps</span>
                 </div>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
