import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="lg:w-2/5 space-y-12">
           <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-charcoal">Get in <span className="text-gradient">Touch.</span></h1>
              <p className="text-slate text-lg leading-relaxed">
                Have a custom group request or need help with a complex itinerary? 
                Our travel consultants are ready to assist you.
              </p>
           </div>

           <div className="space-y-8">
              {[
                { icon: Mail, title: 'Email Us', info: 'hello@sunpathtravel.com', desc: 'Response within 2 hours' },
                { icon: Phone, title: 'Call Support', info: '+91 98765 43210', desc: 'Mon-Sat, 9AM to 9PM' },
                { icon: MapPin, title: 'Visit Office', info: 'MG Road, Kochi, Kerala', desc: 'Main Tech Hub' }
              ].map(item => (
                <div key={item.title} className="flex items-start gap-6 group">
                   <div className="w-14 h-14 rounded-2xl gradient-brand/10 text-primary flex items-center justify-center shrink-0 group-hover:gradient-brand group-hover:text-white transition-all duration-300">
                      <item.icon size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold text-charcoal text-lg mb-1">{item.title}</h3>
                      <p className="text-charcoal font-medium">{item.info}</p>
                      <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                   </div>
                </div>
              ))}
           </div>

           <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 flex items-center gap-6">
              <div className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/20">
                 <MessageCircle size={32} />
              </div>
              <div>
                 <h4 className="font-bold text-charcoal">WhatsApp Support</h4>
                 <p className="text-slate-500 text-sm mb-2">Connect instantly for quick queries.</p>
                 <a href="#" className="text-primary font-bold text-sm hover:underline">Start Chat Now</a>
              </div>
           </div>
        </div>

        <div className="lg:w-3/5">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-primary/5 border border-slate-100 relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 w-32 h-32 gradient-brand opacity-5 blur-2xl" />
              
              <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-xs uppercase font-bold text-slate-400 ml-1">Your Name</label>
                       <input 
                         type="text" 
                         placeholder="John Doe"
                         className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all font-medium text-charcoal"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs uppercase font-bold text-slate-400 ml-1">Email Address</label>
                       <input 
                         type="email" 
                         placeholder="john@example.com"
                         className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all font-medium text-charcoal"
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400 ml-1">Subject</label>
                    <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all font-medium text-charcoal appearance-none">
                       <option>Custom Travel Package</option>
                       <option>Vehicle Rental Query</option>
                       <option>Resort Booking Issue</option>
                       <option>Other</option>
                    </select>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400 ml-1">Message</label>
                    <textarea 
                      rows={5}
                      placeholder="Tell us about your travel plans..."
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all font-medium text-charcoal resize-none"
                    ></textarea>
                 </div>

                 <GradientButton className="w-full md:w-auto px-12 py-5 flex items-center justify-center gap-2">
                    <span>Send Inquiry</span>
                    <Send size={18} />
                 </GradientButton>
              </form>
           </motion.div>
        </div>
      </div>
    </div>
  );
}
