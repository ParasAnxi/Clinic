import { Phone, Clock, FileText, Mail } from "lucide-react";

export default function Topbar() {
  return (
    <div className="bg-secondary text-secondary-foreground py-2 px-4 md:px-8 text-sm flex flex-col sm:flex-row justify-between items-center hidden md:flex border-b border-border">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4 text-primary" />
          <span>Emergency: +91 98765 43210</span>
        </div>
        <div className="hidden lg:flex items-center space-x-2">
          <Clock className="w-4 h-4 text-primary" />
          <span>Mon - Sat: 8:00 AM - 7:00 PM</span>
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <div className="hidden lg:flex items-center space-x-2">
          <FileText className="w-4 h-4 text-primary" />
          <span>Reports in: 24 Hours</span>
        </div>
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4 text-primary" />
          <span>info@healthcareclinic.com</span>
        </div>
      </div>
    </div>
  );
}
