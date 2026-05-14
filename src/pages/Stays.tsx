import { RESORTS } from '../constants';
import { motion } from 'motion/react';
import { MapPin, Star, Wifi, Droplets, User } from 'lucide-react';
import GradientButton from '../components/shared/GradientButton';
import { cn } from '../lib/utils';

export default function Stays() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Find Your Perfect <span className="text-gradient">Stay.</span></h1>
        <p className="text-slate text-lg">Filtered by the best resorts, homestays, and villas across India.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-8 bg-white p-6 rounded-2xl border border-slate-100 h-fit">
          <div>
            <h3 className="font-bold mb-4 text-charcoal">Accommodation Type</h3>
            <div className="space-y-3">
              {['All', 'Resorts', 'Homestays', 'Villas'].map(type => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="type" className="w-5 h-5 accent-primary" defaultChecked={type === 'All'} />
                  <span className="text-slate group-hover:text-primary transition-colors">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-charcoal">Amenities</h3>
            <div className="space-y-3">
              {[
                { name: 'Private Pool', icon: Droplets },
                { name: 'Beachfront', icon: MapPin },
                { name: 'WiFi', icon: Wifi },
                { name: 'Family Friendly', icon: User }
              ].map(amenity => (
                <label key={amenity.name} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 accent-primary" />
                  <span className="text-slate group-hover:text-primary transition-colors">{amenity.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESORTS.map((resort, index) => (
            <motion.div
              key={resort.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={resort.image} 
                  alt={resort.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md",
                    resort.type === 'resort' ? "bg-blue-500/20 text-blue-50 border border-blue-500/30" : 
                    resort.type === 'villa' ? "bg-purple-500/20 text-purple-50 border border-purple-500/30" : 
                    "bg-orange-500/20 text-orange-50 border border-orange-500/30"
                  )}>
                    {resort.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl flex items-center gap-1 shadow-md">
                   <Star className="text-[#F9D342] fill-[#F9D342]" size={14} />
                   <span className="text-sm font-bold text-charcoal">{resort.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div>
                    <h3 className="text-xl font-bold text-charcoal mb-1 group-hover:text-primary transition-colors">{resort.name}</h3>
                    <div className="flex items-center text-slate-400 text-sm font-medium">
                      <MapPin size={14} className="mr-1" />
                      {resort.location}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {resort.amenities.map(amenity => (
                    <span key={amenity} className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold rounded-lg border border-slate-100">
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                   <div>
                    <span className="text-2xl font-bold text-charcoal">₹{resort.pricePerNight.toLocaleString()}</span>
                    <span className="text-slate-400 text-sm font-medium"> / night</span>
                  </div>
                  <GradientButton size="sm">Book Now</GradientButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// import { cn } from '../lib/utils';
