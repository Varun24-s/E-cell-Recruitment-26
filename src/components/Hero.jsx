import { motion, useScroll, useTransform } from 'framer-motion';
import { redirect, useNavigate } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  // UX-Heavy Parallax: Image scales up slightly, Text moves up faster
  const bgScale = useTransform(scrollY, [0, 1000], [1, 1.15]);
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-black">
      
      {/* 1. Background Image Layer */}
      <motion.div 
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        {/* <img 
          src="/team-photo.jpg" 
          alt="E-Cell Bhopal Team" 
          className="w-full h-full object-cover grayscale opacity-60 md:opacity-50" 
        /> */}
        
        {/* Advanced Gradient Overlays for Readability & Premium Look */}
        {/* Side vignette for text clarity */}
        
        {/* Bottom fade into the next section */}
        
        {/* Subtle Gold Tint Overlay */}
        
      </motion.div>

      {/* 2. Content Layer */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          style={{ y: textY, opacity }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {/* Accent Label */}
          <motion.div 
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1  }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "5%" }}
              transition={{ delay: 0.2, duration: 0.5 }}
            className="h-[1px] bg-gold " />
            <span className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-bold">
              #makethingshappen
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-7xl md:text-8xl lg:text-6xl font-black text-white leading-tight">
            JOIN THE <br />
            <span className="text-gold not-italic">ENTREPRENEURSHIP CELL.</span>
          </h1>

          <p className="mt-8 text-white/70 text-base md:text-xl max-w-xl font-light leading-relaxed">
            Central India's biggest entrepreneurship hub is looking for its next generation of leaders. 
            Are you ready to build the future?
          </p>

          {/* Responsive Button Group */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-5">
            <button 
              onClick={() => navigate('/apply')}
              className="w-full sm:w-auto group flex items-center justify-center gap-4 bg-gold px-10 py-5 rounded-full font-black text-richBlack hover:bg-gold-light transition-all active:scale-95 text-base shadow-[0_10px_30px_rgba(154,110,50,0.3)]"
            >
              APPLY NOW
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>

            <a 
            href="https://www.youtube.com/watch?v=tVyQgmW8obs"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-4 px-10 py-5 rounded-full border border-white/20 hover:bg-white/10 backdrop-blur-md transition-all text-sm font-bold">
              <Play size={16} className="fill-white" />
              WATCH AFTERMOVIE
            </a>
          </div>
        </motion.div>
      </div>

      {/* 3. Floating Scroll Indicator (UX Detail) */}
      
    </section>
  );
};

export default Hero;