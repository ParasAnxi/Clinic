import { MapPin, Phone, Mail, Clock, Calendar, ArrowRight, Car, Accessibility, Bus } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Top Banner */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <Image 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop"
              alt="Hospital Reception"
              fill
              className="object-cover"
              priority
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-blue-100 mb-6 font-medium">Home &nbsp; {'>'} &nbsp; Contact Us</p>
          <p className="text-white max-w-md text-lg">We are here to help you. Reach out to us for appointments, inquiries, or any assistance you need.</p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h4 className="text-primary font-semibold tracking-wider text-sm uppercase mb-2">Get In Touch</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">We'd Love To Hear From You</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full inline-block mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">Our Location</h3>
            <p className="text-muted-foreground text-sm mb-4">123 Medical Center Road,<br />New Delhi, India - 110001</p>
            <button className="text-primary font-medium text-sm flex items-center justify-center w-full group">
              Get Directions <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          {/* Card 2 */}
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full inline-block mb-4">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">Phone Number</h3>
            <p className="text-muted-foreground text-sm mb-4">+91 98765 43210<br />+91 11223 34455</p>
            <button className="text-primary font-medium text-sm flex items-center justify-center w-full group">
              Call Us Now <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          {/* Card 3 */}
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full inline-block mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">Email Address</h3>
            <p className="text-muted-foreground text-sm mb-4">info@healthcareclinic.com<br />support@healthcareclinic.com</p>
            <button className="text-primary font-medium text-sm flex items-center justify-center w-full group">
              Send Email <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          {/* Card 4 */}
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full inline-block mb-4">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">Working Hours</h3>
            <p className="text-muted-foreground text-sm mb-4">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 3:00 PM<br /><span className="text-destructive">Sun: Emergency Only</span></p>
            <button className="text-primary font-medium text-sm flex items-center justify-center w-full group">
              View All Timings <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Booking and Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Form */}
          <div className="lg:w-5/12 bg-card p-8 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Book An Appointment</h2>
            </div>
            <p className="text-muted-foreground text-sm mb-8">Fill in the form below and we will get back to you to confirm your appointment.</p>
            
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <input type="email" placeholder="Enter your email" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <input type="tel" placeholder="Enter your phone number" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Department</label>
                  <select defaultValue="" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none">
                    <option value="" disabled>Select department</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="dental">Dental</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Preferred Date</label>
                  <input type="date" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Preferred Time</label>
                  <input type="time" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">Message (Optional)</label>
                <textarea rows={4} placeholder="Tell us about your concern" className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"></textarea>
              </div>
              <button type="submit" className="w-full px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all flex justify-center items-center space-x-2 mt-2">
                <span>Book Appointment</span>
                <Calendar className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Map and Accessibility */}
          <div className="lg:w-7/12 bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Our Location</h2>
            </div>
            <p className="text-muted-foreground text-sm mb-6">Find us easily and visit our clinic for the best healthcare services.</p>
            
            <div className="flex-1 rounded-xl overflow-hidden border border-border mb-6 relative min-h-[300px]">
               <Image 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
                  alt="Google Map"
                  fill
                  className="object-cover"
               />
               <div className="absolute top-4 left-4 bg-background p-4 rounded-lg shadow-lg border border-border">
                 <h4 className="font-bold text-sm text-foreground mb-1">HealthCare Clinic</h4>
                 <p className="text-xs text-muted-foreground mb-2 max-w-[200px]">123 Medical Center Road, New Delhi, India - 110001</p>
                 <a href="#" className="text-xs text-primary font-medium hover:underline">View larger map</a>
               </div>
            </div>

            {/* Accessibility features */}
            <div className="bg-secondary/50 p-6 rounded-xl border border-border flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="bg-card p-3 rounded-xl shadow-sm border border-border text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Easy Accessibility</h4>
                  <p className="text-sm text-muted-foreground">Located in the heart of New Delhi with easy access by road and parking facilities available.</p>
                </div>
              </div>
              <div className="flex space-x-6 shrink-0">
                <div className="text-center flex flex-col items-center">
                  <Car className="w-6 h-6 text-primary mb-2" />
                  <span className="text-xs font-medium">Parking<br/>Available</span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Accessibility className="w-6 h-6 text-primary mb-2" />
                  <span className="text-xs font-medium">Wheelchair<br/>Accessible</span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Bus className="w-6 h-6 text-primary mb-2" />
                  <span className="text-xs font-medium">Public Transport<br/>Nearby</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
