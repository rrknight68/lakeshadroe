import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Residences', href: '/#residences' },
    { label: 'Dalal Wellness', href: '/dalal' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0D2B4E]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="/images/logo-gold-navy.png" alt="Lake Shadroe" className="h-10 w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
        </Link>
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(l => (
            <a
              key={l.label}
              href={l.href}
              className={`font-label text-[10px] tracking-[0.2em] uppercase transition-colors ${
                pathname === l.href ? 'text-[#C89A3A]' : 'text-white/70 hover:text-[#C89A3A]'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://lake-shadroe-owners.vercel.app"
            className="font-label text-[10px] tracking-[0.15em] uppercase px-5 py-2.5 border border-[#C89A3A] text-[#C89A3A] hover:bg-[#C89A3A] hover:text-[#0D2B4E] transition-all"
          >
            Owner Access
          </a>
        </div>
      </div>
    </nav>
  );
}
