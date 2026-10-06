import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0D2B4E] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="font-label text-sm tracking-[0.25em] uppercase text-[#C89A3A] mb-4">Lake Shadroe</div>
            <p className="text-sm text-white/50 leading-relaxed font-body">
              Resort &amp; Marina<br />
              218 Burnt Store Road South<br />
              Cape Coral, FL 33991
            </p>
          </div>
          <div>
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Navigate</div>
            <div className="space-y-3">
              <Link to="/" className="block text-sm text-white/60 hover:text-[#C89A3A] transition-colors font-body">Residences</Link>
              <Link to="/dalal" className="block text-sm text-white/60 hover:text-[#C89A3A] transition-colors font-body">Dalal Wellness</Link>
              <Link to="/contact" className="block text-sm text-white/60 hover:text-[#C89A3A] transition-colors font-body">Contact</Link>
              <a href="https://vpiflorida.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/60 hover:text-[#C89A3A] transition-colors font-body">vpiflorida.com</a>
            </div>
          </div>
          <div>
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Project Team</div>
            <p className="text-sm text-white/50 leading-relaxed font-body">
              Developed by Vantage Point Investments LLC
            </p>
            <p className="text-sm text-white/50 leading-relaxed font-body mt-1">
              Sales &amp; marketing by Vantage Point Investments LLC
            </p>
            <a href="https://vpiflorida.com" className="inline-block mt-3 text-sm text-[#C89A3A] hover:text-[#E2B95A] transition-colors font-body">
              vpiflorida.com &rarr;
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/30 font-body">&copy; 2026 Vantage Point Investments. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
