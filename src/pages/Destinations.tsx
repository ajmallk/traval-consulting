import { DESTINATIONS } from '../constants';
import { motion } from 'motion/react';
import { MapPin, Calendar, Compass, ArrowRight } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';

export default function Destinations() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Explore <span className="text-gradient">Destinations.</span></h1>
        <p className="text-slate text-lg">Curated travel guides for every state and theme.</p>
      </div>

      <div className="grid grid-cols-1 gap-16">
        {DESTINATIONS.map((dest, index) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-12 group"
          >
            <div className="lg:w-1/2 relative">
               <div className="aspect-[16/10] overflow-hidden rounded-[2.5rem] shadow-2xl relative z-10">
                  <img 
                    src={dest.image} 
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
               </div>
               {/* Abstract background shape */}
               <div className="absolute inset-0 gradient-brand opacity-20 blur-3xl translate-x-10 translate-y-10 group-hover:translate-x-15 group-hover:translate-y-15 transition-transform" />
            </div>

            <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
               <div>
                  <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm mb-4">
                    <Compass size={18} />
                    <span>{dest.category}</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">{dest.name}, {dest.state}</h2>
                  <p className="text-slate text-lg leading-relaxed">{dest.description}</p>
               </div>

               <div className="grid grid-cols-2 gap-8 py-8 border-y border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 text-charcoal font-bold mb-2">
                       <Calendar size={18} className="text-primary" />
                       <span>Best Time</span>
                    </div>
                    <p className="text-slate text-sm">{dest.bestTime}</p>
                  </div>
                   <div>
                    <div className="flex items-center gap-2 text-charcoal font-bold mb-2">
                       <MapPin size={18} className="text-primary" />
                       <span>Top Attractions</span>
                    </div>
                    <p className="text-slate text-sm">{dest.attractions.slice(0, 2).join(', ')}, and more.</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4">
                  <GradientButton className="flex items-center gap-2 justify-center">
                    <span>View Full Guide</span>
                    <ArrowRight size={18} />
                  </GradientButton>
                  <GradientButton variant="outline" className="flex items-center gap-2 justify-center">
                    <span>Book Stay Near Here</span>
                  </GradientButton>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

       {/* Smart Suggest Section */}
       <div className="mt-32 p-12 bg-white rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 gradient-brand opacity-5 blur-3xl rounded-full" />
          <div className="relative z-10 text-center max-w-2xl mx-auto">
             <h3 className="text-3xl font-bold mb-4">Can't decide where to go?</h3>
             <p className="text-slate mb-8">Tell us what you like, and our travel consultants will craft a custom itinerary for you.</p>
             <GradientButton variant="secondary">Talk to an Expert</GradientButton>
          </div>
       </div>
    </div>
  );
}
