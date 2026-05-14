import { Compass, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Link to="/" className="flex items-center gap-2 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
              <div className="w-6 h-6 gradient-brand rounded" />
              <span className="text-sm font-extrabold tracking-tight text-charcoal">SunPath</span>
            </Link>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest hidden md:block">
              Kerala Tourism Excellence Award 2023
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              24/7 Support
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              Verified Properties
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              Secure Payments
            </span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-extrabold text-slate-300 uppercase tracking-[0.2em]">
          <p>© 2024 SunPath Travel Consulting Pvt Ltd</p>
          <div className="flex gap-6">
            <Link to="/stays" className="hover:text-primary transition-colors">Stays</Link>
            <Link to="/vehicles" className="hover:text-primary transition-colors">Vehicles</Link>
            <Link to="/destinations" className="hover:text-primary transition-colors">Destinations</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
