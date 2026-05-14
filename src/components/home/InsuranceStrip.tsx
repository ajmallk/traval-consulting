import { ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function InsuranceStrip() {
  return (
    <div className="bento-card h-full bg-gradient-to-br from-[#4DA8DA] to-[#1E293B] p-8 text-white flex flex-col justify-between relative overflow-hidden group">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10 blur-2xl p-1 pointer-events-none group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white mb-6 border border-white/20">
          <ShieldCheck size={24} />
        </div>
        <h3 className="text-xl font-extrabold leading-tight mb-3">Integrated Insurance</h3>
        <p className="text-white/70 text-xs font-medium leading-relaxed">
          Complete peace of mind. Coverage with medical, cancellations, and baggage loss. 
          Add it during any booking.
        </p>
      </div>

      <Link 
        to="/insurance" 
        className="text-[10px] font-extrabold text-[#F9D342] uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all relative z-10"
      >
        <span>Learn More</span>
        <ChevronRight size={14} />
      </Link>
    </div>
  );
}
