import { Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-bianco rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] scroll-mt-24">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        
        <div className="lg:w-1/3 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-cipria rounded-full blur-2xl opacity-60"></div>
            <div className="w-48 h-48 sm:w-64 sm:h-64 bg-pastello rounded-full border-4 border-white shadow-xl overflow-hidden relative z-10 relative group">
               <img 
                  src="/Foto_Profilo_Rachele_Mauto-removebg-preview.png" 
                  alt="Rachele" 
                  className="w-full h-full object-cover bg-cipria/30 group-hover:scale-105 transition-transform duration-500"
               />
               <div className="absolute inset-0 rounded-full shadow-inner pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-full shadow-lg z-20 animate-bounce">
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="lg:w-2/3 flex flex-col items-center lg:items-start">
          <h2 className="text-3xl sm:text-4xl font-display font-bold leading-tight mb-6 text-antracite text-center lg:text-left">
            Ciao, sono Rachele Mauto
          </h2>
          
          <div className="space-y-4 text-antracite/80 text-base sm:text-lg leading-relaxed max-w-2xl text-justify">
            <p>
              Mi chiamo Rachele Mauto, ho 23 anni e sono laureata in Scienze della Comunicazione.
            </p>
            <p>
              La mia passione per i social media e per la comunicazione autentica mi ha portata a specializzarmi nella creazione di contenuti UGC.
            </p>
            <p>
              Aiuto aziende e brand a raccontare i propri prodotti e servizi attraverso contenuti realistici, coinvolgenti e capaci di creare una connessione autentica con il pubblico.
            </p>
            <p>
              Ogni progetto viene sviluppato con attenzione al Tone of Voice del brand, agli obiettivi di marketing e alle esigenze del target.
            </p>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
             <span className="bg-grigio px-4 py-2 rounded-lg text-sm font-medium text-antracite/70">Digital Strategist</span>
             <span className="bg-grigio px-4 py-2 rounded-lg text-sm font-medium text-antracite/70">UGC Creator</span>
             <span className="bg-grigio px-4 py-2 rounded-lg text-sm font-medium text-antracite/70">Content Creator</span>
          </div>
        </div>
        
      </div>
    </section>
  );
}
