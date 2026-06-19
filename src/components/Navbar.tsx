import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Chi Sono', href: '#about' },
    { name: 'Servizi', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonianze', href: '#testimonials' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-grigio/80 backdrop-blur-md border-b border-cipria/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="font-display font-bold text-2xl tracking-tighter text-antracite">
            RACHELE<span className="text-cipria">UGC</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-antracite/70 hover:text-cipria transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-antracite text-bianco px-6 py-2.5 rounded-full text-sm font-medium hover:bg-cipria hover:text-antracite transition-all shadow-sm transform hover:scale-[1.02]"
            >
              Collaboriamo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-antracite p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-bianco border-b border-cipria/30 shadow-lg px-6 py-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-antracite/70 hover:text-cipria transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="bg-antracite text-bianco px-6 py-3 rounded-full text-center text-sm font-medium hover:bg-cipria hover:text-antracite transition-all shadow-sm mt-2"
          >
            Collaboriamo
          </a>
        </div>
      )}
    </nav>
  );
}
