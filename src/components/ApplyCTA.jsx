import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const ApplyCTA = () => {
    
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    return (
        <section ref={containerRef} className="relative bg-black px-6 py-30 overflow-hidden">

            <motion.div 
                style={{ 
                    backgroundImage: `url('./rolesBg.png')`,
                    y: bgY 
                }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none"
            />

            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />

            {/* 1. BACKGROUND AMBIANCE */}
            {/* A massive, blurred gold sun rising from the bottom */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2  bg-gold/10 blur-[150px] rounded-t-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">

                {/* 2. THE HOOK */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <span className="text-gold font-bold tracking-[0.8em] uppercase text-[10px] block mb-6">
                        Final Step
                    </span>
                    <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.85]">
                        READY TO
                        <span className="text-gold font-medium"> TRANSCEND?</span>
                    </h2>
                </motion.div>

                {/* 3. THE DESCRIPTION */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-white/40 text-md md:text-lg font-light max-w-2xl mb-16 leading-relaxed"
                >
                    The gates to E-Cell NIT Bhopal’s 2026 cohort are open.
                    Bring your ambition, your skill, and your vision. We’ll provide the rest.
                </motion.p>

                {/* 4. THE MAGNETIC GATEWAY BUTTON */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    {/* 1. THE OUTER RADIANCE */}
                    {/* This creates a soft halo that pulses slightly on hover */}
                    <div className="absolute inset-[-20px] bg-gold/20 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <Link
                        to="/apply"
                        className="relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden transition-all duration-500"
                    >
                        {/* 2. THE LIQUID BORDER */}
                        {/* A slow-rotating gradient that gives the edge a "living" gold feel */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent group-hover:animate-[spin_3s_linear_infinite] opacity-30 group-hover:opacity-100" />

                        {/* 3. THE MAIN BODY */}
                        <div className="relative px-2 py-2 md:px-6 md:py-3 bg-gold rounded-full flex items-center gap-6 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]">

                            {/* Glossy Reflective Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-gold via-gold to-transparent opacity-90" />

                            {/* The Text */}
                            <span className="relative z-10 text-black font-black text-xs md:text-sm uppercase tracking-[0.5em] ml-2">
                                Launch <span className="text-black italic">Application</span>
                            </span>

                            {/* 4. THE KINETIC ICON */}
                            {/* The black circle stays steady while the arrow reacts to your move */}
                            <div className="relative z-10 w-12 h-12 rounded-full bg-black flex items-center justify-center transition-all duration-500 group-hover:bg-gold group-hover:scale-110">
                                <ArrowUpRight
                                    className="text-white group-hover:text-black group-hover:rotate-45 transition-all duration-500"
                                    size={22}
                                />
                            </div>

                            {/* Subtle Inner Shimmer */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                        </div>
                    </Link>

                    {/* 5. SUBTLE CAPTION */}
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full text-center">
                        <p className="text-white/20 font-mono text-[8px] uppercase tracking-[0.6em] group-hover:text-gold/40 transition-colors">
                            Authorize Selection Round 1.0
                        </p>
                    </div>
                </motion.div>

                {/* 5. SUBTLE URGENCY DECOR */}
                

            </div>

            {/* 6. CORNER DECOR: THE SESSIONS */}
            <div className="absolute bottom-12 left-12 hidden md:block">
                <p className="text-white/5 font-black text-6xl tracking-tighter uppercase leading-none">
                    Session <br /> 26-27
                </p>
            </div>
        </section>
    );
};

export default ApplyCTA;