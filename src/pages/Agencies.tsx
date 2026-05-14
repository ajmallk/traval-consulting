import { AGENCIES } from '../constants';
import { motion } from 'motion/react';
import { Star, ShieldCheck, MessageSquare, BadgeCheck } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';

export default function Agencies() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Partner <span className="text-gradient">Agencies.</span></h1>
          <p className="text-slate text-lg max-w-xl">Verified local travel experts ready to design your custom getaway.</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-50 text-emerald-700 px-6 py-3 rounded-2xl border border-emerald-100">
           <BadgeCheck size={24} />
           <span className="font-bold">100% Verified Local Experts</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {AGENCIES.map((agency, index) => (
          <motion.div
            key={agency.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
          >
            <div className="flex items-center gap-6 mb-8">
              <img 
                src={agency.logo} 
                alt={agency.name}
                className="w-16 h-16 rounded-2xl object-cover bg-slate-50 border border-slate-100"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-charcoal group-hover:text-primary transition-colors">{agency.name}</h3>
                <div className="flex items-center gap-1 text-[#F9D342]">
                  <Star fill="currentColor" size={14} />
                  <span className="text-sm font-bold text-charcoal">{agency.rating}</span>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              {agency.description}
            </p>

            <div className="space-y-4 mb-8">
               <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Expertise</div>
               <div className="flex flex-wrap gap-2">
                 {agency.specialties.map(spec => (
                   <span key={spec} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-lg uppercase tracking-tight">
                     {spec}
                   </span>
                 ))}
               </div>
            </div>

            <div className="pt-8 border-t border-slate-50 flex gap-3">
              <GradientButton className="flex-1 flex items-center justify-center gap-2">
                <MessageSquare size={18} />
                <span>Request Quote</span>
              </GradientButton>
            </div>
          </motion.div>
        ))}
        
        {/* Placeholder Agencies to match the 8-10 count requested */}
        {[...Array(6)].map((_, i) => (
           <div key={i} className="bg-slate-50/50 p-8 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center opacity-50">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 mb-4 animate-pulse" />
              <div className="h-4 w-32 bg-slate-100 rounded mb-2 animate-pulse" />
              <div className="h-3 w-24 bg-slate-100 rounded animate-pulse" />
           </div>
        ))}
      </div>
    </div>
  );
}
