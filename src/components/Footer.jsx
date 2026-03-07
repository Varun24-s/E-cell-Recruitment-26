import React from 'react';
import { Mail, MapPin, Phone, Linkedin, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-richBlack text-white pt-24 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* 1. BRAND & MISSION (Spans 5 columns) */}
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-5">
              <div className="md:p-3 border border-gold/20 rounded-full bg-gradient-to-br from-white/5 to-transparent">
                <img src="/logo.webp" alt="E-Cell Logo" className=" w-15 h-15 md:w-20 md:h-20 object-contain" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black uppercase ">
                  Entrepreneurship <br />
                  <span className="text-gold">Cell.</span>
                </h2>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] mt-2 font-bold">MANIT Bhopal</p>
              </div>
            </div>
            
            <p className="text-white/40 text-sm leading-relaxed max-w-sm font-light">
              Fostering innovation and entrepreneurship among students. Building the next generation of startup visionaries in Central India.
            </p>

            {/* Social Matrix */}
            <div className="flex gap-4">
              {[
                { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/company/ecell-manit" },
                { icon: <Instagram size={18} />, href: "https://www.instagram.com/ecell_nitb/" },
                { icon: <Facebook size={18} />, href: "https://www.facebook.com/ecellnitbhopal/" },
                { icon: <span className="font-black text-sm">X</span>, href: "https://x.com/ecell_nitb" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. QUICK LINKS (Spans 3 columns) */}
          <div className="md:col-span-3">
            <h4 className="text-gold font-black text-[10px] uppercase tracking-[0.4em] mb-10">Navigation</h4>
            <ul className="space-y-5">
              {['About Us', 'Roles', 'Rules'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-medium uppercase tracking-widest">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-gold transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CONTACT COMMAND (Spans 4 columns) */}
          <div className="md:col-span-4 space-y-10">
            <h4 className="text-gold font-black text-[10px] uppercase tracking-[0.4em] mb-10">Contact Hub</h4>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-2.5 rounded-xl bg-white/5 text-gold group-hover:bg-gold group-hover:text-black transition-all duration-75">
                  <MapPin size={18} />
                </div>
                <div className="text-sm text-white/50 leading-snug">
                  ROLTA Incubation Center, <br /> 
                  MANIT, Bhopal - 462003
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-2.5 rounded-xl bg-white/5 text-gold group-hover:bg-gold group-hover:text-black transition-all duration-75">
                  <Mail size={18} />
                </div>
                <a href="mailto:contact@ecellnitb.in" className="text-sm text-white/50 hover:text-white transition-colors tracking-wide">
                  contact@ecellnitb.in
                </a>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <Phone size={14} className="text-gold" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Direct Lines</span>
                </div>
                <div className="grid grid-cols-1 gap-2 text-[13px] text-white/50">
                   <div className="flex justify-between hover:text-white transition-colors"><span>Muskan Yadav</span> <span className="font-mono text-xs">+91 7223841399</span></div>
                   <div className="flex justify-between hover:text-white transition-colors"><span>Sannidhya Srivastava</span> <span className="font-mono text-xs">+91 7607476106</span></div>
                   <div className="flex justify-between hover:text-white transition-colors"><span>Nidhi Singh Thakur</span> <span className="font-mono text-xs">+91 9479606424</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FINAL SIGN-OFF */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] text-white/20 uppercase tracking-[0.5em] font-medium text-center md:text-left">
            Copyright © {currentYear} Entrepreneurship Cell NIT Bhopal
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;