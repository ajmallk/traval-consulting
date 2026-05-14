import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, Luggage, Ban, CheckCircle2, ChevronRight } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';
import { cn } from '../lib/utils';

export default function Insurance() {
  const coverages = [
    {
      title: 'Medical Coverage',
      desc: 'Up to ₹20 Lakhs for hospitalization and emergency medical services during your trip.',
      icon: HeartPulse,
      color: 'bg-rose-50 text-rose-600'
    },
    {
      title: 'Trip Cancellation',
      desc: '100% refund on pre-paid bookings if trip is cancelled due to health or unforeseen events.',
      icon: Ban,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Baggage Loss',
      desc: 'Compensation for lost, stolen, or delayed checked-in baggage at airports.',
      icon: Luggage,
      color: 'bg-amber-50 text-amber-600'
    }
  ];

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
         >
           <h1 className="text-4xl md:text-6xl font-bold mb-6">Travel with <span className="text-gradient">Peace of Mind.</span></h1>
           <p className="text-slate text-xl leading-relaxed">
             Integrated insurance for all your bookings. One plan, full protection across all SunPath services.
           </p>
         </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {coverages.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-2xl transition-all"
          >
             <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8", item.color)}>
                <item.icon size={32} />
             </div>
             <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
             <p className="text-slate leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-charcoal text-white rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-16 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 gradient-brand opacity-10 blur-3xl pointer-events-none" />
         
         <div className="md:w-1/2 space-y-8 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold">Why Add Insurance?</h2>
            <div className="space-y-6">
               {[
                 'Quick & Paperless claim process',
                 'Global assistance network 24/7',
                 'Covers all family members',
                 'Integrated with your booking itinerary'
               ].map(benefit => (
                 <div key={benefit} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-charcoal">
                       <CheckCircle2 size={16} />
                    </div>
                    <span className="text-slate-300 font-medium">{benefit}</span>
                 </div>
               ))}
            </div>
            <GradientButton className="w-full sm:w-auto">Get Covered Now</GradientButton>
         </div>

         <div className="md:w-1/2 bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-[2rem] border border-white/10 relative z-10">
            <div className="space-y-6">
                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-wider text-slate-400">
                   <span>Coverage Limit</span>
                   <span>Premium starts at</span>
                </div>
                <div className="flex justify-between items-end">
                   <div className="text-5xl font-bold">₹20 Lakh</div>
                   <div className="text-3xl font-bold text-primary">₹199 / day</div>
                </div>
                <div className="h-px bg-white/10" />
                <p className="text-slate-400 text-sm italic">
                  *Standard family plan covering up to 4 members. Terms & conditions apply.
                </p>
            </div>
         </div>
      </div>
    </div>
  );
}

// import { cn } from '../lib/utils';
