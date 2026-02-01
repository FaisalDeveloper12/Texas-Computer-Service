
import React from 'react';

const AssessmentForm: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-[480px] text-slate-900">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 tracking-tight">
        Get Your IT Assessment
      </h2>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="fullName">
            Full Name
          </label>
          <input 
            type="text" 
            id="fullName"
            placeholder="Your name"
            className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="companyName">
            Company Name
          </label>
          <input 
            type="text" 
            id="companyName"
            placeholder="Your company"
            className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="email">
            Email Address
          </label>
          <input 
            type="email" 
            id="email"
            placeholder="your.email@example.com"
            className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="phone">
            Phone Number
          </label>
          <input 
            type="tel" 
            id="phone"
            placeholder="(254) 200-2600"
            className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="help">
            How Can We Help?
          </label>
          <textarea 
            id="help"
            rows={4}
            placeholder="Tell us about your IT needs..."
            className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400 resize-none"
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full mt-2 py-3.5 bg-[#2563eb] text-white rounded-md font-bold text-sm hover:bg-blue-700 transition-colors shadow-md"
        >
          Get Free Assessment
        </button>
      </form>
    </div>
  );
};

export default AssessmentForm;
