import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

const KontaktPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Lijeva strana - Informacije */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-black text-white mb-6 tracking-tighter uppercase">
            Zatražite <span className="text-[#4CAF50]">Ponudu</span>
          </h1>
          <p className="text-gray-400 mb-12 text-lg">
            Imate pitanje ili želite besplatnu izmjeru? Javite nam se s povjerenjem.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#4CAF50]/20 transition border border-white/10 group-hover:border-[#4CAF50]/50 text-[#4CAF50]">
                <Phone />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Telefon</p>
                <p className="text-white text-xl font-bold">098 95 12 132</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#4CAF50]/20 transition border border-white/10 group-hover:border-[#4CAF50]/50 text-[#4CAF50]">
                <Mail />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email</p>
                <p className="text-white text-xl font-bold">portemontdesign@outlook.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#4CAF50]/20 transition border border-white/10 group-hover:border-[#4CAF50]/50 text-[#4CAF50]">
                <MapPin />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Lokacija</p>
                <p className="text-white text-xl font-bold text-[#4CAF50]">Ružina 109a, Osijek</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Desna strana - Forma */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-500 ml-2">Ime i prezime</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 focus:border-[#4CAF50] outline-none transition text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-500 ml-2">Broj telefona</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 focus:border-[#4CAF50] outline-none transition text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-gray-500 ml-2">Usluga koja vas zanima</label>
              <select className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 focus:border-[#4CAF50] outline-none transition text-white appearance-none">
                <option>PVC Stolarija</option>
                <option>ALU Stolarija</option>
                <option>Sjenila / Komarnici</option>
                <option>Garažna vrata</option>
                <option>Završni radovi</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-gray-500 ml-2">Vaša poruka</label>
              <textarea rows="4" className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 focus:border-[#4CAF50] outline-none transition text-white"></textarea>
            </div>
            <button className="w-full bg-[#4CAF50] hover:bg-[#45a049] text-white py-5 rounded-2xl font-black text-lg transition duration-300 shadow-lg shadow-green-500/10">
              POŠALJI UPIT
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default KontaktPage;