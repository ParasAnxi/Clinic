import Link from "next/link";
import { PlusSquare, MapPin, Phone, Mail } from "lucide-react";

const Facebook = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Twitter = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const Linkedin = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const Instagram = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const Youtube = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>;

export default function Footer() {
  return (
    <footer className="bg-[#0b1120] text-gray-300 pt-16 pb-8 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg text-white">
                <PlusSquare className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-white">HealthCare</span>
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Clinic</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Providing trusted healthcare services with compassion and excellence. Your health is our top priority.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-primary text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Home</Link></li>
              <li><Link href="/#about" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Services</Link></li>
              <li><Link href="/#doctors" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Doctors</Link></li>
              <li><Link href="/#reviews" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">General Consultation</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Dental Care</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Cardiology</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Pediatrics</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Laboratory Testing</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors flex items-center before:content-['›'] before:mr-2 before:text-primary">Telemedicine</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for health tips and updates.</p>
            <form className="flex mb-6">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 w-full text-sm focus:outline-none focus:border-primary text-white"
              />
              <button 
                type="submit" 
                className="bg-primary text-white px-4 py-2 rounded-r-md text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2024 HealthCare Clinic. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
