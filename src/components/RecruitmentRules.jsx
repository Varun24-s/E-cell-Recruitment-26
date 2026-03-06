import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

const rules = [
    "Only First year B.Tech/B.Arch/B.plan students from MANIT can apply for the recruitment process.",
    "Interested students can apply in a maximum of two verticals.",
    "Interested students can apply for the recruitment through the official website of Entrepreneurship Cell MANIT Bhopal.",
    "The recruitment shall be done in three rounds and in a hybrid manner.",
    "The first round shall be online where all participants will be given a task according to their verticals. Participants who clear this round shall advance to the offline interview round.",
    "The participants who advance the offline interview round shall face an HR interview round.",
    "Any form of plagiarism or use of unfair means in any stage of the recruitment shall lead to immediate disqualification of a candidate.",
    "Any participant who fails to abide by the deadline set for task submission shall not be considered. Thus, participants must strictly adhere to the timings."
];

const RecruitmentRules = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="bg-richBlack py-15 px-6 md:px-16 relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
                
                {/* Section Header */}
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-40">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-[1px] bg-gold" />
                            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">Guidelines</span>
                        </div>
                        <h2 className="md:text-6xl text-4xl font-black text-white tracking-tighter uppercase leading-none">
                            RECRUITMENT <span className="text-gold italic">RULES.</span>
                        </h2>
                        <p className="mt-8 text-white/20 font-mono text-[10px] uppercase tracking-widest leading-loose">
                            Protocol Version 2026.1 <br />
                            MANIT Bhopal
                        </p>
                    </div>
                </div>

                {/* Rules Stream */}
                <div className="lg:col-span-8 relative">
                    {/* The Kinetic Thread */}
                    <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/5" />
                    <motion.div 
                        style={{ scaleY }}
                        className="absolute left-0 top-0 bottom-0 w-[1px] bg-gold origin-top z-10"
                    />

                    <div className="flex flex-col gap-10">
                        {rules.map((rule, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                viewport={{ once: true, margin: "-20%" }}
                                className="relative pl-12 group"
                            >
                                {/* Rule Number Anchor */}
                                <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-richBlack border border-gold group-hover:bg-gold transition-colors duration-500 z-20" />
                                
                                <span className="block text-gold font-mono text-[10px] uppercase tracking-widest mb-4">
                                    Regulation // 0{index + 1}
                                </span>
                                
                                <p className="text-white text-sm md:text-lg font-light leading-relaxed group-hover:text-white transition-colors duration-700">
                                    {rule}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Subtle Backdrop Decor */}
            <div className="absolute bottom-0 right-0 p-16 opacity-4 pointer-events-none hidden lg:block">
                <h3 className="text-[5rem] font-black text-white/60 tracking-tighter leading-none">SHAT SHAT</h3>
            </div>
        </section>
    );
};

export default RecruitmentRules;