import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[999] bg-richBlack flex flex-col items-center justify-center overflow-hidden"
        >
            {/* BACKGROUND TEXTURE - Subtle moving gold lines */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#9A6E32_1px,transparent_1px),linear-gradient(to_bottom,#9A6E32_1px,transparent_1px)] bg-size-[40px_40px]" />
            </div>

            <div className="relative flex flex-col justify-center items-center">
                {/* THE ICON - Animated Gold Square */}
                <div className="relative w-60 h-60 mb-10 flex items-center justify-center">
                    {/* Outer Ring - Clockwise */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-t-[2px] border-r-[2px] border-gold rounded-full"
                    />

                    {/* Inner Ring - Counter-Clockwise */}
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-4 border-l-[2px] border-b-[2px] border-gold/60 rounded-full"
                    />

                    {/* Center Logo */}
                    <img src="/logo.webp" alt="Logo" className="w-40 h-40 z-10" />
                </div>

                {/* TYPOGRAPHY REVEAL */}
                <div className="h-12 flex flex-col text-center items-center">
                    <motion.span
                        initial={{ y: 30 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "circOut" }}
                        className="text-gold font-black md:text-4xl text-2xl uppercase tracking-wider mb-1"
                    >
                        Entrepreneurship <br /> <span className="text-white text-center">Cell</span>
                    </motion.span>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
                        className="h-4 bg-gold mt-2"
                    />

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-gold font-bold md:text-lg text-md uppercase tracking-[0.4em] mt-2"
                    >
                        NIT Bhopal
                    </motion.span>
                </div>
            </div>


        </motion.div>
    );
};

export default Loader;