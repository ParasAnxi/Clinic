import { FlaskConical, LayoutDashboard, FileText, Package, Grid, Calendar, Home, FileSpreadsheet, Users, CreditCard, Star, Bell, BarChart2, CalendarCheck, DollarSign, DownloadCloud, Settings, Users2, Building2, Sliders, Menu, ChevronDown, ChevronRight, Plus, Download, TrendingUp, MoreVertical, Activity, HeartPulse } from "lucide-react";
import Image from "next/image";

export default function AdminPage() {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#0f172a] overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a56db] dark:bg-[#0b1120] text-white flex flex-col hidden lg:flex h-full overflow-y-auto">
        <div className="p-6 flex items-center space-x-3 mb-6">
          <div className="bg-white p-2 rounded-lg text-[#1a56db]">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">HealthCare Lab</h1>
            <p className="text-xs text-blue-200">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <a href="#" className="flex items-center space-x-3 bg-blue-600 dark:bg-blue-900/50 px-4 py-3 rounded-lg text-white font-medium mb-4 shadow-sm">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </a>

          <div className="mb-4">
            <p className="text-xs font-semibold text-blue-300 dark:text-slate-400 uppercase tracking-wider mb-2 px-4">Manage</p>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <FlaskConical className="w-5 h-5" /><span>Tests</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Package className="w-5 h-5" /><span>Packages</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Grid className="w-5 h-5" /><span>Categories</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Calendar className="w-5 h-5" /><span>Appointments</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Home className="w-5 h-5" /><span>Home Collections</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <FileSpreadsheet className="w-5 h-5" /><span>Reports</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Users className="w-5 h-5" /><span>Customers</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <CreditCard className="w-5 h-5" /><span>Payments</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Star className="w-5 h-5" /><span>Reviews</span>
            </a>
            <a href="#" className="flex items-center justify-between px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <div className="flex items-center space-x-3"><Bell className="w-5 h-5" /><span>Notifications</span></div>
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">8</span>
            </a>
          </div>

          <div className="mb-4">
            <p className="text-xs font-semibold text-blue-300 dark:text-slate-400 uppercase tracking-wider mb-2 px-4">Reports & Analytics</p>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <BarChart2 className="w-5 h-5" /><span>Analytics</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <CalendarCheck className="w-5 h-5" /><span>Test Bookings</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <DollarSign className="w-5 h-5" /><span>Revenue Reports</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <DownloadCloud className="w-5 h-5" /><span>Export Data</span>
            </a>
          </div>
          
          <div className="mb-8">
            <p className="text-xs font-semibold text-blue-300 dark:text-slate-400 uppercase tracking-wider mb-2 px-4">Settings</p>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Settings className="w-5 h-5" /><span>Settings</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Users2 className="w-5 h-5" /><span>Users & Roles</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Building2 className="w-5 h-5" /><span>Lab Profile</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-2.5 text-blue-100 hover:bg-blue-700 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Sliders className="w-5 h-5" /><span>General Settings</span>
            </a>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-[#1e293b] border-b border-border flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center">
            <button className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 lg:hidden">
              <Menu className="w-6 h-6" />
            </button>
            <button className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hidden lg:block">
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative cursor-pointer">
              <Bell className="w-6 h-6 text-slate-500" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-[#1e293b]">8</span>
            </div>
            
            <div className="flex items-center space-x-3 cursor-pointer pl-6 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-sm text-foreground leading-tight">Dr. Admin</p>
                <p className="text-xs text-muted-foreground">Super Admin</p>
              </div>
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-border">
                <Image 
                  src="https://images.unsplash.com/photo-1612349317150-e410f624c4a5?q=80&w=100&auto=format&fit=crop"
                  alt="Admin Profile"
                  fill
                  className="object-cover"
                />
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </header>

        {/* Dashboard Content Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">Dashboard</h2>
              <p className="text-muted-foreground text-sm">Welcome back, Admin! Here's what's happening today.</p>
            </div>
            <div className="flex space-x-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 shadow-sm">
                <Plus className="w-4 h-4" /><span>Add New Test</span>
              </button>
              <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-white dark:bg-slate-800 border border-border text-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm">
                <Plus className="w-4 h-4 text-primary" /><span>Add Package</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-white dark:bg-slate-800 border border-border text-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm">
                <Download className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline">Export Report</span>
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {[
              { title: "Total Tests", value: "128", sub: "Active Tests", icon: <FileText className="text-blue-600" />, bg: "bg-blue-100 dark:bg-blue-900/30", color: "text-blue-600", trend: "+12%" },
              { title: "Total Bookings", value: "1,248", sub: "This Month", icon: <Calendar className="text-green-600" />, bg: "bg-green-100 dark:bg-green-900/30", color: "text-green-600", trend: "+18%" },
              { title: "Total Revenue", value: "₹3,24,560", sub: "This Month", icon: <DollarSign className="text-orange-600" />, bg: "bg-orange-100 dark:bg-orange-900/30", color: "text-orange-600", trend: "+22%" },
              { title: "Total Customers", value: "2,453", sub: "Total Registered", icon: <Users className="text-purple-600" />, bg: "bg-purple-100 dark:bg-purple-900/30", color: "text-purple-600", trend: "+16%" },
              { title: "Reports Generated", value: "1,089", sub: "This Month", icon: <FileSpreadsheet className="text-teal-600" />, bg: "bg-teal-100 dark:bg-teal-900/30", color: "text-teal-600", trend: "+14%" },
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                  <div className="flex items-center text-xs">
                    <span className="text-green-500 font-bold flex items-center"><TrendingUp className="w-3 h-3 mr-1" />{stat.trend}</span>
                    <span className="text-slate-400 ml-1">vs last month</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column (Spans 2) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Recent Appointments */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="p-6 border-b border-border flex justify-between items-center">
                  <h3 className="font-bold text-lg text-foreground">Recent Appointments</h3>
                  <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50">
                      <tr>
                        <th className="px-6 py-4 font-medium">Patient Name</th>
                        <th className="px-6 py-4 font-medium">Test / Package</th>
                        <th className="px-6 py-4 font-medium">Date & Time</th>
                        <th className="px-6 py-4 font-medium">Type</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                        <td className="px-6 py-4 font-medium text-foreground">Rahul Sharma</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Complete Blood Count (CBC)</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">20 May 2025<br/>10:00 AM</td>
                        <td className="px-6 py-4"><span className="flex items-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded text-xs font-medium w-max"><Building2 className="w-3 h-3 mr-1"/>Center Visit</span></td>
                        <td className="px-6 py-4"><span className="text-green-600 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full text-xs font-medium">Confirmed</span></td>
                        <td className="px-6 py-4 text-center"><button><MoreVertical className="w-5 h-5 text-slate-400"/></button></td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                        <td className="px-6 py-4 font-medium text-foreground">Priya Verma</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Thyroid Profile (T3, T4)</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">20 May 2025<br/>11:30 AM</td>
                        <td className="px-6 py-4"><span className="flex items-center text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-2 py-1 rounded text-xs font-medium w-max"><Home className="w-3 h-3 mr-1"/>Home Collection</span></td>
                        <td className="px-6 py-4"><span className="text-green-600 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full text-xs font-medium">Confirmed</span></td>
                        <td className="px-6 py-4 text-center"><button><MoreVertical className="w-5 h-5 text-slate-400"/></button></td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                        <td className="px-6 py-4 font-medium text-foreground">Amit Kumar</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Lipid Profile</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">20 May 2025<br/>01:00 PM</td>
                        <td className="px-6 py-4"><span className="flex items-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded text-xs font-medium w-max"><Building2 className="w-3 h-3 mr-1"/>Center Visit</span></td>
                        <td className="px-6 py-4"><span className="text-orange-600 bg-orange-50 dark:bg-orange-900/20 px-2.5 py-1 rounded-full text-xs font-medium">Pending</span></td>
                        <td className="px-6 py-4 text-center"><button><MoreVertical className="w-5 h-5 text-slate-400"/></button></td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                        <td className="px-6 py-4 font-medium text-foreground">Neha Singh</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Executive Health Pkg</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">21 May 2025<br/>09:00 AM</td>
                        <td className="px-6 py-4"><span className="flex items-center text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-2 py-1 rounded text-xs font-medium w-max"><Home className="w-3 h-3 mr-1"/>Home Collection</span></td>
                        <td className="px-6 py-4"><span className="text-green-600 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full text-xs font-medium">Confirmed</span></td>
                        <td className="px-6 py-4 text-center"><button><MoreVertical className="w-5 h-5 text-slate-400"/></button></td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/20">
                        <td className="px-6 py-4 font-medium text-foreground">Vikas Patel</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Liver Function Test</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">21 May 2025<br/>02:30 PM</td>
                        <td className="px-6 py-4"><span className="flex items-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded text-xs font-medium w-max"><Building2 className="w-3 h-3 mr-1"/>Center Visit</span></td>
                        <td className="px-6 py-4"><span className="text-red-600 bg-red-50 dark:bg-red-900/20 px-2.5 py-1 rounded-full text-xs font-medium">Cancelled</span></td>
                        <td className="px-6 py-4 text-center"><button><MoreVertical className="w-5 h-5 text-slate-400"/></button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Grid for Popular Tests and Packages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Popular Tests */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-border flex justify-between items-center">
                    <h3 className="font-bold text-lg text-foreground">Popular Tests</h3>
                    <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
                  </div>
                  <div className="p-6 space-y-5">
                    {[
                      {name: "Complete Blood Count (CBC)", bookings: "245", rev: "₹97,755", icon: <FlaskConical className="text-blue-500 w-5 h-5"/>, bg: "bg-blue-50 dark:bg-blue-900/20"},
                      {name: "Thyroid Profile (T3, T4, TSH)", bookings: "198", rev: "₹1,38,402", icon: <Activity className="text-teal-500 w-5 h-5"/>, bg: "bg-teal-50 dark:bg-teal-900/20"},
                      {name: "Lipid Profile", bookings: "176", rev: "₹1,40,624", icon: <HeartPulse className="text-red-500 w-5 h-5"/>, bg: "bg-red-50 dark:bg-red-900/20"},
                      {name: "HbA1c Diabetes Test", bookings: "162", rev: "₹96,876", icon: <Activity className="text-orange-500 w-5 h-5"/>, bg: "bg-orange-50 dark:bg-orange-900/20"},
                      {name: "Liver Function Test", bookings: "150", rev: "₹1,34,850", icon: <FlaskConical className="text-purple-500 w-5 h-5"/>, bg: "bg-purple-50 dark:bg-purple-900/20"},
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${item.bg}`}>{item.icon}</div>
                          <span className="font-medium text-sm text-foreground">{item.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">{item.bookings}</p>
                          <p className="text-xs text-muted-foreground">{item.rev}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Packages */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-border flex justify-between items-center">
                    <h3 className="font-bold text-lg text-foreground">Recent Packages</h3>
                    <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
                  </div>
                  <div className="p-6 space-y-5">
                    {[
                      {name: "Basic Health Package", price: "₹1,999", bookings: "112", status: "Active"},
                      {name: "Executive Health Package", price: "₹4,999", bookings: "95", status: "Active"},
                      {name: "Senior Citizen Package", price: "₹3,999", bookings: "76", status: "Active"},
                      {name: "Women Health Package", price: "₹3,499", bookings: "45", status: "Active"},
                      {name: "Diabetes Care Package", price: "₹2,499", bookings: "38", status: "Active"},
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div>
                          <span className="font-medium text-sm text-foreground block mb-0.5">{item.name}</span>
                          <span className="text-xs text-muted-foreground">{item.price}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm font-medium text-foreground">{item.bookings}</span>
                          <span className="text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded text-xs font-medium">{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              
              {/* Bookings Overview (Line Chart Mockup) */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm overflow-hidden p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg text-foreground">Bookings Overview</h3>
                  <select className="bg-slate-50 dark:bg-slate-900 border border-border text-xs rounded-md px-2 py-1 outline-none">
                    <option>This Month</option>
                    <option>Last Month</option>
                  </select>
                </div>
                {/* SVG Graph Placeholder */}
                <div className="h-48 w-full border-b border-border/50 mb-4 relative flex items-end">
                   {/* Just a stylized SVG line to mimic the chart */}
                   <svg viewBox="0 0 400 150" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                     <path d="M0,100 L40,60 L80,80 L120,40 L160,20 L200,60 L240,40 L280,70 L320,30 L360,10 L400,40 L400,150 L0,150 Z" fill="rgba(37,99,235,0.1)" />
                     <path d="M0,100 L40,60 L80,80 L120,40 L160,20 L200,60 L240,40 L280,70 L320,30 L360,10 L400,40" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                     {/* Dots */}
                     <circle cx="40" cy="60" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="80" cy="80" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="120" cy="40" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="160" cy="20" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="200" cy="60" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="240" cy="40" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="280" cy="70" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="320" cy="30" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                     <circle cx="360" cy="10" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
                   </svg>
                </div>
                <div className="grid grid-cols-4 text-center divide-x divide-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Total</p>
                    <p className="font-bold text-foreground">1,248</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Center</p>
                    <p className="font-bold text-foreground">842</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Home</p>
                    <p className="font-bold text-foreground">406</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Cancelled</p>
                    <p className="font-bold text-foreground">32</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm p-6">
                <h3 className="font-bold text-lg text-foreground mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border hover:border-primary hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors group">
                    <FlaskConical className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform"/>
                    <span className="text-xs font-medium text-foreground">Add Test</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border hover:border-primary hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors group">
                    <Package className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform"/>
                    <span className="text-xs font-medium text-foreground">Add Package</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border hover:border-primary hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors group">
                    <Calendar className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform"/>
                    <span className="text-xs font-medium text-foreground">View Appts</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-border hover:border-primary hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors group">
                    <Home className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform"/>
                    <span className="text-xs font-medium text-foreground">Home Visit</span>
                  </button>
                </div>
              </div>

              {/* Upcoming Reminders */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-border shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg text-foreground">Upcoming Reminders</h3>
                  <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 p-3 rounded-xl border border-border bg-slate-50 dark:bg-slate-900/50">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg"><Calendar className="w-5 h-5 text-blue-600"/></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground leading-tight mb-1">123 Appointments scheduled for tomorrow</p>
                      <p className="text-xs text-muted-foreground">21 May 2025</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 self-center"/>
                  </div>
                  <div className="flex items-start space-x-4 p-3 rounded-xl border border-border bg-slate-50 dark:bg-slate-900/50">
                    <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg"><FileSpreadsheet className="w-5 h-5 text-orange-600"/></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground leading-tight mb-1">45 Reports pending to be verified</p>
                      <p className="text-xs text-muted-foreground">Verify and approve reports</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 self-center"/>
                  </div>
                  <div className="flex items-start space-x-4 p-3 rounded-xl border border-border bg-slate-50 dark:bg-slate-900/50">
                    <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg"><Home className="w-5 h-5 text-purple-600"/></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground leading-tight mb-1">12 Home Collections assigned</p>
                      <p className="text-xs text-muted-foreground">View and manage assignments</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 self-center"/>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
