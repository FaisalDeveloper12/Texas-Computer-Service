
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Michael Rodriguez",
    role: "Small Business Owner",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5,
    content: "Texas Computer Service saved my business when our server crashed. They recovered all our data and had us back up and running in no time. Their team is professional, knowledgeable, and reasonably priced. I highly recommend them for any IT needs!"
  },
  {
    name: "Sarah Johnson",
    role: "Graphic Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5,
    content: "I brought my MacBook in after spilling coffee on it, and I was sure it was dead. Not only did they fix it, but they upgraded my RAM and storage while they were at it. My computer runs better than ever now! Fast service and great value."
  },
  {
    name: "David Wilson",
    role: "Accountant",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5,
    content: "After trying to remove a virus myself and making things worse, I brought my laptop to Texas Computer Service. They removed all malware, recovered my files, and gave me tips to prevent future infections. Great experience from start to finish."
  },
  {
    name: "Emily Martinez",
    role: "College Student",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5,
    content: "As a student, I needed my laptop fixed quickly and affordably. They diagnosed the issue for free and repaired it the same day at a price I could actually afford. They even helped me set up cloud backups for my thesis work. Lifesavers!"
  },
  {
    name: "Robert Thompson",
    role: "Retired Teacher",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 5,
    content: "I'm not very tech-savvy, but the team at Texas Computer Service was patient and took the time to explain everything in terms I could understand. They set up my new computer, transferred all my files, and taught me the basics. Excellent service!"
  }
];

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#f8fafc] scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center">
        {/* Heading */}
        <div className="mb-16">
          <span className="text-blue-600 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">Testimonials</span>
          <h2 className="text-[40px] font-bold text-slate-900 mb-6 tracking-tight">What Our Customers Say</h2>
          <p className="text-slate-500 text-[16px] max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it - hear from some of our satisfied customers about their experience with Texas Computer Service.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-[860px] mx-auto px-4 md:px-12">
          {/* Navigation Arrows */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-blue-600 hover:text-blue-700 hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-blue-600 hover:text-blue-700 hover:scale-105 transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-10 md:p-14 text-left relative overflow-hidden">
            {/* Header: Avatar and Info */}
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-10">
              <img 
                src={current.image} 
                alt={current.name} 
                className="w-20 h-20 rounded-full object-cover border-4 border-slate-50"
              />
              <div className="flex-1">
                <h4 className="text-xl font-bold text-slate-900">{current.name}</h4>
                <p className="text-sm text-slate-400 font-medium mb-2">{current.role}</p>
                <div className="flex space-x-0.5">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#facc15] fill-[#facc15]" />
                  ))}
                </div>
              </div>
              <div className="absolute top-10 right-10 hidden md:block">
                <div className="w-16 h-12 border-2 border-blue-100 rounded-lg flex items-center justify-center">
                  <div className="w-10 h-6 border border-blue-50 opacity-20 bg-blue-50/10 rounded-sm"></div>
                </div>
                {/* Visual speech bubble accent as seen in screenshot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-10 border-2 border-blue-100 rounded-xl"></div>
                </div>
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-slate-600 text-lg md:text-xl italic leading-relaxed font-normal">
              "{current.content}"
            </p>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center space-x-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? 'bg-blue-600 w-6' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-16">
          <a 
            href="#" 
            className="text-blue-600 font-bold text-sm hover:underline inline-flex items-center space-x-1"
          >
            <span>Read more reviews on Google</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;