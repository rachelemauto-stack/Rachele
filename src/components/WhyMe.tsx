import { CheckCircle2 } from 'lucide-react';

const reasons = [
  { title: 'Comunicazione autentica' },
  { title: 'Storytelling orientato alla conversione' },
  { title: 'Adattabilità a diversi settori' },
  { title: 'Approccio professionale' },
  { title: 'Conoscenze di marketing e comunicazione' },
  { title: 'Contenuti pensati per i social media moderni' }
];

export default function WhyMe() {
  return (
    <section className="bg-bianco rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] scroll-mt-24">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/3">
          <h2 className="text-3xl font-display font-bold text-antracite mb-4">Perché collaborare con me</h2>
          <p className="text-antracite/70 text-lg mb-6">
            Non solo bei contenuti, ma strategie pensate per generare risultati concreti e costruire relazioni durature con il tuo pubblico.
          </p>
        </div>
        
        <div className="lg:w-2/3 w-full">
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <div key={index} className="flex items-center gap-4 bg-grigio p-4 rounded-2xl hover:bg-pastello transition-colors group">
                <CheckCircle2 className="w-6 h-6 text-[#b87c88] shrink-0" />
                <span className="font-medium text-antracite/90 group-hover:text-antracite transition-colors">{reason.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
