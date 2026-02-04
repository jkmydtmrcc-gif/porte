import { motion } from 'framer-motion';

const images = [
  { url: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?q=80&w=800", title: "PVC Prozori" },
  { url: "https://images.unsplash.com/photo-1623659212305-8ee65264856e?q=80&w=800", title: "ALU Stolarija" },
  { url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800", title: "Interijer" },
  { url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800", title: "Garažna Vrata" }
];

const Gallery = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">IZDVOJENI <span className="text-[#4CAF50]">RADOVI</span></h2>
          <div className="h-1 w-20 bg-[#4CAF50]"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="relative group overflow-hidden rounded-3xl h-[400px] bg-white/5 shadow-2xl"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-bold text-xl tracking-tight">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;