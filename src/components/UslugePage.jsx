import { motion } from 'framer-motion';
import { Home, Layout, Wind, Shield, PenTool, CheckCircle } from 'lucide-react';

const serviceDetails = [
  {
    title: "PVC Stolarija",
    subtitle: "Energetska Učinkovitost i Dizajn",
    icon: <Home size={40} />,
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
    desc: "Naša PVC stolarija postavlja nove standarde u toplinskoj i zvučnoj izolaciji. Koristimo najnaprednije višekomorne profile koji drastično smanjuju troškove grijanja i hlađenja. Svaki prozor je projektiran da izdrži najteže vremenske uvjete uz minimalno održavanje.",
    features: ["Izvrsna toplinska izolacija", "Visoka razina protuprovalne zaštite", "Široka paleta boja", "Dugovječnost preko 40 godina"]
  },
  {
    title: "ALU Sistemi",
    subtitle: "Čvrstoća za Modernu Arhitekturu",
    icon: <Layout size={40} />,
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200",
    desc: "Aluminijska stolarija je idealan izbor za moderne objekte s velikim staklenim površinama. Zahvaljujući iznimnoj čvrstoći materijala, omogućujemo tanke profile i maksimalan prodor svjetlosti.",
    features: ["Idealno za velike staklene stijene", "Otpornost na koroziju", "Minimalistički izgled", "Maksimalna stabilnost"]
  },
  {
    title: "Sjenila i Zaštita",
    subtitle: "Kontrola Svjetlosti i Privatnosti",
    icon: <Wind size={40} />,
    img: "https://images.unsplash.com/photo-1623659212305-8ee65264856e?q=80&w=1200",
    desc: "Pružamo kompletna rješenja za zaštitu od sunca i insekata. Naše aluminijske rolete nude dodatnu izolaciju, dok moderni vanjski venecijaneri omogućuju precizno doziranje svjetlosti.",
    features: ["Automatizacija roleta", "Plise komarnici", "Venecijaneri", "Zaštita od pregrijavanja"]
  },
  {
    title: "Završni Radovi",
    subtitle: "Ključ u Ruke - Perfekcija",
    icon: <PenTool size={40} />,
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200",
    desc: "Usluga kod nas ne završava ugradnjom. Naš tim stručnjaka obavlja preciznu obradu špaleta, Rigips radove te kompletno krečenje i gletanje prostora nakon montaže.",
    features: ["Obrada špaleta", "Rigips radovi", "Soboslikarske usluge", "Brza i čista realizacija"]
  }
];

const UslugePage = () => {
  return (
    <div className="bg-[#050505] min-h-screen pt-40 pb-20 overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Popravljen Naslov - Više ne piše Services */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-40 relative"
        >
          <span className="absolute -top-16 left-1/2 -translate-x-1/2 text-[15vw] font-black text-white/5 uppercase select-none pointer-events-none">
            USLUGE
          </span>
          <h1 className="text-6xl md:text-9xl font-black mb-6 uppercase tracking-tighter italic relative z-10">
            Što <span className="text-[#4CAF50]">Radimo</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Od precizne izmjere do finalnog krečenja špaleta. Pružamo cjelovitu uslugu 
            koja vaš dom čini sigurnijim, toplijim i ljepšim.
          </p>
        </motion.div>

        <div className="space-y-40">
          {serviceDetails.map((s, i) => (
            <motion.section 
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Tekst */}
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-white/5 rounded-3xl border border-white/10 text-[#4CAF50]">
                    {s.icon}
                  </div>
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tight italic">{s.title}</h2>
                    <p className="text-[#4CAF50] font-bold text-sm tracking-[0.2em] uppercase">{s.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed">{s.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {s.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-medium text-white/70">
                      <CheckCircle size={18} className="text-[#4CAF50]" /> {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Slike s efektima */}
              <div className="flex-1 w-full relative group">
                <div className="absolute -inset-4 bg-[#4CAF50]/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative h-[450px] rounded-[3rem] overflow-hidden border border-white/10">
                  <img 
                    src={s.img} 
                    alt={s.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UslugePage;