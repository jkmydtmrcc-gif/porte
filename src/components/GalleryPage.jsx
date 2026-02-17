import { motion } from 'framer-motion';

const GalleryPage = () => {
  // Automatsko generiranje niza od 50 slika (od slika5 do slika55)
  const images = Array.from({ length: 31 }, (_, i) => ({
    id: i + 5,
    src: `/slika${i + 5}.jpeg`,
    // Nasumično dodjeljivanje visine za dinamičan Masonry izgled
    height: i % 3 === 0 ? 'h-[400px]' : i % 2 === 0 ? 'h-[300px]' : 'h-[500px]'
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05 // Svaka slika kasni 0.05s za prethodnom
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen pt-40 pb-20 px-4 md:px-10 text-white">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header s efektom */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-center relative"
        >
          <span className="absolute -top-20 left-1/2 -translate-x-1/2 text-[18vw] font-black text-white/[0.02] uppercase select-none pointer-events-none tracking-tighter">
            WORK
          </span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic relative z-10 leading-none">
            NAŠI <span className="text-[#4CAF50]">RADOVI</span>
          </h1>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-20 bg-[#4CAF50]"></div>
            <p className="text-gray-500 uppercase tracking-[0.5em] text-xs font-bold">Inspiracija u svakom kvadratu</p>
            <div className="h-[1px] w-20 bg-[#4CAF50]"></div>
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          {images.map((img) => (
            <motion.div 
              key={img.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="relative group overflow-hidden rounded-[1.5rem] bg-white/5 border border-white/5 break-inside-avoid shadow-2xl"
            >
              {/* Overlay u boji na hover */}
              <div className="absolute inset-0 bg-[#4CAF50]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
              
              <img 
                src={img.src} 
                alt={`Porte Mont Design rad ${img.id}`} 
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
                onError={(e) => { 
                  e.target.src = `https://via.placeholder.com/500x700/1a1a1a/4CAF50?text=Slika+${img.id}`;
                  e.target.onerror = null; 
                }}
              />

              {/* Diskretni broj slike ili logo u kutu na hover */}
              <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white/20 font-black text-4xl italic">#{img.id}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 text-center"
        >
          <p className="text-gray-500 mb-6 uppercase tracking-widest text-sm font-bold">Sviđa vam se što vidite?</p>
          <a href="/kontakt" className="inline-block bg-white text-black px-12 py-5 rounded-full font-black hover:bg-[#4CAF50] hover:text-white transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[#4CAF50]/40">
            ZAPOČNITE SVOJ PROJEKT
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default GalleryPage;