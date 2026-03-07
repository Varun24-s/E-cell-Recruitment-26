import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Apply from './pages/Apply';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const location = useLocation();

  return (
    <div className="bg-richBlack min-h-screen text-white selection:bg-gold selection:text-richBlack">
      <Navbar />
      
      {/* Scroll to top on route change */}
      <AnimatePresence mode="wait">
        <ScrollToTop/>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<Apply />} />
        </Routes>
      </AnimatePresence>

      <Footer/>
      
    </div>
  );
}

export default App;