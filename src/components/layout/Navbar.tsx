import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GradientButton from '../shared/GradientButton';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stays', path: '/stays' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Agencies', path: '/agencies' },
    { name: 'Insurance', path: '/insurance' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md border-b border-slate-100 py-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 gradient-brand rounded-lg flex items-center justify-center text-white shadow-sm transition-transform group-hover:rotate-6">
              <Compass size={18} />
            </div>
            <span className="text-xl font-extrabold text-charcoal tracking-tight">
              SunPath
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[13px] font-bold transition-all hover:text-primary",
                  location.pathname === link.path ? "text-primary" : "text-slate/60"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="ml-4">
              <button className="px-5 py-2 rounded-full border border-slate-200 text-[11px] font-extrabold text-charcoal bg-white shadow-sm hover:shadow-md hover:bg-slate-50 transition-all uppercase tracking-wider">
                Sign In
              </button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
             <Link to="/cart" className="p-2 text-slate mr-2">
              <ShoppingCart size={20} />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium",
                    location.pathname === link.path 
                      ? "bg-slate-50 text-primary" 
                      : "text-slate hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <GradientButton className="w-full">Get Quote</GradientButton>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Helper imported locally to avoid circular deps if they occur, though unlikely here
// import { cn } from '../../lib/utils';
