
import React, { useState } from 'react';
import { 
  Monitor, 
  Cpu, 
  Phone, 
  Shield, 
  Cloud, 
  Wrench, 
  ArrowRight, 
  ChevronDown, 
  Clock,
  DollarSign
} from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  colorClass: string;
  hoverClass: string;
  iconColor: string;
  bullets: string[];
}

const services: Service[] = [
  {
    id: 'managed-it',
    title: 'Managed IT Services',
    description: 'Comprehensive IT management and support for your business. 24/7 monitoring, maintenance, and proactive solutions to keep your systems running smoothly.',
    icon: Monitor,
    colorClass: 'bg-blue-50',
    hoverClass: 'group-hover:bg-[#2563eb]',
    iconColor: 'text-blue-600',
    bullets: [
      'Proactive system monitoring and maintenance',
      'Regular security updates and patch management',
      'Network infrastructure management',
      'Help desk and technical support',
      'Data backup and disaster recovery',
      'IT asset management and inventory tracking',
      'Performance optimization and troubleshooting',
      'Monthly IT health reports and analytics'
    ]
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description: 'Streamline your business operations with cutting-edge AI solutions. Automated workflows, intelligent data processing, and smart business analytics.',
    icon: Cpu,
    colorClass: 'bg-purple-50',
    hoverClass: 'group-hover:bg-purple-600',
    iconColor: 'text-purple-600',
    bullets: [
      'Custom AI solution development',
      'Process automation implementation',
      'Machine learning model integration',
      'Natural language processing solutions',
      'Automated data analysis and reporting',
      'AI-powered customer service tools',
      'Predictive maintenance systems',
      'Business intelligence automation'
    ]
  },
  {
    id: 'voip',
    title: '3CX VOIP Solutions',
    description: 'Enterprise-grade phone systems with 3CX. Advanced call management, video conferencing, and unified communications for modern businesses.',
    icon: Phone,
    colorClass: 'bg-green-50',
    hoverClass: 'group-hover:bg-green-600',
    iconColor: 'text-green-600',
    bullets: [
      'Complete VOIP system setup and configuration',
      'Web conferencing and video calls',
      'Mobile device integration',
      'Call center functionality',
      'Advanced call routing and IVR',
      'CRM integration capabilities',
      'Call recording and monitoring',
      'Detailed analytics and reporting'
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Advanced threat protection, security monitoring, and compliance solutions to protect your business from evolving cyber threats.',
    icon: Shield,
    colorClass: 'bg-red-50',
    hoverClass: 'group-hover:bg-red-600',
    iconColor: 'text-red-600',
    bullets: [
      'Network security assessment and monitoring',
      'Firewall configuration and management',
      'Endpoint protection implementation',
      'Security awareness training',
      'Vulnerability scanning and patching',
      'Incident response planning',
      'Data encryption solutions',
      'Compliance management and reporting'
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Strategic cloud migration, management, and optimization services. Leverage the power of cloud computing for better scalability and efficiency.',
    icon: Cloud,
    colorClass: 'bg-blue-50',
    hoverClass: 'group-hover:bg-blue-600',
    iconColor: 'text-blue-600',
    bullets: [
      'Cloud migration strategy and execution',
      'Multi-cloud environment management',
      'Cloud security implementation',
      'Performance optimization',
      'Cost management and optimization',
      'Backup and disaster recovery',
      'Cloud application development',
      'Hybrid cloud solutions'
    ]
  },
  {
    id: 'consulting',
    title: 'IT Consulting',
    description: 'Expert technology consulting to help your business grow. Strategic planning, digital transformation, and IT roadmap development.',
    icon: Wrench,
    colorClass: 'bg-orange-50',
    hoverClass: 'group-hover:bg-orange-600',
    iconColor: 'text-orange-600',
    bullets: [
      'IT strategy development',
      'Digital transformation planning',
      'Technology stack assessment',
      'Infrastructure optimization',
      'Vendor selection and management',
      'IT budget planning',
      'Business continuity planning',
      'Technology training and education'
    ]
  }
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <div className="group bg-white rounded-lg border border-slate-100 p-8 shadow-sm transition-all duration-300 hover:shadow-md flex flex-col h-full">
      {/* Icon with hover background change */}
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 ${service.colorClass} ${service.hoverClass}`}>
        <Icon className={`w-6 h-6 transition-colors duration-300 ${service.iconColor} group-hover:text-white`} />
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
      <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
        {service.description}
      </p>

      {/* Expanded Content */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
        <div className="h-[1px] w-full bg-slate-100 mb-6"></div>
        <ul className="space-y-3">
          {service.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start text-[14px] text-slate-500">
              <span className="mt-[7px] mr-3 w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Toggle Button */}
      <div className="mt-auto">
        {!isExpanded && <div className="h-[1px] w-full bg-slate-100 mb-6"></div>}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 text-[14px] font-semibold text-slate-900 hover:text-blue-600 transition-colors group/btn"
        >
          <span>{isExpanded ? 'Show less' : 'Learn more'}</span>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover/btn:text-blue-600" />
          ) : (
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover/btn:text-blue-600" />
          )}
        </button>
      </div>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-[#2563eb] text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">Our Services</span>
          <h2 className="text-[42px] font-bold text-slate-950 mb-6 tracking-tight leading-tight">Managed IT Solutions</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-normal">
            Comprehensive managed IT services, AI automation, and enterprise communications solutions for modern businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Support Banner - Exact matching of the Blue Banner at bottom */}
        <div className="bg-[#2563eb] rounded-xl p-8 lg:px-12 lg:py-10 flex flex-col lg:flex-row items-center justify-between">
          <div className="mb-6 lg:mb-0">
            <h3 className="text-[26px] font-bold text-white mb-2 tracking-tight">24/7/365 Expert IT Support</h3>
            <p className="text-blue-100/90 text-[15px] font-normal max-w-2xl">
              Round-the-clock monitoring and emergency support available 24/7/365, with regular business hours for non-critical services.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2.5 bg-blue-700/40 border border-white/10 px-5 py-2.5 rounded-lg text-white text-[13px] font-semibold">
              <Clock className="w-4 h-4 opacity-80" />
              <span>24/7/365 Emergency Support</span>
            </div>
            <div className="flex items-center space-x-2.5 bg-blue-700/40 border border-white/10 px-5 py-2.5 rounded-lg text-white text-[13px] font-semibold">
              <DollarSign className="w-4 h-4 opacity-80" />
              <span>Competitive pricing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
