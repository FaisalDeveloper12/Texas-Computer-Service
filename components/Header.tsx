
import React, { useState, useEffect } from 'react';
import { Monitor, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const openChat = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-chat'));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceItems = [
    'PC Repair',
    'Virus Removal',
    'Data Recovery',
    'Network Setup',
    'Business Services'
  ];

  const downloadItems = [
    'Windows',
    'macOS'
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-md py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2">
          <div className="bg-blue-600 p-1.5 rounded shadow-sm">
            <Monitor className="w-5 h-5 text-white" fill="white" />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
            isScrolled ? 'text-slate-900' : 'text-white'
          }`}>
            Texas Computer Service
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <a 
            href="#home" 
            className={`text-sm font-semibold transition-colors duration-300 ${
              isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
            }`}
          >
            Home
          </a>

          {/* Services Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div 
              className={`flex items-center space-x-1 cursor-pointer font-semibold text-sm transition-colors duration-300 py-2 ${
                isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </div>
            {/* Dropdown Menu */}
            <div className={`absolute top-full left-0 w-52 bg-white rounded-lg shadow-xl py-2 mt-1 transition-all duration-200 ${
              activeDropdown === 'services' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
            }`}>
              {serviceItems.map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600 text-sm font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Downloads Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown('downloads')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div 
              className={`flex items-center space-x-1 cursor-pointer font-semibold text-sm transition-colors duration-300 py-2 ${
                isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
              }`}
            >
              <span>Downloads</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'downloads' ? 'rotate-180' : ''}`} />
            </div>
            {/* Dropdown Menu */}
            <div className={`absolute top-full left-0 w-40 bg-white rounded-lg shadow-xl py-2 mt-1 transition-all duration-200 ${
              activeDropdown === 'downloads' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
            }`}>
              {downloadItems.map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600 text-sm font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <a 
            href="#about" 
            className={`text-sm font-semibold transition-colors duration-300 ${
              isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
            }`}
          >
            About
          </a>
          <a 
            href="#testimonials" 
            className={`text-sm font-semibold transition-colors duration-300 ${
              isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
            }`}
          >
            Testimonials
          </a>
          <a 
            href="#contact" 
            onClick={openChat}
            className={`text-sm font-semibold transition-colors duration-300 ${
              isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white hover:opacity-80'
            }`}
          >
            Contact
          </a>
          
          <button 
            onClick={() => openChat()}
            className={`ml-4 px-6 py-2.5 text-sm font-bold rounded-md transition-all duration-300 active:scale-95 ${
            isScrolled 
              ? 'text-white bg-blue-600 hover:bg-blue-700 shadow-md' 
              : 'text-blue-600 bg-white hover:bg-gray-100 shadow-lg'
          }`}>
            Book Service
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
