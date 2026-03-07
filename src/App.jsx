import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Apply from './pages/Apply';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader'; // Ensure this path is correct

function App() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  // Handle Initial Site Loading
  useEffect(() => {
    // Standard duration for a premium brand reveal
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-richBlack min-h-screen text-white selection:bg-gold selection:text-richBlack overflow-x-hidden">
      
      {/* 1. INITIAL SYSTEM LOADER */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="initial-loader" />}
      </AnimatePresence>

      {/* 2. MAIN CONTENT REVEAL */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <ScrollToTop />
          <Navbar />
          
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/apply" element={<Apply />} />
            </Routes>
          </AnimatePresence>

          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;