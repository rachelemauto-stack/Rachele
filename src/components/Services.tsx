import { Video, Camera, PackageOpen, MessageSquareHeart, Mic, LayoutGrid, Megaphone, MonitorPlay } from 'lucide-react';

const services = [
  { icon: Video, title: 'Video UGC', desc: 'Contenuti video autentici per TikTok e Reels, ideali per aumentare l\'engagement.' },
  { icon: MessageSquareHeart, title: 'Testimonial Video', desc: 'Recensioni sincere e dirette che creano fiducia immediata nel prodotto.' },
  { icon: MonitorPlay, title: 'Product Demo', desc: 'Dimostrazioni pratiche e tutorial su come utilizzare i tuoi prodotti.' },
  { icon: PackageOpen, title: 'Unboxing', desc: 'L\'esperienza di apertura del prodotto, per creare hype e desiderio.' },
  { icon: Mic, title: 'Voice Over', desc: 'Narrazione coinvolgente e professionale da applicare ai tuoi visual.' },
  { icon: Camera, title: 'Foto Lifestyle', desc: 'Scatti autentici del prodotto inserito in contesti di vita reale.' },
  { icon: Megaphone, title: 'Social Ads Creatives', desc: 'Contenuti con hook forti progettati specificamente per convertire.' },
  { icon: LayoutGrid, title: 'Content Creation', desc: 'Pacchetti completi di contenuti per le tue campagne marketing.' }
];

export default function Services() {
  return (
    <section id="services" className="bg-bianco rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-display font-bold text-antracite mb-4">I Miei Servizi</h2>
        <p className="text-antracite/70 text-lg">
          Soluzioni personalizzate per aiutare il tuo brand a emergere e convertire sui social media.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div key={index} className="bg-grigio border border-transparent rounded-[24px] p-6 transition-all duration-300 hover:bg-pastello hover:border-cipria hover:-translate-y-1 cursor-pointer group flex flex-col items-start text-left h-full">
              <span className="text-antracite bg-white rounded-full p-4 shadow-sm mb-4 inline-flex group-hover:scale-110 transition-transform">
                 <Icon className="w-6 h-6" />
              </span>
              <h3 className="text-lg font-bold text-antracite mb-2">{service.title}</h3>
              <p className="text-sm text-antracite/70 leading-relaxed m-0">{service.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
