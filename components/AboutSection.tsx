
import React from 'react';
import { Users, Clock, Wrench, BadgeCheck } from 'lucide-react';

const AboutSection: React.FC = () => {
  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-chat'));
  };

  return (
    <section id="about" className="py-24 bg-white overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col space-y-8">
            <div>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4 block">About Us</span>
              <h2 className="text-[40px] font-bold text-slate-900 leading-[1.2] mb-6">
                Texas Computer Service: Your Trusted<br />
                Tech Partner Since 2005
              </h2>
              <div className="space-y-4 text-slate-500 leading-relaxed text-[16px]">
                <p>
                  For over 18 years, Texas Computer Service has been providing expert computer repair and IT solutions to homes and businesses throughout Texas. Our team of certified technicians brings decades of combined experience to solve any technical challenge.
                </p>
                <p>
                  We pride ourselves on honest service, transparent pricing, and building long-term relationships with our clients. No technical problem is too big or small for our team to handle.
                </p>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-[16px]">Certified Experts</h4>
                  <p className="text-slate-500 text-[13px] mt-1 leading-snug">Our technicians hold industry-leading certifications</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-[16px]">Fast Turnaround</h4>
                  <p className="text-slate-500 text-[13px] mt-1 leading-snug">Most repairs completed same-day or next-day</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-[16px]">Advanced Tools</h4>
                  <p className="text-slate-500 text-[13px] mt-1 leading-snug">Using the latest diagnostic and repair equipment</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BadgeCheck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-[16px]">Guaranteed Work</h4>
                  <p className="text-slate-500 text-[13px] mt-1 leading-snug">All repairs backed by our 90-day warranty</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={openChat}
                className="px-8 py-3.5 bg-blue-600 text-white rounded-md font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
              >
                Get to Know Us
              </button>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="relative pt-12 lg:pt-0">
            {/* Main Image */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
                alt="Business Handshake" 
                className="w-full h-[540px] object-cover"
              />
            </div>

            {/* Overlapping Card */}
            <div className="absolute -bottom-10 left-0 lg:-left-12 bg-white rounded-xl p-8 shadow-2xl border border-slate-100 w-full max-w-[320px] animate-in slide-in-from-left-4 duration-700">
              <h4 className="text-slate-900 font-bold text-[16px] mb-1">Experience That Matters</h4>
              <p className="text-slate-400 text-[13px] mb-6 font-medium">We've repaired over 50,000 devices</p>
              
              <div className="space-y-3">
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full w-[95%] transition-all duration-1000"></div>
                </div>
                <div className="flex justify-between items-center text-[12px] font-bold">
                  <span className="text-slate-500">Customer Satisfaction</span>
                  <span className="text-slate-900">95%</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
