import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Pause, Play, X } from 'lucide-react';

const glimpses = [
    { id: 1, src: '/logo.webp', title: 'E-Summit 25', tag: 'Core Team' },
    { id: 2, src: '/logo.webp', title: 'Ideathon Night', tag: 'Vanguard' },
    { id: 3, src: '/logo.webp', title: 'Workshop Sync', tag: 'Tech Vertical' },
    { id: 4, src: '/logo.webp', title: 'Startup Expo', tag: 'Outreach' },
    { id: 5, src: '/logo.webp', title: 'Internal Meet', tag: 'Operations' },
];

const InfiniteStack = () => {
    const [index, setIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [selectedImg, setSelectedImg] = useState(null);

    useEffect(() => {
        if (isPaused || selectedImg) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % glimpses.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [isPaused, selectedImg]);

    return (
        <section className="relative py-32 bg-black overflow-hidden flex flex-col items-center">
            
            <div className="max-w-4xl text-center mb-5 relative z-10">
                <h2 className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] mb-4">#makethingshappen</h2>
                <h3 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
                    TEAM <span className="text-gold">GLIMPSES.</span>
                </h3>
            </div>

            {/* 1. LIGHTBOX OVERLAY */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 bg-black/95 backdrop-blur-2xl"
                    >
                        <motion.button
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            onClick={() => setSelectedImg(null)}
                            className="absolute top-10 right-10 z-[110] p-4 rounded-full border border-gold bg-gold text-black hover:bg-black hover:text-white transition-colors"
                        >
                            <X size={24} strokeWidth={3} />
                        </motion.button>

                        <motion.div
                            layoutId={`img-${selectedImg.id}`} // Shared ID only active here
                            className="relative w-full max-w-6xl aspect-video rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl"
                        >
                            <img src={selectedImg.src} alt={selectedImg.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 2. THE 3D STACK */}
            <div
                className="relative w-full max-w-4xl h-[450px] md:h-[550px] flex items-center justify-center"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <AnimatePresence initial={false} mode='popLayout'>
                    {glimpses.map((item, i) => {
                        const isCenter = i === index;
                        const isRight = i === (index + 1) % glimpses.length;
                        const isLeft = i === (index - 1 + glimpses.length) % glimpses.length;

                        if (!isCenter && !isRight && !isLeft) return null;

                        return (
                            <motion.div
                                key={item.id}
                                // Removed layoutId from here to prevent the "stutter" during scroll
                                initial={{ 
                                    opacity: 0, 
                                    scale: 0.6, 
                                    x: isRight ? "100%" : isLeft ? "-100%" : 0 
                                }}
                                animate={{
                                    opacity: isCenter ? 1 : 0.3,
                                    scale: isCenter ? 1 : 0.75,
                                    x: isCenter ? 0 : isRight ? "70%" : "-70%",
                                    zIndex: isCenter ? 30 : 10,
                                    filter: isCenter ? "grayscale(0%)" : "grayscale(100%) blur(4px)",
                                }}
                                exit={{ 
                                    opacity: 0, 
                                    scale: 0.6, 
                                    x: isLeft ? "-100%" : "100%",
                                    zIndex: 0
                                }}
                                transition={{ 
                                    duration: 0.8, 
                                    ease: [0.16, 1, 0.3, 1] // Quintic ease-out for prestige feel
                                }}
                                className="absolute w-[320px] md:w-[500px] aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-black"
                            >
                                <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                                {isCenter && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute bottom-10 left-10 right-10 flex justify-between items-end"
                                    >
                                        

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedImg(item);
                                            }}
                                            className="group p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white hover:bg-gold hover:text-black transition-all active:scale-95"
                                        >
                                            <Maximize2 size={20} className="group-hover:rotate-12 transition-transform" />
                                        </button>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* 3. PROGRESS BAR */}
            <div className="mt-12 flex flex-col items-center gap-6 relative z-20">
                <div className="flex gap-3">
                    {glimpses.map((_, i) => (
                        <div 
                            key={i}
                            className="h-1 bg-white/10 rounded-full overflow-hidden relative"
                            style={{ width: i === index ? 40 : 12, transition: 'width 0.5s ease' }}
                        >
                            {i === index && (
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "0%" }}
                                    transition={{ duration: 3, ease: "linear" }}
                                    className="absolute inset-0 bg-gold"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfiniteStack;