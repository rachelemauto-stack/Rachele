import { Camera } from 'lucide-react';

export default function Curiosity() {
  return (
    <section className="relative overflow-hidden group mt-12 mb-12">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cipria/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:scale-110 transition-transform duration-700"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/60 rounded-full blur-2xl translate-y-1/3 -translate-x-1/3 group-hover:scale-110 transition-transform duration-700 delay-100"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center">
        <div className="bg-gradient-to-br from-cipria to-pastello border border-white/50 rounded-[36px] p-3 sm:p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] w-full">
          <img
            src="/Amo viaggiare, conoscere persone e scoprire posti nuovi. Amo il gelato, forse perché, come nei contenuti, credo che le cose più semplici siano spesso le migliori..png"
            alt="Oltre la videocamera"
            referrerPolicy="no-referrer"
            className="w-full rounded-[24px] sm:rounded-[28px] object-cover hover:scale-[1.01] transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}
