import { FaFacebookF, FaInstagram, FaTelegramPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 dark:bg-slate-950 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* 1-qism: Kompaniya haqida */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            AdGen AI
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Sun'iy intellekt yordamida biznesingizni yangi bosqichga ko'taring. 
            Biz professional va samarali reklama yechimlarini taqdim etamiz.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="p-2 bg-white dark:bg-slate-900 rounded-full shadow-sm text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition"><FaFacebookF size={20} /></a>
            <a href="#" className="p-2 bg-white dark:bg-slate-900 rounded-full shadow-sm text-gray-600 dark:text-gray-300 hover:text-pink-600 transition"><FaInstagram size={20} /></a>
            <a href="#" className="p-2 bg-white dark:bg-slate-900 rounded-full shadow-sm text-gray-600 dark:text-gray-300 hover:text-blue-700 transition"><FaLinkedinIn size={20} /></a>
            <a href="#" className="p-2 bg-white dark:bg-slate-900 rounded-full shadow-sm text-gray-600 dark:text-gray-300 hover:text-blue-500 transition"><FaTelegramPlane size={20} /></a>
          </div>
        </div>

        {/* 2-qism: Kontakt va Manzil */}
        <div className="space-y-4">
          <h4 className="font-bold text-lg text-black dark:text-white">Bog'lanish</h4>
          <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            <li className="flex items-center gap-2"><FaMapMarkerAlt size={18} /> Toshkent shahri, Yunusobod tumani</li>
            <li className="flex items-center gap-2"><FaPhoneAlt size={18} /> +998 90 123 45 67</li>
            <li className="flex items-center gap-2"><FaEnvelope size={18} /> support@adgen.ai</li>
          </ul>
        </div>

        {/* 3-qism: Map */}
        <div className="w-full">
          <div className="relative group w-full h-64 rounded-[2rem] overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-500 hover:border-blue-500/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.541434934756!2d69.2828236765534!3d41.34057397130635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b5341753767%3A0x69176313134375b!2sAmir%20Temur%20Avenue%2C%20Tashkent!5e0!3m2!1sen!2s!4v1715443200000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={`grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110`}
            ></iframe>

            <div className="absolute inset-0 bg-blue-600/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
              <a 
                href="https://www.google.com/maps/place/Muhammad+al-Xorazmiy+nomidagi+Toshkent+axborot+texnologiyalari+universiteti/@41.3410061,69.2820606,17z/data=!4m12!1m5!3m4!2zNDHCsDE5JzUyLjQiTiA2OcKwMTYnNTIuNCJF!8m2!3d41.3312222!4d69.2812222!3m5!1s0x38ae8b534175ed31:0x52a8f9d9414a2ad8!8m2!3d41.3409302!4d69.2867291!16s%2Fm%2F02x8vhy?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-black text-[10px] tracking-widest shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-blue-600 hover:text-white"
              >
                { "Xaritada ochish"}
              </a>
            </div>

            <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-gray-900/90 p-2 rounded-lg opacity-100 group-hover:opacity-0 transition-opacity">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>

      </div>

      {/* Pastki qism */}
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-200 dark:border-slate-800 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} AdGen AI. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}