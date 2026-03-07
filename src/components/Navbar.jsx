import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // npm install lucide-react

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '#aboutus' }, // You can link to sections using IDs
    { name: 'Roles', path: '#roles' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl"
      >
        <div className="bg-richBlack/40 backdrop-blur-2xl border border-white/10 px-5 md:px-8 py-3 md:py-4 rounded-3xl md:rounded-full flex justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          
          {/* Branding Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-15 h-15 bg-gold rounded-full flex items-center justify-center font-black text-richBlack text-base group-hover:rotate-[360deg] transition-transform duration-1000 shadow-[0_0_20px_rgba(154,110,50,0.4)]">
                <img src="./logo.webp" alt="" />
              </div>
              {/* Decorative pulse effect */}
              <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-10 group-hover:opacity-40 transition-opacity" />
            </div>
            
            <div className="flex flex-col leading-tight">
              <span className="text-white font-black text-sm md:text-lg uppercase tracking-tight">
                Entrepreneurship Cell 
              </span>
              <span className="text-[10px] md:text-xs text-gold/80 font-bold tracking-[0.2em] uppercase">
                NIT Bhopal 
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                
                href={link.path}
                className={`text-xs font-bold uppercase tracking-widest transition-all relative group ${
                  location.pathname === link.path ? 'text-gold' : 'text-white/60 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}

            <Link 
              to="/apply" 
              className="group relative px-7 py-3 overflow-hidden rounded-full bg-gold text-black font-black text-xs uppercase hover:scale-105 border-2 border-gold hover:text-white transition-all active:scale-95"
            >
              <span className="relative z-10">Apply Now</span>
              <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gold hover:bg-white/5 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
  {isMobileMenuOpen && (
    <motion.div
      initial={{ clipPath: 'circle(0% at 90% 10%)' }} // Starts from the menu button
      animate={{ clipPath: 'circle(150% at 90% 10%)' }}
      exit={{ clipPath: 'circle(0% at 90% 10%)' }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="fixed inset-0 z-[90] bg-richBlack/98 backdrop-blur-3xl flex flex-col items-start justify-center px-10 gap-6 md:hidden origin-right"
    >
      {/* Background Decorative Text - Ultra faint */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/[0.02] pointer-events-none select-none italic">
        E-CELL
      </div>

      <div className="flex flex-col gap-4">
        {navLinks.map((link, i) => (
          <motion.div
            key={link.name}
            initial={{ opacity: 0, x: -50, rotate: -5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
          >
            <Link 
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-5xl font-black text-white hover:text-gold transition-colors uppercase tracking-tighter flex items-center gap-4 group"
            >
              <span className="text-gold text-sm font-mono opacity-50">0{i + 1}</span>
              {link.name}
              <motion.div 
                className="h-[2px] w-0 bg-gold group-hover:w-12 transition-all duration-300" 
              />
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-12 w-full"
      >
        <Link 
          to="/apply"
          onClick={() => setIsMobileMenuOpen(false)}
          className="group flex items-center justify-between w-full max-w-xs px-8 py-5 border border-gold/30 rounded-2xl bg-gold/5 text-gold font-black text-xl uppercase tracking-widest hover:bg-gold hover:text-richBlack transition-all"
        >
          APPLY NOW
          <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-richBlack">
            <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              →
            </motion.span>
          </div>
        </Link>
      </motion.div>

      {/* Mobile Footer Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 left-10 border-l border-gold/30 pl-4"
      >
        <p className="text-white/40 text-xs font-bold uppercase tracking-widest">NIT Bhopal Drive '26</p>
        <p className="text-gold/60 text-[10px] mt-1 italic">Igniting Entrepreneurship.</p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </>
  );
};

export default Navbar;