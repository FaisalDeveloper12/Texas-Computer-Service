
import React from 'react';
import { ArrowRight, Shield, Layers, Cpu } from 'lucide-react';
import AssessmentForm from './AssessmentForm';

const Hero: React.FC = () => {
  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-chat'));
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Precise Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2062&auto=format&fit=crop" 
          alt="Workstation with code" 
          className="w-full h-full object-cover blur-[2px]"
        />
        {/* Dark Blue Overlay as seen in reference */}
        <div className="absolute inset-0 bg-[#0f172a]/80 bg-gradient-to-r from-[#1e3a8a]/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          {/* Blue Badge */}
          <div className="inline-block px-4 py-2 bg-blue-600/30 rounded-full border border-blue-500/30 text-xs font-semibold text-white">
            Your Trusted Managed Service Provider
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1]">
            Modern IT Solutions for<br />
            <span className="text-[#7dd3fc]">Growing Businesses</span>
          </h1>

          {/* Description */}
          <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
            Comprehensive managed IT services, AI automation, and 3CX VOIP solutions to transform and secure your business.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={openChat}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-3 bg-white text-blue-600 border border-white rounded-md font-semibold hover:bg-gray-100 transition-colors">
              Our Solutions
            </button>
          </div>

          {/* Bottom Icons */}
          <div className="flex items-center space-x-10 pt-10">
            <div className="flex items-center space-x-2 text-slate-200">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">24/7 Monitoring</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-200">
              <Layers className="w-5 h-5" />
              <span className="text-sm font-medium">Managed Services</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-200">
              <Cpu className="w-5 h-5" />
              <span className="text-sm font-medium">AI Solutions</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="lg:col-span-5 flex justify-end">
          <AssessmentForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
