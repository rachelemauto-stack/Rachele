const steps = [
  { num: '01', title: 'Brief e obiettivi', desc: 'Definiamo insieme il target, il messaggio e gli obiettivi della campagna.' },
  { num: '02', title: 'Ideazione creativa', desc: 'Sviluppo un concept, scrivo lo script e propongo hook accattivanti.' },
  { num: '03', title: 'Produzione contenuti', desc: 'Riprese e montaggio con attenzione ai dettagli visivi e sonori.' },
  { num: '04', title: 'Revisione e consegna', desc: 'Finalizzazione del contenuto e consegna nei formati richiesti.' }
];

export default function Process() {
  return (
    <section className="bg-transparent scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-display font-bold text-antracite mb-4">Il Mio Processo di Lavoro</h2>
      </div>

      <div className="relative">
        {/* Line */}
        <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-cipria -z-10"></div>
        
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-4 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-[90px] h-[90px] bg-bianco rounded-full flex items-center justify-center mb-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border-4 border-cipria group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d99fac] to-[#b87c88]">
                  {step.num}
                </span>
              </div>
              <h3 className="text-xl font-bold text-antracite mb-3">{step.title}</h3>
              <p className="text-sm text-antracite/70 leading-relaxed max-w-[250px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
