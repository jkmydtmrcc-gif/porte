import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const StatItem = ({ number, label, sub, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Izvlačimo samo broj iz stringa (npr. "1500+" -> 1500)
      const numericValue = parseInt(number.replace(/\D/g, ''));
      
      const controls = animate(0, numericValue, {
        duration: 2.5, // Trajanje animacije u sekundama (promijeni na više ako želiš sporije)
        ease: "easeOut",
        onUpdate: (value) => setDisplayValue(Math.floor(value)),
      });
      return () => controls.stop();
    }
  }, [isInView, number]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group text-center lg:text-left"
    >
      <div className="inline-block relative">
        <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter italic mb-2 group-hover:text-[#4CAF50] transition-colors duration-500">
          {/* Ako broj ima "+" ili "%", dodajemo ga natrag nakon brojke */}
          {displayValue}{number.includes('+') ? '+' : number.includes('%') ? '%' : ''}
        </h2>
        <div className="h-1 w-0 bg-[#4CAF50] absolute bottom-2 left-0 group-hover:w-full transition-all duration-700"></div>
      </div>
      
      <div className="mt-4">
        <p className="text-[#4CAF50] text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-2">
          {label}
        </p>
        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest leading-tight">
          {sub}
        </p>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  const stats = [
    { number: "10+", label: "Godina Iskustva", sub: "Kvaliteta testirana vremenom" },
    { number: "1500+", label: "Montiranih Jedinica", sub: "Prozori, vrata i sjenila" },
    { number: "100%", label: "Zadovoljnih Klijenata", sub: "Preporuke su naš motor" },
    { number: "25+", label: "Osječkih naselja", sub: "Lokalna podrška i servis" },
  ];

  return (
    <section className="py-32 bg-black overflow-hidden relative border-y border-white/5">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4CAF50]/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;