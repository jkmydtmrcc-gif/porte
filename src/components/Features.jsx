import { Shield, Home, PenTool, Wind } from 'lucide-react';

const services = [
  { title: 'PVC Stolarija', desc: 'Vrhunski profili za maksimalnu izolaciju.', icon: <Home /> },
  { title: 'Sjenila', desc: 'Roletne, komarnici i venecijaneri po mjeri.', icon: <Wind /> },
  { title: 'Garažna vrata', desc: 'Sigurnost i moderna tehnologija otvaranja.', icon: <Shield /> },
  { title: 'Završni radovi', desc: 'Obrada špaleta, rigips i soboslikarski radovi.', icon: <PenTool /> },
];

const Features = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#4CAF50]/50 transition-all group">
            <div className="text-[#4CAF50] mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-white">{s.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;