export default function Footer() {
  return (
    <footer className="footer bg-bianco py-12 border-t border-cipria/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <div className="font-display font-bold text-2xl tracking-tighter text-antracite mb-4">
          RACHELE<span className="text-cipria">UGC</span>
        </div>
        
        <p className="font-medium text-antracite/80 text-sm mb-2">
          UGC Creator | Content Creation | Brand Collaborations
        </p>
        
        <a href="mailto:rachelem.collab@virgilio.it" className="text-antracite hover:text-[#b87c88] transition-colors mb-8 font-medium">
          rachelem.collab@virgilio.it
        </a>

        <div className="text-sm font-medium text-antracite/40 w-full border-t border-cipria/30 pt-8">
          &copy; 2026 RACHELEUGC. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
}
