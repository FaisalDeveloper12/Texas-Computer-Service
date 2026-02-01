
import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

const ContactSection: React.FC = () => {
  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-chat'));
  };

  return (
    <section id="contact" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header Content */}
        <div className="text-center mb-16">
          <span className="text-blue-600 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">Get In Touch</span>
          <h2 className="text-[40px] font-bold text-slate-950 mb-6 tracking-tight">Contact Us</h2>
          <p className="text-slate-500 text-[16px] max-w-2xl mx-auto leading-relaxed font-normal">
            Have questions about our services or need technical support? Contact our friendly team today for fast, helpful assistance.
          </p>
        </div>

        {/* Contact Split Card - Width adjusted to align with header/hero container */}
        <div className="w-full mb-16 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-white flex flex-col lg:flex-row">
          
          {/* Left Side: Contact Information (Blue) */}
          <div className="lg:w-[40%] bg-[#1d4ed8] p-10 lg:p-12 text-white">
            <h3 className="text-[22px] font-bold mb-4">Contact Information</h3>
            <p className="text-blue-100 text-[14px] leading-relaxed mb-10 opacity-90">
              Fill out the form or contact us directly using the information below.
            </p>

            <div className="space-y-10">
              {/* Location */}
              <div className="flex items-start space-x-5">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-[16px] font-bold mb-1">Our Location</h4>
                  <p className="text-blue-50 text-[14px] leading-relaxed opacity-90">
                    7300 E Trimmier Rd, Killeen, TX 76542
                  </p>
                  <a href="#" className="inline-flex items-center space-x-1 text-[13px] text-blue-200 hover:text-white transition-colors mt-1 font-medium underline underline-offset-4 decoration-blue-400">
                    <span>View on map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-5">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-[16px] font-bold mb-1">Phone Number</h4>
                  <p className="text-blue-50 text-[14px] leading-relaxed opacity-90">
                    (254) 200-2600
                  </p>
                  <p className="text-blue-200 text-[13px] mt-0.5 opacity-80">
                    Mon-Fri from 8am to 5pm
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start space-x-5">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-[16px] font-bold mb-1">Business Hours</h4>
                  <div className="text-blue-50 text-[14px] space-y-0.5 opacity-90">
                    <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p>Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Message Area (White) */}
          <div className="lg:w-[60%] p-10 lg:p-16 flex flex-col items-center justify-center text-center">
            <h3 className="text-[24px] font-bold text-slate-900 mb-6">Send Us a Message</h3>
            <p className="text-slate-500 text-[16px] leading-relaxed max-w-md mb-10">
              Our chat support is available to assist you with any questions or concerns. Click the button below to start a conversation with our team.
            </p>
            <button 
              onClick={openChat}
              className="px-10 py-4 bg-[#1d4ed8] text-white rounded-lg font-bold text-[15px] hover:bg-blue-800 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              Start Chat Support
            </button>
          </div>
        </div>

        {/* Map Container - Width adjusted to align with header/hero container */}
        <div className="w-full rounded-2xl overflow-hidden border border-slate-100 shadow-xl h-[450px] relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3434.7174304414063!2d-97.712613!3d31.060124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8645474c6d3136a5%3A0x673c6838a3707e71!2s7300%20E%20Trimmier%20Rd%2C%20Killeen%2C%20TX%2076542!5e0!3m2!1sen!2sus!4v1715421234567!5m2!1sen!2sus" 
            className="w-full h-full grayscale-[0.2] opacity-90"
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          
          {/* Exact Map UI Overlay from screenshot */}
          <div className="absolute top-4 left-4 bg-white p-4 rounded-md shadow-lg border border-slate-200 hidden md:block max-w-[240px]">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h5 className="text-[13px] font-bold text-slate-900 leading-tight">7300 E Trimmier Rd</h5>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">7300 E Trimmier Rd, Killeen, TX 76542</p>
              </div>
              <div className="text-center ml-4">
                <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-1">
                  <ExternalLink className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-[10px] text-blue-600 font-bold uppercase tracking-tight">Directions</span>
              </div>
            </div>
            <a href="#" className="text-[11px] text-blue-600 font-medium hover:underline">View larger map</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
