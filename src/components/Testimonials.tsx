import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah J.',
    role: 'Marketing Manager @ BeautyBrand',
    content: 'Rachele ha capito perfettamente il nostro Tone of Voice. I video UGC che ha prodotto hanno aumentato il nostro ROAS del 35% nel primo mese. Consigliatissima!',
    rating: 5
  },
  {
    name: 'Letizia B.',
    role: 'Founder @AsdAnthea',
    content: 'Professionale, super veloce nelle consegne e con una grande creatività. I suoi contenuti sembrano nativi e performano benissimo su TikTok.',
    rating: 5
  },
  {
    name: 'Elena F.',
    role: 'Social Media Strategist',
    content: 'Difficile trovare creator così dediti allo studio del brand prima della produzione. Hanno uno storytelling naturale che incolla l\'utente allo schermo.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-transparent scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-display font-bold text-antracite mb-4">Cosa Dicono Di Me</h2>
        <p className="text-antracite/70 text-lg">
          La soddisfazione dei brand con cui collaboro è il mio biglietto da visita migliore.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testi, index) => (
          <div key={index} className="bg-bianco p-8 rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.02)] border border-transparent hover:border-cipria transition-colors flex flex-col justify-between">
            <div>
              <div className="flex gap-1 mb-6">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-antracite/80 text-base leading-relaxed mb-8 italic">
                "{testi.content}"
              </p>
            </div>
            <div>
              <div className="font-bold text-antracite">{testi.name}</div>
              <div className="text-sm text-antracite/60">{testi.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
