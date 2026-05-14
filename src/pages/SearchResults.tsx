import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { RESORTS, VEHICLES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Car, Search, Filter } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';
import { cn } from '../lib/utils';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || 'Kerala';
  const [activeTab, setActiveTab] = useState<'stays' | 'vehicles'>('stays');

  const filteredStays = RESORTS.filter(r => 
    r.location.toLowerCase().includes(query.toLowerCase()) || 
    r.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredVehicles = VEHICLES; // Simplified for demo

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-slate-100 w-full md:w-auto shadow-sm">
           <Search size={20} className="text-primary" />
           <input 
            type="text" 
            defaultValue={query}
            className="bg-transparent font-bold text-charcoal outline-none w-full md:w-64"
           />
           <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
              <Filter size={20} className="text-slate-400" />
           </button>
        </div>

        <div className="flex bg-slate-100 p-2 rounded-2xl w-full md:w-auto">
           <button 
            onClick={() => setActiveTab('stays')}
            className={cn(
              "flex-1 md:w-40 py-2.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all",
              activeTab === 'stays' ? "bg-white text-charcoal shadow-sm" : "text-slate-400 hover:text-slate"
            )}
           >
              <Home size={18} />
              <span>Resorts & Villas ({filteredStays.length})</span>
           </button>
           <button 
            onClick={() => setActiveTab('vehicles')}
            className={cn(
              "flex-1 md:w-40 py-2.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all",
              activeTab === 'vehicles' ? "bg-white text-charcoal shadow-sm" : "text-slate-400 hover:text-slate"
            )}
           >
              <Car size={18} />
              <span>Vehicles ({filteredVehicles.length})</span>
           </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'stays' ? (
          <motion.div
            key="stays"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredStays.map(resort => (
               <Link to="/stays" key={resort.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all group">
                 <div className="aspect-[4/3] overflow-hidden">
                    <img src={resort.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                 </div>
                 <div className="p-6">
                    <h3 className="font-bold text-xl mb-1">{resort.name}</h3>
                    <p className="text-slate-400 text-sm mb-4">{resort.location}</p>
                    <div className="flex justify-between items-center">
                       <span className="font-bold text-charcoal">₹{resort.pricePerNight.toLocaleString()}</span>
                       <span className="text-primary font-bold text-sm">View Details</span>
                    </div>
                 </div>
               </Link>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="vehicles"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
             {filteredVehicles.map(vehicle => (
               <Link to="/vehicles" key={vehicle.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all group p-6">
                 <div className="aspect-video bg-slate-50 rounded-2xl overflow-hidden mb-6 flex items-center justify-center">
                    <img src={vehicle.image} className="w-3/4 object-contain group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                 </div>
                 <h3 className="font-bold text-xl mb-1">{vehicle.name}</h3>
                 <p className="text-slate-400 text-sm mb-4">{vehicle.capacity} Seats • {vehicle.hasAC ? 'AC' : 'Non-AC'}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-charcoal">₹{vehicle.pricePerDay.toLocaleString()} / day</span>
                    <span className="text-primary font-bold text-sm">Select</span>
                  </div>
               </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-20 p-12 bg-primary/5 rounded-[3rem] border border-primary/10 flex flex-col items-center text-center">
         <h3 className="text-2xl font-bold mb-4">Want something custom?</h3>
         <p className="text-slate mb-8">Tell us your preferences and we'll connect you with a verified agent today.</p>
         <Link to="/contact">
            <GradientButton>Request Custom Quote</GradientButton>
         </Link>
      </div>
    </div>
  );
}

// import { cn } from '../lib/utils';
