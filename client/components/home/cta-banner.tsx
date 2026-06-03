import Image from "next/image";

export default function CTABanner() {
  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#1a56db] dark:bg-[#1e3a8a] rounded-3xl overflow-hidden shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_10%,_transparent_10%)] bg-[length:20px_20px]"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
            {/* Text Content */}
            <div className="p-8 md:p-12 lg:p-16 md:w-2/3 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready To Prioritize Your Health?
              </h2>
              <p className="text-blue-100 text-lg mb-8 max-w-xl">
                Don't wait for symptoms to worsen. Schedule an appointment with our healthcare professionals today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-[#1a56db] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors text-center shadow-lg shadow-white/20">
                  Book Appointment
                </button>
                <button className="bg-transparent text-white border border-white/30 px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors text-center">
                  Contact Us
                </button>
              </div>
            </div>

            {/* Image (hidden on very small screens, visible md and up) */}
            <div className="hidden md:block md:w-1/3 relative h-64 md:h-auto self-end right-0">
               <Image 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop"
                  alt="Doctor with tablet"
                  width={400}
                  height={400}
                  className="object-cover object-top h-full w-full [mask-image:linear-gradient(to_bottom,black,transparent)] scale-110 origin-bottom"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
