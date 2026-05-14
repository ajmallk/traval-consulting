import { motion } from 'motion/react';
import { Trash2, ShieldCheck, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { useState } from 'react';
import GradientButton from '../components/shared/GradientButton';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: '1', type: 'Resort', name: 'Azure Waters Houseboat', price: 12000, details: 'Alleppey • 1 Night' },
    { id: '2', type: 'Vehicle', name: 'Tempo Traveller (12 Seater)', price: 4500, details: '2 Days • AC • With Driver' },
    { id: '3', type: 'Insurance', name: 'Family Travel Insurance', price: 199, details: 'Full Coverage' }
  ]);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
         <div className="w-12 h-12 gradient-brand rounded-2xl flex items-center justify-center text-white">
            <ShoppingBag size={24} />
         </div>
         <h1 className="text-4xl md:text-5xl font-bold">Your <span className="text-gradient">Trip Cart.</span></h1>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between items-center group hover:shadow-xl hover:shadow-primary/5 transition-all"
              >
                <div className="flex gap-6 items-center">
                   <div className={cn(
                     "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0",
                     item.type === 'Resort' ? "bg-blue-50 text-blue-600" :
                     item.type === 'Vehicle' ? "bg-yellow-50 text-yellow-600" :
                     "bg-emerald-50 text-emerald-600"
                   )}>
                      <CreditCard size={24} />
                   </div>
                   <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{item.type}</span>
                      <h3 className="text-lg font-bold text-charcoal">{item.name}</h3>
                      <p className="text-sm text-slate-400">{item.details}</p>
                   </div>
                </div>
                <div className="flex items-center gap-6">
                   <div className="text-right">
                      <div className="text-lg font-bold text-charcoal">₹{item.price.toLocaleString()}</div>
                   </div>
                   <button 
                    onClick={() => setCartItems(items => items.filter(i => i.id !== item.id))}
                    className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                   >
                      <Trash2 size={20} />
                   </button>
                </div>
              </motion.div>
            ))}

            <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-dashed border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-4 text-primary">
                  <ShieldCheck size={32} />
                  <div>
                    <h4 className="font-bold">Safe & Secure Booking</h4>
                    <p className="text-sm text-slate">All properties and vehicles are 100% verified by SunPath.</p>
                  </div>
               </div>
               <Link to="/stays" className="text-primary font-bold text-sm hover:underline">Add More to Trip</Link>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-1">
             <div className="bg-charcoal text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-32">
                <h3 className="text-2xl font-bold mb-8">Summary</h3>
                <div className="space-y-4 mb-8">
                   <div className="flex justify-between text-slate-400 font-medium">
                      <span>Subtotal</span>
                      <span>₹{total.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between text-slate-400 font-medium">
                      <span>Convenience Fee</span>
                      <span>₹0</span>
                   </div>
                   <div className="h-px bg-white/10" />
                   <div className="flex justify-between text-2xl font-bold pt-2">
                      <span>Total</span>
                      <span className="text-primary">₹{total.toLocaleString()}</span>
                   </div>
                </div>

                <GradientButton className="w-full flex items-center justify-center gap-2 mb-6">
                   <span>Unlock Single Itinerary</span>
                   <ArrowRight size={18} />
                </GradientButton>
                
                <p className="text-center text-xs text-slate-500">
                  By clicking, you agree to our Terms & Conditions and Privacy Policy.
                </p>
             </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-24 space-y-6">
           <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
              <ShoppingBag size={48} />
           </div>
           <h2 className="text-3xl font-bold text-slate-300">Your cart is empty</h2>
           <Link to="/stays">
              <GradientButton>Start Planning</GradientButton>
           </Link>
        </div>
      )}
    </div>
  );
}

// import { cn } from '../lib/utils';
