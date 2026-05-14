import { motion } from 'motion/react';
import { DESTINATIONS } from '../../constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedDestinations() {
  return (
    <div className="bento-card h-full p-8 flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Curated For You</h3>
          <h2 className="text-2xl font-extrabold text-charcoal tracking-tight">Top Destinations</h2>
        </div>
        <Link 
          to="/destinations" 
          className="text-xs font-bold text-primary hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 flex-1">
        {DESTINATIONS.slice(0, 3).map((dest, index) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl aspect-square sm:aspect-auto bg-slate-100"
          >
            <img 
              src={dest.image} 
              alt={dest.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent text-white">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#F9D342] mb-1 block opacity-80">
                {dest.category}
              </span>
              <h3 className="text-sm font-extrabold">{dest.name}</h3>
            </div>
            <Link to="/destinations" className="absolute inset-0 z-10" />
          </motion.div>
        ))}
        
        <Link 
          to="/destinations"
          className="group relative rounded-2xl overflow-hidden bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-4 hover:bg-slate-100 transition-colors"
        >
           <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
             <ArrowRight size={20} />
           </div>
           <span className="text-xs font-extrabold text-charcoal mt-3">Explore More</span>
        </Link>
      </div>
    </div>
  );
}
