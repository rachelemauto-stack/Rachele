import { Play, Heart, MessageCircle, Share2, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-cipria to-pastello border border-white/50 rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col lg:flex-row items-center justify-between gap-12 mt-6">
      
      <div className="flex-1 max-w-2xl">
        <div className="flex items-center gap-3 flex-wrap mb-6">
          <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold text-antracite">UGC Creator</span>
          <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold text-antracite">Laureata in Scienze della Comunicazione</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] text-antracite">
          Contenuti che aiutano i brand a creare <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d99fac] to-[#b87c88]">fiducia</span> e generare risultati.
        </h1>
        
        <p className="text-lg sm:text-xl opacity-80 leading-relaxed mb-10 max-w-xl text-antracite">
          Realizzo contenuti UGC professionali pensati per comunicare in modo naturale, coinvolgente e credibile sui social media.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="bg-antracite text-bianco px-8 py-4 rounded-full font-semibold text-sm transition-all text-center hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" />
            Richiedi una collaborazione
          </a>
          <a href="#portfolio" className="bg-transparent border border-antracite text-antracite px-8 py-4 rounded-full font-semibold text-sm transition-all text-center hover:bg-antracite/5 flex items-center justify-center gap-2">
            <Play className="w-4 h-4" />
            Scopri il portfolio
          </a>
        </div>
      </div>

      <div className="lg:w-[400px] flex justify-center shrink-0">
        <div className="bg-white/30 rounded-[30px] w-full max-w-[280px] h-[540px] flex items-end justify-center overflow-hidden relative shadow-2xl border border-white/40">
           {/* Floating Social Icons */}
           <div className="absolute top-12 -left-6 bg-white p-3 rounded-full shadow-lg text-[#FF2D55] animate-[bounce_3s_infinite_ease-in-out]">
             <Heart className="w-6 h-6 fill-current" />
           </div>
           <div className="absolute top-32 -right-6 bg-white p-3 rounded-full shadow-lg text-[#00f2fe] animate-[bounce_4s_infinite_ease-in-out_1s]">
             <Share2 className="w-5 h-5" />
           </div>
           <div className="absolute bottom-24 -left-4 bg-white p-2.5 rounded-full shadow-lg text-antracite animate-[bounce_3.5s_infinite_ease-in-out_0.5s]">
             <MessageCircle className="w-5 h-5" />
           </div>

           {/* Phone Mockup */}
           <div className="w-[240px] h-[500px] mt-6 bg-[#111] rounded-t-[36px] p-2 box-border border-2 border-white/40 relative shadow-inner z-10 flex flex-col">
               {/* Screen */}
               <div className="w-full h-full bg-[#1a1a1a] rounded-t-[28px] overflow-hidden relative">
                   <img 
                     src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=1200" 
                     alt="UGC Video Preview" 
                     className="absolute inset-0 w-full h-full object-cover opacity-80"
                   />
                   <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>
                   
                   {/* Top Status Bar */}
                   <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-20"></div>

                   {/* Social Engagement Overlay */}
                   <div className="absolute bottom-6 right-2.5 flex flex-col gap-4 z-20">
                      <div className="flex flex-col items-center gap-1">
                         <div className="bg-white/20 p-2.5 rounded-full backdrop-blur-md relative">
                            <Heart className="w-5 h-5 text-white fill-current" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black"></div>
                         </div>
                         <span className="text-[10px] text-white font-medium">12k</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                         <div className="bg-white/20 p-2.5 rounded-full backdrop-blur-md">
                            <MessageCircle className="w-5 h-5 text-white" />
                         </div>
                         <span className="text-[10px] text-white font-medium">148</span>
                      </div>
                   </div>

                   {/* User Info Overlay */}
                   <div className="absolute bottom-6 left-4 right-16 z-20 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white p-[2px]">
                           <img src="/Foto_Profilo_Rachele_Mauto-removebg-preview.png" className="w-full h-full object-cover rounded-full bg-cipria" alt="Avatar" />
                        </div>
                        <div className="text-xs text-white font-bold drop-shadow-md">@racheleugc</div>
                      </div>
                      <p className="text-[10px] text-white/90 font-medium leading-tight line-clamp-2">Creative & authentic content for your brand. Let's create magic!</p>
                   </div>
               </div>
           </div>
        </div>
      </div>
    </section>
  );
}
