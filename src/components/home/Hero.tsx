import { Calendar, MapPin, Users, Search } from 'lucide-react';
import { motion } from 'motion/react';
import GradientButton from '../shared/GradientButton';

export default function Hero() {
  return (
    <div id="hero" className="bento-card h-full p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-64 h-64 gradient-brand opacity-5 blur-3xl rounded-full -mr-20 -mt-20" />
      
      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-primary/20">
            Exclusive Consulting
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-charcoal leading-[1.05] tracking-tight mb-6">
            Plan Your <span className="text-primary italic">Journey</span>,<br />
            We Handle the Rest.
          </h1>
          <p className="text-lg text-slate leading-relaxed max-w-lg mb-0 text-slate-500">
            Expert consulting for resorts, homestays, and vehicle rentals tailored to your dream itinerary. 
            Everything you need for the perfect trip.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 bg-slate-50 p-2 rounded-2xl border border-slate-100 shadow-inner flex flex-col sm:flex-row items-center gap-2 mt-8"
      >
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 w-full">
          <div className="flex flex-col py-2">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold lg:mb-1">Location</span>
            <input 
              type="text" 
              placeholder="Kerala, India" 
              className="text-sm font-bold text-charcoal bg-transparent focus:outline-none placeholder:text-slate-300 w-full"
            />
          </div>
          <div className="flex flex-col py-2 sm:border-l border-slate-200 sm:pl-4">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold lg:mb-1">Dates</span>
            <input 
              type="text" 
              placeholder="Oct 12 - Oct 18" 
              className="text-sm font-bold text-charcoal bg-transparent focus:outline-none placeholder:text-slate-300 w-full"
            />
          </div>
          <div className="flex flex-col py-2 sm:border-l border-slate-200 sm:pl-4">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold lg:mb-1">Guests</span>
            <input 
              type="text" 
              placeholder="2 Adults, 1 Child" 
              className="text-sm font-bold text-charcoal bg-transparent focus:outline-none placeholder:text-slate-300 w-full"
            />
          </div>
        </div>

        <GradientButton className="h-14 sm:w-40 rounded-xl flex items-center justify-center gap-2 w-full text-white font-bold shadow-md">
          <Search size={18} />
          <span>Search All</span>
        </GradientButton>
      </motion.div>
    </div>
  );
}
