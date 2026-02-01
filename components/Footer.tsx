
import React from 'react';
import { 
  Monitor, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  ChevronRight, 
  MapPin, 
  Phone 
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0f1c] text-slate-400 py-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded">
                <Monitor className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Texas Computer Service
              </span>
            </div>
            <p className="text-[14px] leading-relaxed max-w-xs">
              Professional computer repair and IT services for homes and businesses in Texas. Quality work, transparent pricing, and exceptional customer service.
            </p>
            <div className="flex items-center space-x-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h4 className="text-white font-bold text-[16px] mb-8">Our Services</h4>
            <ul className="space-y-4">
              {[
                'Computer Repair',
                'Virus Removal',
                'Data Recovery',
                'Network Solutions',
                'Business IT Services',
                'Upgrades & Optimization'
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center space-x-2 text-[14px] hover:text-white transition-colors group">
                    <ChevronRight className="w-3 h-3 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-[16px] mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {[
                'Home',
                'About Us',
                'Services',
                'Testimonials',
                'Contact'
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center space-x-2 text-[14px] hover:text-white transition-colors group">
                    <ChevronRight className="w-3 h-3 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold text-[16px] mb-8">Contact Info</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-[14px] leading-relaxed">
                  7300 E Trimmier Rd<br />
                  Killeen, TX 76542
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <p className="text-[14px]">(254) 200-2600</p>
              </div>
              <div className="pt-2">
                <h5 className="text-white font-bold text-[14px] mb-3">Business Hours</h5>
                <div className="text-[14px] space-y-1">
                  <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p>Saturday - Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-slate-800 mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[13px]">
            &copy; 2026 Texas Computer Service. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 text-[13px]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
