import { Home, Car, Users, Map } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const services = [
  {
    icon: Home,
    title: 'Resort Stays',
    description: 'Boutique resorts and premium villas for your perfect getaway.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Car,
    title: 'Vehicle Rentals',
    description: 'From compact cars to 12-seater traveller vans with drivers.',
    color: 'bg-yellow-50 text-yellow-600'
  },
  {
    icon: Users,
    title: 'Travel Agencies',
    description: 'Connect with verified local agencies for custom packages.',
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    icon: Map,
    title: 'Tourist Guides',
    description: 'Expert local guides to show you the hidden gems of every city.',
    color: 'bg-purple-50 text-purple-600'
  },
];

export default function Services() {
  return (
    <div className="bento-card h-full p-6 flex flex-col">
      <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-4">Our Specialities</h3>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 group",
              service.title === 'Resort Stays' ? 'bg-sky-50' :
              service.title === 'Vehicle Rentals' ? 'bg-yellow-50' :
              service.title === 'Travel Agencies' ? 'bg-slate-50' : 'bg-emerald-50'
            )}
          >
            <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center transition-transform group-hover:scale-110">
              <service.icon size={16} className={cn(
                 service.title === 'Resort Stays' ? 'text-[#4DA8DA]' :
                 service.title === 'Vehicle Rentals' ? 'text-[#F9D342]' :
                 service.title === 'Travel Agencies' ? 'text-slate-400' : 'text-emerald-400'
              )} />
            </div>
            <span className="text-[10px] font-extrabold text-charcoal">{service.title}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// import { cn } from '../../lib/utils';
