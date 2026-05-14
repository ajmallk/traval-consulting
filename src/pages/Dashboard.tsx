import { motion } from 'motion/react';
import { Calendar, MapPin, Phone, FileText, ChevronRight, UserCircle, Settings } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const upcomingTrips = [
    {
      id: 'trip-1',
      dest: 'Alleppey & Munnar',
      dates: 'May 20 - May 25, 2024',
      status: 'Confirmed',
      items: ['Azure Waters Houseboat', 'Private Traveller', 'Curated Guide'],
      price: 28500
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <div className="lg:w-1/4 space-y-6">
           <div className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center">
              <div className="w-24 h-24 rounded-full gradient-brand mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-xl">
                 AM
              </div>
              <h2 className="text-xl font-bold text-charcoal">Ajmal Mhdin</h2>
              <p className="text-slate-400 text-sm font-medium mb-6">Platinum Member</p>
              <div className="h-px bg-slate-100 mb-6" />
              <div className="space-y-4">
                 {[
                   { name: 'My Trips', icon: MapPin, active: true },
                   { name: 'E-Tickets', icon: FileText },
                   { name: 'Profile', icon: UserCircle },
                   { name: 'Settings', icon: Settings }
                 ].map(item => (
                   <button key={item.name} className={cn(
                     "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all",
                     item.active ? "bg-primary text-white" : "text-slate hover:bg-slate-50"
                   )}>
                      <item.icon size={18} />
                      <span>{item.name}</span>
                   </button>
                 ))}
              </div>
           </div>

           <div className="bg-charcoal p-8 rounded-[2rem] text-white overflow-hidden relative group">
              <div className="absolute top-0 right-0 w-32 h-32 gradient-brand opacity-10 blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <h4 className="font-bold mb-2">Need Help?</h4>
              <p className="text-slate-400 text-sm mb-6">24/7 dedicated support for platinum members.</p>
              <GradientButton size="sm" className="w-full">Chat with Agent</GradientButton>
           </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4 space-y-12">
           <div className="flex items-center justify-between">
              <h1 className="text-4xl font-bold">My <span className="text-gradient">Trips.</span></h1>
              <GradientButton variant="outline" size="sm">History</GradientButton>
           </div>

           <div className="space-y-8">
              {upcomingTrips.map(trip => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-primary/5 p-8 md:p-12 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 h-full w-2 gradient-brand group-hover:w-4 transition-all" />
                  
                  <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
                     <div className="space-y-4">
                        <div className="flex items-center gap-3">
                           <span className="px-4 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-100">
                             {trip.status}
                           </span>
                           <span className="text-slate-300">•</span>
                           <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                              <Calendar size={16} />
                              <span>{trip.dates}</span>
                           </div>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-charcoal tracking-tight">{trip.dest}</h2>
                     </div>
                     <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="text-sm font-bold text-slate-300 uppercase tracking-widest">Single Itinerary Total</div>
                        <div className="text-4xl font-bold text-charcoal">₹{trip.price.toLocaleString()}</div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                     {trip.items.map((item, idx) => (
                       <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                          <div className="w-10 h-10 gradient-brand/10 text-primary rounded-xl flex items-center justify-center font-bold text-sm">
                             {idx + 1}
                          </div>
                          <span className="text-sm font-bold text-slate-600">{item}</span>
                       </div>
                     ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                     <GradientButton className="flex-1 flex items-center justify-center gap-3">
                        <FileText size={20} />
                        <span>Download E-Tickets</span>
                     </GradientButton>
                     <GradientButton variant="outline" className="flex-1 flex items-center justify-center gap-3">
                        <Phone size={20} />
                        <span>Contact Driver / Guide</span>
                     </GradientButton>
                  </div>
                </motion.div>
              ))}
           </div>

           {/* Empty State Suggestion */}
           <div className="p-12 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-70">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-6">
                 <MapPin size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-400 mb-2">No other trips planned?</h3>
              <p className="text-slate-400 max-w-sm mb-8">Our expert consultants are ready to plan your next escape to the hills or beaches.</p>
              <GradientButton variant="secondary">Browse Destinations</GradientButton>
           </div>
        </div>
      </div>
    </div>
  );
}

// import { cn } from '../lib/utils';
