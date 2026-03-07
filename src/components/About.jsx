import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax Offsets for Elements
    const videoY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const missionY = useTransform(scrollYProgress, [0, 1], [0, 40]);
    const whatWeDoY = useTransform(scrollYProgress, [0, 1], [0, -20]);

    // Background Parallax - makes the image move slower than the scroll
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <section
            ref={containerRef}
            id="aboutus"
            className="relative bg-richBlack pt-5 pb-15 md:py-48 px-6 overflow-hidden"
        >
            {/* 1. PARALLAX BACKGROUND IMAGE */}
            <motion.div
                style={{
                    backgroundImage: `url('./aboutBg.png')`,
                    y: bgY
                }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none"
            />

            {/* 2. TOP & BOTTOM BLEND GRADIENTS */}
            {/* These ensure the section 'melts' into the ones above and below */}
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />

            <div className="max-w-7xl mx-auto relative z-20">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-20 text-center"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-8 h-[1px] bg-gold" />
                        <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">The Verticals</span>
                    </div>
                    <h3 className="text-5xl md:text-7xl font-black text-white  uppercase leading-none">
                        About <span className="text-gold font-medium">E-Cell NITB.</span>
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

                    {/* Left: The Video Viewport */}
                    <div className="lg:col-span-6 group/viewport relative mt-10 lg:mt-0">
                        <motion.div
                            style={{ y: videoY }}
                            className="relative aspect-video rounded-[2rem] p-px bg-gradient-to-br from-gold/40 via-transparent to-white/10 shadow-[0_0_100px_rgba(154,110,50,0.15)] overflow-hidden"
                        >
                            <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden bg-richBlack">
                                <iframe
                                    className="w-full h-full object-cover grayscale-[40%] group-hover/viewport:grayscale-0 group-hover/viewport:scale-105 transition-all duration-1000"
                                    src="https://www.youtube.com/embed/tVyQgmW8obs?autoplay=&mute=1&loop=1&playlist=tVyQgmW8obs&controls=0&showinfo=0&modestbranding=1"
                                    allow="encrypted-media"
                                    loading="lazy"
                                />

                                {/* Scanner Effect Overlay */}
                                <motion.div
                                    animate={{ y: ["-100%", "250%"] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 w-full h-[20%] bg-gradient-to-b from-transparent via-gold/10 to-transparent z-20 pointer-events-none"
                                />

                                <div className="absolute top-4 left-4 z-30 flex items-center gap-2 bg-richBlack/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-white font-bold uppercase tracking-widest">
                                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" /> System Live
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: The Content */}
                    <div className="lg:col-span-6 space-y-16">

                        {/* Mission */}
                        <motion.div style={{ y: missionY }}>
                            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">01 / The Purpose</span>
                            <h4 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3 uppercase tracking-tighter">
                                OUR <span className="text-gold font-medium">MISSION.</span>
                            </h4>
                            <p className="text-white/50 text-base md:text-lg font-light leading-relaxed max-w-lg">
                                To ignite the <span className="text-white font-medium">entrepreneurial spark</span> within NIT Bhopal. We provide the mentorship, resources, and network required to transform raw ideas into startups.
                            </p>
                        </motion.div>

                        {/* Action */}
                        <motion.div style={{ y: whatWeDoY }}>
                            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">02 / The Action</span>
                            <h4 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3 uppercase tracking-tighter">
                                WHAT WE <span className="text-gold font-medium">DO.</span>
                            </h4>
                            <p className="text-white/50 text-base md:text-lg font-light leading-relaxed max-w-lg">
                                From hosting Central India's largest E-Summits to conducting hands-on workshops,
                                we bridge the gap between classroom theory and real-world execution.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Ghost Detail */}
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 text-[8rem] font-black text-white/[0.01] pointer-events-none select-none uppercase -rotate-90">
                TEZZZ
            </div>
        </section>
    );
};

export default About;