import { REVIEWS } from '../constants';
import { motion } from 'motion/react';
import { Star, Shield, Filter, ThumbsUp } from 'lucide-react';

export default function ReviewsPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
       <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Customer <span className="text-gradient">Voice.</span></h1>
          <p className="text-slate text-lg">Real stories from our global community of travelers.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100">
           <button className="px-6 py-2 bg-primary text-charcoal font-bold rounded-xl text-sm">Most Recent</button>
           <button className="px-6 py-2 text-slate font-bold hover:bg-slate-50 rounded-xl text-sm transition-colors">Highest Rated</button>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {REVIEWS.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all relative group"
          >
             <div className="flex items-center gap-6 mb-8">
                <div className="relative">
                   <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 gradient-brand rounded-full flex items-center justify-center text-white border-4 border-white">
                     <Shield size={12} />
                  </div>
                </div>
                <div>
                   <h3 className="text-xl font-bold text-charcoal">{review.name}</h3>
                   <p className="text-sm text-slate-400 font-medium">{review.location}</p>
                   <div className="flex items-center gap-2 mt-2">
                       <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg uppercase tracking-wider border border-emerald-100">
                          Verified Booking
                       </span>
                   </div>
                </div>
             </div>

             <div className="flex gap-1 mb-6 text-[#F9D342]">
                 {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-slate-200"} />
                 ))}
             </div>

             <p className="text-xl text-slate leading-relaxed mb-8">
               "{review.comment}"
             </p>

             <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{review.tripType}</span>
                <button className="flex items-center gap-2 text-slate hover:text-primary font-bold text-sm transition-colors">
                   <ThumbsUp size={16} />
                   <span>Helpful</span>
                </button>
             </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-16 bg-gradient-to-br from-charcoal to-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden">
         <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Had an Amazing Trip?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Every review helps us improve and guides other travelers in their journey planning. 
              Share your experience with SunPath today.
            </p>
            <button className="px-10 py-4 gradient-brand text-charcoal font-bold rounded-xl hover:scale-105 transition-transform shadow-lg">
              Write a Review
            </button>
         </div>
         {/* Background Decoration */}
         <Star className="absolute top-10 left-10 text-white/5 w-32 h-32 rotate-12" />
         <Star className="absolute bottom-10 right-10 text-white/5 w-48 h-48 -rotate-12" />
      </div>
    </div>
  );
}
