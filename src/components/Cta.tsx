import { Mail } from 'lucide-react';

export default function Cta() {
  return (
    <section className="bg-antracite rounded-[32px] p-8 sm:p-16 text-center shadow-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-cipria/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/2 w-80 h-80 bg-pastello/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-bianco mb-6">
          Pront* a dare voce al tuo brand?
        </h2>
        <p className="text-bianco/80 text-lg mb-10 leading-relaxed">
          Se stai cercando contenuti autentici e professionali per valorizzare il tuo brand sui social media, sarò felice di collaborare con te.
        </p>
        
        <a 
          href="mailto:rachelem.collab@virgilio.it" 
          className="inline-flex items-center gap-3 bg-bianco text-antracite px-10 py-5 rounded-full font-bold text-base transition-all hover:scale-105 hover:bg-cipria shadow-lg"
        >
          <Mail className="w-5 h-5" />
          Contattami
        </a>
      </div>
    </section>
  );
}
