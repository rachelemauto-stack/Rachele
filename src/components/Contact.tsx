import { Instagram, Mail, Navigation, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-bianco rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] scroll-mt-24">
      <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
        <div className="lg:w-1/2">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-antracite mb-4">Contattami</h2>
          <p className="text-antracite/70 text-lg mb-4 max-w-md">
            Scrivimi per richiedere il mio media kit, scoprire i miei pacchetti o per discutere di una collaborazione personalizzata per il tuo brand.
          </p>
          <p className="text-[#b87c88] font-bold text-xl mb-8 max-w-md">
            Non aspettare il momento perfetto, creiamolo insieme: diamo vita al tuo prossimo progetto di successo!
          </p>

          <a 
            href="mailto:rachelem.collab@virgilio.it" 
            className="inline-flex items-center gap-3 bg-antracite text-bianco px-8 py-4 rounded-full font-bold text-sm transition-all hover:scale-[1.02] hover:bg-[#b87c88] shadow-sm mb-10 lg:mb-0"
          >
            <Navigation className="w-4 h-4" />
            Inviami una mail
          </a>
        </div>

        <div className="lg:w-1/2 w-full max-w-sm">
          <div className="bg-grigio rounded-[24px] p-8">
             <div className="flex flex-col gap-6">
                <a href="tel:+393317310218" className="flex items-center gap-4 text-antracite hover:text-[#b87c88] transition-colors group">
                  <div className="w-12 h-12 bg-bianco rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-antracite/60 font-bold uppercase tracking-wider mb-0.5">Telefono</div>
                    <span className="font-medium">+39 331 731 0218</span>
                  </div>
                </a>

                <a href="mailto:rachelem.collab@virgilio.it" className="flex items-center gap-4 text-antracite hover:text-[#b87c88] transition-colors group">
                  <div className="w-12 h-12 bg-bianco rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-antracite/60 font-bold uppercase tracking-wider mb-0.5">Email</div>
                    <span className="font-medium">rachelem.collab@virgilio.it</span>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 text-antracite group">
                  <div className="w-12 h-12 bg-bianco rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-antracite/60 font-bold uppercase tracking-wider mb-0.5">Posizione</div>
                    <span className="font-medium">ROMA</span>
                  </div>
                </div>
                
                <a href="#" className="flex items-center gap-4 text-antracite hover:text-[#b87c88] transition-colors group">
                  <div className="w-12 h-12 bg-bianco rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-antracite/60 font-bold uppercase tracking-wider mb-0.5">Instagram</div>
                    <span className="font-medium">@racheleugc</span>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-antracite hover:text-[#b87c88] transition-colors group">
                  <div className="w-12 h-12 bg-bianco rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                  </div>
                  <div>
                    <div className="text-xs text-antracite/60 font-bold uppercase tracking-wider mb-0.5">TikTok</div>
                    <span className="font-medium">@racheleugc</span>
                  </div>
                </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
