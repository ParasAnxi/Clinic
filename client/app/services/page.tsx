import { Search, ChevronRight, Activity, Droplet, HeartPulse, Stethoscope, FileText, CheckCircle2, FlaskConical, MapPin, Phone, Mail, Clock, ShieldCheck, Home as HomeIcon, Zap, Smartphone, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-50 dark:bg-blue-900/10 py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center relative z-10">
          <div className="lg:w-3/5 lg:pr-12 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f172a] dark:text-white leading-tight mb-6">
              Diagnostic Tests & <br />
              <span className="text-primary">Health Checkups</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl">
              Get accurate diagnostics and preventive health screenings from certified healthcare professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="bg-primary text-white px-8 py-3.5 rounded-lg font-medium shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Book a Test</span>
              </button>
              <button className="bg-white dark:bg-slate-800 text-primary border border-border px-8 py-3.5 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                View All Services
              </button>
            </div>
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 bg-white dark:bg-slate-800 border border-border px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>NABL Certified Lab</span>
              </div>
              <div className="flex items-center space-x-2 bg-white dark:bg-slate-800 border border-border px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>Same-Day Reports</span>
              </div>
              <div className="flex items-center space-x-2 bg-white dark:bg-slate-800 border border-border px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
                <HomeIcon className="w-4 h-4 text-green-600" />
                <span>Home Sample Collection</span>
              </div>
              <div className="flex items-center space-x-2 bg-white dark:bg-slate-800 border border-border px-3 py-1.5 rounded-md text-sm font-medium shadow-sm">
                <FlaskConical className="w-4 h-4 text-purple-600" />
                <span>Experienced Technicians</span>
              </div>
            </div>
          </div>
          <div className="lg:w-2/5 relative">
            {/* Trust Badge */}
            <div className="absolute top-10 -left-10 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl z-20 border border-border animate-pulse">
              <p className="text-xs text-slate-500 font-medium mb-1">Trusted by</p>
              <p className="font-bold text-xl text-primary mb-2">10,000+ <span className="text-sm font-normal text-slate-700 dark:text-slate-300">Happy Patients</span></p>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white dark:border-slate-800"></div>
                <div className="w-8 h-8 rounded-full bg-green-200 border-2 border-white dark:border-slate-800"></div>
                <div className="w-8 h-8 rounded-full bg-purple-200 border-2 border-white dark:border-slate-800"></div>
                <div className="w-8 h-8 rounded-full bg-orange-200 border-2 border-white dark:border-slate-800"></div>
              </div>
            </div>
            <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-2xl">
               <Image 
                  src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop"
                  alt="Scientist looking through microscope"
                  fill
                  className="object-cover"
                  priority
               />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-border p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search tests, packages..." 
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="bg-primary text-white px-8 py-3.5 rounded-lg font-medium shadow-md hover:bg-primary/90 flex items-center justify-center space-x-2">
            <Search className="w-5 h-5" />
            <span>Search</span>
          </button>
        </div>

        <div className="flex overflow-x-auto py-6 gap-3 hide-scrollbar">
          <button className="whitespace-nowrap px-4 py-2 bg-blue-100 dark:bg-blue-900/40 text-primary border border-blue-200 dark:border-blue-800 rounded-full text-sm font-medium flex items-center space-x-2">
            <Activity className="w-4 h-4" /> <span>All Tests</span>
          </button>
          <button className="whitespace-nowrap px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-border rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-slate-50">
            <Droplet className="w-4 h-4 text-red-500" /> <span>Blood Tests</span>
          </button>
          <button className="whitespace-nowrap px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-border rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-slate-50">
            <Stethoscope className="w-4 h-4 text-blue-500" /> <span>Health Checkups</span>
          </button>
          <button className="whitespace-nowrap px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-border rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-slate-50">
            <Activity className="w-4 h-4 text-orange-500" /> <span>Diabetes Tests</span>
          </button>
          <button className="whitespace-nowrap px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-border rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-slate-50">
            <HeartPulse className="w-4 h-4 text-red-500" /> <span>Heart Screening</span>
          </button>
        </div>
      </div>

      {/* Popular Diagnostic Tests */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-foreground">Popular Diagnostic Tests</h2>
          <a href="#" className="text-primary font-medium flex items-center text-sm hover:underline">
            View All Tests <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Card 1 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="bg-red-50 dark:bg-red-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Droplet className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="font-bold text-lg mb-1 leading-tight">Complete Blood Count (CBC)</h3>
            <p className="text-xs text-red-500 font-medium mb-4">Blood Test</p>
            <div className="text-2xl font-bold text-foreground mb-4">₹399</div>
            
            <div className="flex justify-between text-xs text-slate-500 mb-4 border-b border-border pb-4">
              <div><span className="block mb-1">Report Time</span><span className="font-semibold text-foreground">24 Hours</span></div>
              <div><span className="block mb-1">Fasting Required</span><span className="font-semibold text-foreground">No</span></div>
            </div>
            
            <div className="mb-6 flex-1">
              <p className="text-xs font-semibold mb-2">Includes</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Hemoglobin</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />WBC Count</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />RBC Count</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Platelets</li>
              </ul>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20">View Details</button>
              <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90">Book Test</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="bg-purple-50 dark:bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="font-bold text-lg mb-1 leading-tight">Thyroid Profile (T3, T4, TSH)</h3>
            <p className="text-xs text-purple-500 font-medium mb-4">Thyroid Test</p>
            <div className="text-2xl font-bold text-foreground mb-4">₹699</div>
            
            <div className="flex justify-between text-xs text-slate-500 mb-4 border-b border-border pb-4">
              <div><span className="block mb-1">Report Time</span><span className="font-semibold text-foreground">24 Hours</span></div>
              <div><span className="block mb-1">Fasting Required</span><span className="font-semibold text-foreground">No</span></div>
            </div>
            
            <div className="mb-6 flex-1">
              <p className="text-xs font-semibold mb-2">Includes</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Total T3</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Total T4</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />TSH</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Free T3, Free T4</li>
              </ul>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20">View Details</button>
              <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90">Book Test</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="bg-orange-50 dark:bg-orange-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="font-bold text-lg mb-1 leading-tight">HbA1c Diabetes Test</h3>
            <p className="text-xs text-orange-500 font-medium mb-4">Diabetes Screening</p>
            <div className="text-2xl font-bold text-foreground mb-4">₹599</div>
            
            <div className="flex justify-between text-xs text-slate-500 mb-4 border-b border-border pb-4">
              <div><span className="block mb-1">Report Time</span><span className="font-semibold text-foreground">Same Day</span></div>
              <div><span className="block mb-1">Fasting Required</span><span className="font-semibold text-foreground">No</span></div>
            </div>
            
            <div className="mb-6 flex-1">
              <p className="text-xs font-semibold mb-2">Includes</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />HbA1c</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Estimated Avg. Glucose</li>
              </ul>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20">View Details</button>
              <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90">Book Test</button>
            </div>
          </div>
          
           {/* Card 4 */}
           <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col hidden lg:flex">
            <div className="bg-red-50 dark:bg-red-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <HeartPulse className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="font-bold text-lg mb-1 leading-tight">Lipid Profile</h3>
            <p className="text-xs text-red-500 font-medium mb-4">Heart Health Test</p>
            <div className="text-2xl font-bold text-foreground mb-4">₹799</div>
            <div className="flex justify-between text-xs text-slate-500 mb-4 border-b border-border pb-4">
              <div><span className="block mb-1">Report Time</span><span className="font-semibold text-foreground">24 Hours</span></div>
              <div><span className="block mb-1">Fasting Required</span><span className="font-semibold text-foreground">Yes</span></div>
            </div>
            <div className="mb-6 flex-1">
              <p className="text-xs font-semibold mb-2">Includes</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />Total Cholesterol</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />HDL Cholesterol</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2 border border-primary text-primary rounded-lg text-sm font-medium">View</button>
              <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium">Book</button>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col hidden lg:flex">
            <div className="bg-orange-50 dark:bg-orange-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FlaskConical className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="font-bold text-lg mb-1 leading-tight">Liver Function Test</h3>
            <p className="text-xs text-orange-500 font-medium mb-4">Organ Health</p>
            <div className="text-2xl font-bold text-foreground mb-4">₹899</div>
            <div className="flex justify-between text-xs text-slate-500 mb-4 border-b border-border pb-4">
              <div><span className="block mb-1">Report Time</span><span className="font-semibold text-foreground">24 Hours</span></div>
              <div><span className="block mb-1">Fasting Required</span><span className="font-semibold text-foreground">Yes</span></div>
            </div>
            <div className="mb-6 flex-1">
              <p className="text-xs font-semibold mb-2">Includes</p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />SGOT</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />SGPT</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2 border border-primary text-primary rounded-lg text-sm font-medium">View</button>
              <button className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium">Book</button>
            </div>
          </div>

        </div>
      </div>

      {/* Health Checkup Packages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-slate-50 dark:bg-slate-900/50 rounded-3xl mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-foreground">Preventive Health Checkup Packages</h2>
          <a href="#" className="text-primary font-medium flex items-center text-sm hover:underline">
            View All Packages <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Package 1 */}
          <div className="bg-gradient-to-b from-green-50 to-white dark:from-green-900/20 dark:to-slate-800 rounded-2xl border border-green-100 dark:border-green-900 overflow-hidden shadow-sm flex flex-col">
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-2">Basic Health Package</h3>
              <div className="text-3xl font-bold text-foreground mb-1">₹1,999</div>
              <p className="text-sm text-green-600 font-medium mb-6">Ideal for individuals</p>
              
              <p className="text-xs font-semibold mb-3 text-slate-500 uppercase">Includes</p>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />Complete Blood Count (CBC)</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />Fasting Blood Sugar</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />Lipid Profile</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />Liver Function Test</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3.5 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors">Book Package</button>
            </div>
          </div>

          {/* Package 2 */}
          <div className="bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800 rounded-2xl border border-blue-200 dark:border-blue-900 overflow-hidden shadow-md relative transform scale-105 z-10 flex flex-col">
            <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Most Popular</div>
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold text-primary mb-2">Executive Health Package</h3>
              <div className="text-3xl font-bold text-foreground mb-1">₹4,999</div>
              <p className="text-sm text-primary font-medium mb-6">For complete screening</p>
              
              <p className="text-xs font-semibold mb-3 text-slate-500 uppercase">Includes</p>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />40+ Tests</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />ECG</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />Diabetes Profile</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />Thyroid Profile</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />Vitamin D</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3.5 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">Book Package</button>
            </div>
          </div>

          {/* Package 3 */}
          <div className="bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-slate-800 rounded-2xl border border-purple-100 dark:border-purple-900 overflow-hidden shadow-sm flex flex-col">
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold text-purple-700 dark:text-purple-400 mb-2">Senior Citizen Package</h3>
              <div className="text-3xl font-bold text-foreground mb-1">₹3,999</div>
              <p className="text-sm text-purple-600 font-medium mb-6">For 60+ individuals</p>
              
              <p className="text-xs font-semibold mb-3 text-slate-500 uppercase">Includes</p>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-purple-500 mr-3 shrink-0" />Cardiac Screening</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-purple-500 mr-3 shrink-0" />Diabetes Panel</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-purple-500 mr-3 shrink-0" />Bone Health Tests</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 text-purple-500 mr-3 shrink-0" />Kidney & Liver Tests</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3.5 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors">Book Package</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
