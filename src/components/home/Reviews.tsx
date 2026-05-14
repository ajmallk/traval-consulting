import { motion } from 'motion/react';
import { Star, Quote, Shield } from 'lucide-react';
import { REVIEWS } from '../../constants';

export default function Reviews() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Happy Travelers</h2>
          <p className="text-slate">Don't just take our word for it. Hear from those who explored with us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
           <Quote className="absolute -top-10 -left-10 text-slate-100 w-40 h-40 -z-0" />
           
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-[2rem] bg-[#F8FAFC] border border-slate-100 flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10"
            >
              <div className="relative">
                 <img 
                  src={review.image} 
                  alt={review.name}
                  className="w-24 h-24 rounded-2xl object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 gradient-brand rounded-full flex items-center justify-center text-white border-4 border-[#F8FAFC]">
                   <Shield size={14} />
                </div>
              </div>
             
              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start gap-1 mb-4 text-[#F9D342]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg text-slate italic mb-6 leading-relaxed">
                  "{review.comment}"
                </p>
                <div>
                  <h4 className="font-bold text-charcoal text-xl">{review.name}</h4>
                  <p className="text-sm text-slate-400 font-medium">{review.tripType} • {review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
