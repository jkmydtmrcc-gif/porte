import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Gallery from './components/Gallery'; // Mala galerija za Home
import UslugePage from './components/UslugePage';
import KontaktPage from './components/KontaktPage';
import GalleryPage from './components/GalleryPage'; // TVOJA NOVA VELIKA GALERIJA

// Početna stranica (Home)
const Home = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="bg-black"
  >
    <Hero />
    <Stats />
    <Features />
    <Gallery /> {/* Ovo ostaje kao kratki preview na početnoj */}
    
    {/* Finalni CTA (Call to Action) */}
    <div className="py-40 px-6 text-center relative overflow-hidden bg-[#050505]">
       <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] text-[25vw] font-black pointer-events-none select-none">
          PORTE
       </div>
       <div className="relative z-10">
         <motion.h2 
           whileInView={{ y: [20, 0], opacity: [0, 1] }}
           className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter uppercase italic"
         >
            Vrijeme je za <br/> <span className="text-[#4CAF50]">bolji pogled.</span>
         </motion.h2>
         <Link to="/kontakt" className="inline-block bg-[#4CAF50] text-white px-16 py-6 rounded-full font-black text-xl hover:scale-110 hover:shadow-[0_0_60px_rgba(76,175,80,0.4)] transition-all duration-500 uppercase tracking-widest">
            Pošalji Upit
         </Link>
       </div>
    </div>
  </motion.div>
);

function App() {
  return (
    <Router>
      <div className="bg-[#0a0a0a] min-h-screen flex flex-col font-sans selection:bg-[#4CAF50] selection:text-white text-white">
        {/* Navbar i Footer su izvan Routes jer se vide na SVIM stranicama */}
        <Navbar /> 
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usluge" element={<UslugePage />} />
            <Route path="/galerija" element={<GalleryPage />} /> {/* NOVA RUTA ZA 50 SLIKA */}
            <Route path="/kontakt" element={<KontaktPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;