import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
        <div>
          <h3 className="text-white font-black text-2xl mb-6 tracking-tighter">PORTE <span className="text-[#4CAF50]">mont</span></h3>
          <p className="leading-relaxed text-sm">
            Vaš stručnjak za PVC i ALU stolariju u Osijeku. 
            Kvaliteta koja traje generacijama.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Lokacija & Kontakt</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-4 hover:text-white transition cursor-pointer">
              <MapPin size={18} className="text-[#4CAF50]" /> Ružina 109a, 31000 Osijek
            </li>
            <li className="flex items-center gap-4 hover:text-white transition cursor-pointer">
              <Phone size={18} className="text-[#4CAF50]" /> 098 95 12 132
            </li>
            <li className="flex items-center gap-4 hover:text-white transition cursor-pointer">
              <Mail size={18} className="text-[#4CAF50]" /> portemontdesign@outlook.com
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Radno Vrijeme</h4>
          <p className="text-sm border-l-2 border-[#4CAF50] pl-4">
            Pon - Pet: 08:00 - 16:00<br />
            Subota: Po dogovoru
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
        <p className="text-[10px] uppercase tracking-widest">© 2026 Porte Mont Design j.d.o.o.</p>
        
        {/* TVOJ BRANDING */}
        <div className="mt-6 md:mt-0 flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/10 group hover:border-[#4CAF50]/50 transition duration-500">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Powered by</span>
          <a href="https://devcloud.host" target="_blank" rel="noreferrer" className="text-white font-black flex items-center gap-2 group-hover:text-[#4CAF50] transition">
            <Globe size={14} /> devcloud.host
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;