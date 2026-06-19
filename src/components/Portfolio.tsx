import { Play, Heart } from 'lucide-react';

const portfolioItems = [
  { type: 'PALESTRA ASD ANTHEA', views: '200K', likes: '15K', bg: '#000', video: '/WhatsApp Video 2026-06-17 at 18.27.47.mp4' },
  { type: 'GRANI IN PASTA', views: '200K', likes: '15K', bg: '#000', video: '/copy-6671d312-7c03-4979-abc8-37ba179f732f_05gdSBmI.mp4' },
  { type: 'Sponsor Serata', views: '200K', likes: '15K', bg: '#000', video: '/copy-7184f236-34a5-45da-bc20-238872603ab3_5VNDOSeE.mp4' },
  { type: 'Polisportiva Borghesiana', views: '89K', likes: '8.4K', bg: '#000', video: '/WhatsApp Video 2026-06-17 at 19.13.26.mp4' },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-bianco rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] scroll-mt-24">
      <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-antracite mb-4">Portfolio Lavori</h2>
          <p className="text-antracite/70 text-lg">
            Guarda alcuni dei miei ultimi progetti UGC. Dai formati organici a quelli per l'advertising, ogni contenuto è studiato per convertire.
          </p>
        </div>
        <a href="#contact" className="hidden sm:inline-block border-b-2 border-cipria pb-1 font-bold text-antracite hover:text-[#b87c88] hover:border-[#b87c88] transition-colors whitespace-nowrap">
          Richiedi Portfolio Completo
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioItems.map((item, index) => (
          <div 
            key={index} 
            className="aspect-[3/4] sm:aspect-[4/5] rounded-[24px] relative overflow-hidden bg-cover bg-center group shadow-md border border-transparent hover:border-cipria transition-all cursor-pointer"
            style={{ backgroundColor: item.bg, backgroundImage: item.image ? `url(${item.image})` : 'none' }}
          >
             {item.video && (
               <video 
                 src={item.video} 
                 className="absolute inset-0 w-full h-full object-cover"
                 autoPlay 
                 muted 
                 loop 
                 playsInline 
               />
             )}
             
             {/* Gradient overlay similar to TikTok/Reels */}
             <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80 opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
             
             {/* Play Icon - center */}
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 duration-300">
               <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
                 <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
               </div>
             </div>

             {/* Info overlay */}
             <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                <span className="inline-block self-start text-[10px] uppercase tracking-wider bg-white/95 px-3 py-1.5 rounded-full font-bold shadow-sm group-hover:-translate-y-1 transition-transform text-antracite duration-300">
                   {item.type}
                </span>
                <div className="flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium">Guarda video</span>
                </div>
             </div>
          </div>
        ))}
      </div>
      
      <a href="#contact" className="sm:hidden mt-8 block w-fit mx-auto border-b-2 border-cipria pb-1 font-bold text-antracite hover:text-[#b87c88] hover:border-[#b87c88] transition-colors">
        Richiedi Portfolio Completo
      </a>
    </section>
  );
}
