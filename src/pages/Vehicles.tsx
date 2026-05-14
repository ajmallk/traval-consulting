import { VEHICLES } from '../constants';
import { motion } from 'motion/react';
import { Users, Wind, UserCircle, Star, Calendar } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';

export default function Vehicles() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
       <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Travel in <span className="text-gradient">Style.</span></h1>
        <p className="text-slate text-lg">Cars, SUVs, and Large Vans for every group size.</p>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-8 bg-white p-6 rounded-2xl border border-slate-100 h-fit">
          <div className="p-4 gradient-brand rounded-2xl text-white">
             <div className="flex items-center gap-3 mb-2">
                <Calendar size={20} />
                <span className="font-bold">Rental Dates</span>
             </div>
             <p className="text-white/80 text-sm">Select dates to see exact pricing for your rental duration.</p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-charcoal">Vehicle Type</h3>
            <div className="space-y-3">
              {['All', 'Traveller / Vans', 'Buses', 'Cars', 'Taxis'].map(type => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="vtype" className="w-5 h-5 accent-primary" defaultChecked={type === 'All'} />
                  <span className="text-slate group-hover:text-primary transition-colors">{type}</span>
                </label>
              ))}
            </div>
          </div>

           <div>
            <h3 className="font-bold mb-4 text-charcoal">Capacity</h3>
            <div className="space-y-3">
              {['Up to 5 seats', '5 - 10 seats', '10 - 20 seats', '20+ seats'].map(cap => (
                <label key={cap} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 accent-primary" />
                  <span className="text-slate group-hover:text-primary transition-colors">{cap}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {VEHICLES.map((vehicle, index) => (
             <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
                 <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl flex items-center gap-1 shadow-md">
                   <Star className="text-[#F9D342] fill-[#F9D342]" size={14} />
                   <span className="text-sm font-bold text-charcoal">{vehicle.rating}</span>
                </div>
              </div>

               <div className="p-8">
                <h3 className="text-2xl font-bold text-charcoal mb-6 group-hover:text-primary transition-colors">{vehicle.name}</h3>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100">
                        <Users size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Capacity</div>
                        <div className="text-sm font-bold text-charcoal">{vehicle.capacity} Seats</div>
                      </div>
                   </div>

                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100">
                        <Wind size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Comfort</div>
                        <div className="text-sm font-bold text-charcoal">{vehicle.hasAC ? 'Full AC' : 'Non-AC'}</div>
                      </div>
                   </div>

                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100">
                        <UserCircle size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Driver</div>
                        <div className="text-sm font-bold text-charcoal">{vehicle.withDriver ? 'Driver Incl.' : 'Self Drive'}</div>
                      </div>
                   </div>
                </div>

                 <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                   <div>
                    <span className="text-2xl font-bold text-charcoal">₹{vehicle.pricePerDay.toLocaleString()}</span>
                    <span className="text-slate-400 text-sm font-medium"> / day</span>
                  </div>
                  <GradientButton>Select Vehicle</GradientButton>
                </div>
               </div>
            </motion.div>
          ))}
        </div>
       </div>
    </div>
  );
}
