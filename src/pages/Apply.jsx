import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Send, CheckCircle2, Loader2, ExternalLink, AlertCircle } from 'lucide-react';

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

const WHATSAPP_LINKS = {
    'Event Manager': 'https://chat.whatsapp.com/example1',
    'Sponsorship Executive': 'https://chat.whatsapp.com/example2',
    'Content Writer': 'https://chat.whatsapp.com/example3',
    'Designer': 'https://chat.whatsapp.com/example4',
    'Video Editor': 'https://chat.whatsapp.com/example5',
    'Web Developer': 'https://chat.whatsapp.com/example6',
};

const ApplyPage = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        fullName: '',
        scholarId: '',
        whatsapp: '',
        email: '',
        verticals: [],
        whyECell: ''
    });

    // --- VALIDATION LOGIC ---
    const validateStep = () => {
        if (step === 1) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!formData.fullName.trim() || formData.fullName.length < 3) return "Full Name is required (Min 3 letters)";
            if (!/^\d{11}$/.test(formData.scholarId)) return "Scholar ID must be exactly 11 digits";
            if (!/^\d{10}$/.test(formData.whatsapp)) return "WhatsApp must be a 10-digit number";
            if (!emailRegex.test(formData.email)) return "Please enter a valid email address";
        }
        if (step === 2 && formData.verticals.length !== 2) return "Selection required: Choose exactly 2 domains";
        if (step === 3 && formData.whyECell.trim().length < 50) return "Response too short: Minimum 50 characters required";
        return null;
    };

    const handleInputChange = (field, value) => {
        setError("");
        if (field === 'fullName') {
            setFormData(prev => ({ ...prev, [field]: value.replace(/[^a-zA-Z\s]/g, "") }));
        } else if (field === 'scholarId' || field === 'whatsapp') {
            setFormData(prev => ({ ...prev, [field]: value.replace(/\D/g, "").slice(0, field === 'scholarId' ? 11 : 10) }));
        } else {
            setFormData(prev => ({ ...prev, [field]: value }));
        }
    };

    const toggleVertical = (role) => {
        setError("");
        setFormData(prev => {
            const isSelected = prev.verticals.includes(role);
            if (isSelected) return { ...prev, verticals: prev.verticals.filter(r => r !== role) };
            if (prev.verticals.length < 2) return { ...prev, verticals: [...prev.verticals, role] };
            return prev;
        });
    };

    const handleSubmit = async () => {
        const errorMsg = validateStep();
        if (errorMsg) { setError(errorMsg); return; }
        setLoading(true);
        try {
            await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            setSubmitted(true);
        } catch (err) { setError("Server error. Please try again."); }
        finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-richBlack text-white selection:bg-gold selection:text-richBlack">



            <main className="pt-44 pb-24 px-6 relative flex flex-col items-center overflow-hidden">

                {/* BACKGROUND GLOWS */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="w-full max-w-3xl relative z-10">

                    {/* 2. MAIN PAGE HEADING (HERO) */}
                    {!submitted && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-10"
                        >
                            <h1 className="text-gold font-black tracking-[0.6em] uppercase text-[10px] mb-4">#thevanguardjourney</h1>
                            <h2 className="text-5xl md:text-5xl font-black text-white uppercase ">
                                JOIN THE
                                <span className="text-gold italic"> TEAM.</span>
                            </h2>

                        </motion.div>
                    )}

                    {submitted ? (
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-white/[0.02] p-12 rounded-[3rem] border border-white/5 backdrop-blur-xl">
                            <CheckCircle2 size={50} className="text-gold mx-auto mb-6" />
                            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">Success.</h2>
                            <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-10">Join your vertical WhatsApp groups:</p>
                            <div className="space-y-4">
                                {formData.verticals.map((role) => (
                                    <a key={role} href={WHATSAPP_LINKS[role]} target="_blank" rel="noreferrer" className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-gold group transition-all">
                                        <span className="font-black uppercase tracking-widest text-xs">{role}</span>
                                        <ExternalLink size={18} className="text-gold group-hover:scale-110 transition-transform" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            {/* 3. STEP INDICATOR */}
                            <div className="mb-12">
                                <div className="flex justify-between items-end mb-4">
                                    <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px]">Step 0{step}</span>
                                    <span className="text-white/20 font-mono text-[10px]">0{step} / 03</span>
                                </div>
                                <div className="h-[2px] w-full bg-white/5 relative">
                                    <motion.div className="absolute h-full bg-gold shadow-[0_0_15px_#9A6E32]" animate={{ width: `${(step / 3) * 100}%` }} />
                                </div>
                            </div>

                            {/* ERROR FEEDBACK */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-[10px] font-black uppercase tracking-widest">
                                        <AlertCircle size={14} /> {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* 4. FORM FIELDS */}
                            <div className="md:min-h-[340px] min-h-[550px]">
                                <AnimatePresence mode="wait">
                                    <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">

                                        {step === 1 && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                                                <InputField label="Full Name" placeholder="Ex: Rahul Sharma" value={formData.fullName} onChange={(v) => handleInputChange('fullName', v)} />
                                                <InputField label="Scholar ID" placeholder="11 Digit Number" value={formData.scholarId} onChange={(v) => handleInputChange('scholarId', v)} />
                                                <InputField label="WhatsApp No." placeholder="10 Digit Number" value={formData.whatsapp} onChange={(v) => handleInputChange('whatsapp', v)} />
                                                <InputField label="Email ID" placeholder="name@example.com" value={formData.email} onChange={(v) => handleInputChange('email', v)} />
                                            </div>
                                        )}

                                        {step === 2 && (
                                            <div className="space-y-6">
                                                <p className="text-white/40 text-[11px] uppercase tracking-widest italic text-center">Select exactly two domains to proceed</p>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {Object.keys(WHATSAPP_LINKS).map((role) => (
                                                        <RoleCard key={role} title={role} selected={formData.verticals.includes(role)} onClick={() => toggleVertical(role)} disabled={formData.verticals.length >= 2 && !formData.verticals.includes(role)} />
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {step === 3 && (
                                            <div className="space-y-4">
                                                <TextAreaField label="Why E-Cell?" value={formData.whyECell} onChange={(v) => handleInputChange('whyECell', v)} />
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] text-white/20 uppercase tracking-widest">Min 50 characters</span>
                                                    <p className={`text-[9px] font-bold uppercase tracking-widest ${formData.whyECell.length < 50 ? 'text-white/20' : 'text-gold'}`}>
                                                        {formData.whyECell.length} / 50
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                    </motion.div>
                                </AnimatePresence>
                            </div>


                            {/* 5. FOOTER NAVIGATION */}
                            <div className="mt-16 pt-10 border-t border-white/[0.03] relative">

                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

                                <div className="flex justify-between items-center">

                                    <button
                                        onClick={() => setStep(s => Math.max(1, s - 1))}
                                        className={`
        group flex items-center gap-2 text-white/30 hover:text-white 
        uppercase text-[10px] font-black tracking-[0.3em] transition-all duration-300
        ${step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-pointer'}
      `}
                                    >
                                        <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                                        <span>Back</span>
                                    </button>


                                    <div className="relative group">

                                        <div className="absolute -inset-1 bg-gold/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        <button
                                            onClick={step === 3 ? handleSubmit : () => {
                                                const err = validateStep();
                                                if (err) setError(err);
                                                else setStep(s => s + 1);
                                            }}
                                            disabled={loading || (step === 2 && formData.verticals.length !== 2)}
                                            className={`
          relative flex items-center gap-3 px-10 py-5 rounded-full 
          font-black text-[10px] uppercase tracking-[0.4em] 
          transition-all duration-500 active:scale-95
          ${loading
                                                    ? 'bg-white/5 text-white/20 cursor-wait'
                                                    : (step === 2 && formData.verticals.length !== 2)
                                                        ? 'bg-white/5 text-white/10 border border-white/5 cursor-not-allowed opacity-50'
                                                        : 'bg-gold text-richBlack cursor-pointer hover:shadow-[0_10px_40px_rgba(154,110,50,0.3)] hover:-translate-y-1'
                                                }
        `}
                                        >
                                            {loading ? (
                                                <>
                                                    <Loader2 className="animate-spin" size={16} />
                                                    <span>Processing</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>{step === 3 ? "Submit" : "Continue"}</span>
                                                    {step !== 3 && <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                                                    {step === 3 && <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>


                                {step === 2 && formData.verticals.length !== 2 && (
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center mt-6 text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]"
                                    >
                                        Selection Required: {formData.verticals.length} / 2 chosen
                                    </motion.p>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};



const InputField = ({ label, placeholder, value, onChange }) => (
    <div className="flex flex-col gap-3 group">
        <label className="text-gold font-black text-xs uppercase tracking-[0.3em] ml-1">{label}</label>
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="bg-white/[0.03] border border-white/10 rounded-xl px-6 py-5 text-white focus:outline-none focus:border-gold/40 transition-all placeholder:text-white/5 text-md font-medium" />
    </div>
);

const TextAreaField = ({ label, value, onChange }) => (
    <div className="flex flex-col gap-3">
        <label className="text-gold font-black text-xs uppercase tracking-[0.3em] ml-1">{label}</label>
        <textarea rows={8} value={value} onChange={(e) => onChange(e.target.value)} placeholder="What motivates you? What will you bring to the team?" className="bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-gold/40 transition-all placeholder:text-white/5 resize-none text-md leading-relaxed font-medium" />
    </div>
);

const RoleCard = ({ title, selected, onClick, disabled }) => (
    <div onClick={!disabled || selected ? onClick : undefined} className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between ${selected ? 'bg-gold border-gold shadow-[0_0_20px_rgba(154,110,50,0.2)]' : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/[0.07]'} ${disabled && !selected ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}>
        <span className={`font-black text-[10px] uppercase tracking-widest ${selected ? 'text-richBlack' : 'text-white/40'}`}>{title}</span>
        {selected && <CheckCircle2 size={14} className="text-richBlack" />}
    </div>
);

export default ApplyPage;