import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Detekcija scrolla za glassmorphism efekt
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    closed: { x: "100%", transition: { type: "spring", stiffness: 300, damping: 30 } },
    opened: { x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  // Centralizirana lista linkova
  const navLinks = [
    { name: 'Početna', path: '/' },
    { name: 'Usluge', path: '/usluge' },
    { name: 'Galerija', path: '/galerija' },
    { name: 'Kontakt', path: '/kontakt' }
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${
      isScrolled ? 'bg-black/40 backdrop-blur-xl py-3 border-b border-white/10' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="z-[110]" onClick={() => setIsOpen(false)}>
          <span className="text-white font-black text-2xl tracking-tighter uppercase">PORTE</span>
          <span className="text-[#4CAF50] text-[10px] font-bold tracking-[0.3em] block -mt-1 uppercase">mont design</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#4CAF50] transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden z-[110] text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              variants={menuVariants}
              initial="closed"
              animate="opened"
              exit="closed"
              className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[105] flex flex-col justify-center items-center gap-8 md:hidden"
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-black text-white hover:text-[#4CAF50] transition-colors uppercase tracking-tighter"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-10 text-[#4CAF50] font-bold text-sm tracking-widest uppercase">
                Osijek • 098 95 12 132
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;