import { useRef, useState } from 'react';
import { motion, AnimatePresence, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const rolesData = [
    {
        id: '04',
        title: 'Event Manager',
        description: 'Event Managers at E-Cell oversee event planning, promotion, and execution. They develop PR strategies, manage social media, handle press releases, coordinate promotions, and build stakeholder relationships. Their goal is to ensure events are well-organized, widely publicized, and effectively engage the target audience.',
        asset: '/assets/em.png'
    },
    {
        id: '02',
        title: 'Sponsorship Executive',
        description: 'Sponsorship Executives secure funding and partnerships for E-Cell events. They identify potential sponsors, craft tailored proposals, and negotiate agreements. Working closely with the team, they ensure partnerships align with both parties’ goals, supporting E-Cell’s initiatives through strategic collaborations.',
        asset: '/assets/spons.png'
    },
    {
        id: '06',
        title: 'Content Writer',
        description: 'Content Writers at E-Cell create engaging content for the website, social media, emails, brochures, and press releases. They align messaging with communication goals and collaborate with teams to ensure content is tailored, impactful, and effectively reaches the target audience.',
        asset: '/assets/cw_1.png'
    },
    {
        id: '03',
        title: 'Designer',
        description: 'Designers at E-Cell create posters, brochures, event booths, and websites, ensuring a visually appealing and cohesive brand identity. They align all visual elements with E-Cell’s branding and communication goals, maintaining consistency across digital and print materials.',
        asset: '/assets/des.png'
    },
    {
        id: '05',
        title: 'Video Editor',
        description: 'Video Editors at E-Cell create and edit videos for the website and social media, including the E-Summit aftermovie. They ensure high-quality, engaging content that aligns with E-Cell’s branding, capturing key moments and showcasing the essence of its events.',
        asset: '/assets/ve.png'
    },
    {
        id: '01',
        title: 'Web Developer',
        description: 'Web Developers at E-Cell are responsible for creating and maintaining the websites for various events and the official E-Cell website. Web Developers work closely with other team members, including content writers and designers, to ensure the website aligns with the teams goals and objectives.',
        asset: '/assets/webd.png'
    },
];

const Roles = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    const [activeIndex, setActiveIndex] = useState(0);

    // Parallax & Spin Logic
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
    const rotateZ = useTransform(scrollYProgress, [0, 1], [0, 720]); // Two full spins
    const logoOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.15, 0.15, 0]);

    return (
        <section ref={containerRef} id='roles' className="relative w-full bg-richBlack py-20 md:py-32 px-6 overflow-hidden min-h-screen flex flex-col items-center">

            {/* 1. BACKGROUND IMAGE LAYER */}
            

            {/* 2. THE 3D SPINNING LOGO BACKGROUND */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div style={{ perspective: '2000px' }} className="w-full h-full flex items-center justify-center">
                    <motion.div
                        style={{ 
                            rotateZ: rotateZ,
                            opacity: logoOpacity,
                        }}
                        className="relative w-[40vw] h-[40vw] max-w-[500px] max-h-[500px]"
                    >
                        {/* FRONT SIDE */}
                        <div 
                            className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                            style={{ 
                                backgroundImage: `url('./logo.webp')`, // Update with your actual logo path
                                backfaceVisibility: 'hidden' 
                            }}
                        />
                        {/* BACK SIDE (Mirrored for the spin) */}
                        <div 
                            className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                            style={{ 
                                backgroundImage: `url('./logo.webp')`,
                                backfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)'
                            }}
                        />
                    </motion.div>
                </div>
            </div>

            {/* Fading Blends */}
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />
            

            {/* 3. HEADER */}
            <div className="w-full mb-12 text-center relative z-20">
                <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="w-8 h-[1px] bg-gold" />
                    <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">The Verticals</span>
                </div>
                <h2 className="text-4xl md:text-7xl font-black text-white text-center uppercase tracking-tighter">
                    Join Our <span className="text-gold font-medium">Team.</span>
                </h2>
                <p className="text-white/40 text-sm text-center md:text-base max-w-2xl mx-auto mt-4">
                    E-Cell NIT Bhopal is always on the lookout for passionate individuals to join our dynamic team. Whether you're a creative designer, a tech-savvy developer, or a content writer with a flair for storytelling, there's a place for you here.
                </p>
            </div>

            {/* 4. THE PILL NAVIGATION */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 max-w-5xl relative z-20">
                {rolesData.map((role, index) => (
                    <button
                        key={role.id}
                        onClick={() => setActiveIndex(index)}
                        className={`px-6 md:px-8 py-3 rounded-full border text-[10px] md:text-xs uppercase tracking-[0.2em] font-black transition-all duration-500 ${activeIndex === index
                            ? 'bg-gold border-gold text-richBlack scale-105 shadow-[0_0_30px_rgba(154,110,50,0.3)]'
                            : 'border-white/10 text-white/40 hover:border-white/30'
                            }`}
                    >
                        {role.title}
                    </button>
                ))}
            </div>

            {/* 5. DYNAMIC CONTENT CARD */}
            <div className="w-full max-w-6xl px-4 md:px-0 relative z-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="relative overflow-hidden bg-black/40 border border-white/5 rounded-[3rem] md:rounded-[5rem] p-10 md:p-24"
                    >
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/10 blur-[120px] rounded-full pointer-events-none" />
                        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

                        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                            <div className="w-full lg:w-1/2 flex justify-center relative">
                                <motion.div
                                    animate={{
                                        y: [0, -20, 0],
                                        rotate: [0, 2, 0]
                                    }}
                                    transition={{
                                        duration: 6,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="relative z-10 w-56 h-56 md:w-96 md:h-96"
                                >
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-gold/20 blur-2xl rounded-full opacity-50" />
                                    <img
                                        src={rolesData[activeIndex].asset}
                                        alt=""
                                        className="w-full h-full object-contain filter brightness-110 contrast-110 drop-shadow-[0_0_40px_rgba(154,110,50,0.3)]"
                                    />
                                </motion.div>
                            </div>

                            <div className="w-full lg:w-1/2 text-left">
                                <div className="mb-8 overflow-hidden">
                                    <motion.h3
                                        initial={{ y: "100%" }}
                                        animate={{ y: 0 }}
                                        className="text-3xl md:text-5xl font-black text-gold uppercase tracking-tight"
                                    >
                                        {rolesData[activeIndex].title.split(' ')[0]} <br />
                                        <span className="text-white font-medium">
                                            {rolesData[activeIndex].title.split(' ').slice(1).join(' ')}
                                        </span>
                                    </motion.h3>
                                </div>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-white/40 text-sm md:text-lg font-light leading-relaxed mb-12 max-w-lg mx-auto lg:mx-0"
                                >
                                    {rolesData[activeIndex].description}
                                </motion.p>

                                <motion.button
                                        onClick={() => navigate('/apply')}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group relative inline-flex items-center justify-center px-10 py-5 bg-gold rounded-full overflow-hidden transition-all shadow-[0_15px_40px_-10px_rgba(154,110,50,0.4)]"
                                >
                                    <span className="relative z-10 text-richBlack font-black text-xs uppercase tracking-[0.3em]">
                                        Apply Now
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            
        </section>
    );
};

export default Roles;