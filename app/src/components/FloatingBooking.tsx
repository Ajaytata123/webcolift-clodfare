import { Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingBooking() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show button after 3 seconds
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToBooking}
      className="fixed bottom-6 right-12 lg:bottom-8 lg:right-16 z-40 group"
      aria-label="Book a call"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F7C1AA] to-[#F7C1AA]/60 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500 scale-110" />

      {/* Button container */}
      <div
        className="relative flex items-center gap-2 
        bg-[#18181B] dark:bg-[#FAFAFA] 
        rounded-full px-3 py-2.5 lg:px-4 lg:py-3 
        shadow-lg hover:shadow-xl transition-all duration-300 
        border border-[rgba(255,255,255,0.1)] dark:border-[rgba(0,0,0,0.08)] 
        hover:scale-105"
      >
        {/* Profile Image */}
        <img
          src="https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_128,f_auto,q_auto/v1781498136/Ajay_Founder._bf1bs9.jpg"
          alt="Ajay - Founder"
          className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover flex-shrink-0 ring-1.5 ring-[#F7C1AA]"
          width="40"
          height="40"
          loading="lazy"
          decoding="async"
        />

        {/* Text Content */}
        <div className="flex flex-col items-start gap-0">
          <span className="text-xs lg:text-sm font-semibold text-[#FAFAFA] dark:text-[#18181B] leading-tight">
            Book A Call
          </span>
          <span className="text-[10px] lg:text-xs text-[#A1A1AA] dark:text-[#71717A] font-medium">
            Get started today
          </span>
        </div>

        {/* Calendar Icon */}
        <div className="ml-1 p-1.5 lg:p-2 bg-[#F7E1D8] rounded-full group-hover:scale-110 transition-transform duration-300">
          <Calendar className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#18181B]" />
        </div>
      </div>
    </button>
  );
}
