const S = ({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`section ${className}`}><div className="max-w-6xl mx-auto">{children}</div></section>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="font-label text-[10px] tracking-[0.25em] uppercase text-[#C89A3A] mb-4">{children}</div>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="font-mono text-2xl md:text-3xl font-medium text-[#C89A3A]">{value}</div>
    <div className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] mt-2">{label}</div>
  </div>
);

const Card = ({ title, body }: { title: string; body: string }) => (
  <div className="bg-white border border-[#E8E4DE] p-8 transition-shadow hover:shadow-lg">
    <h3 className="text-lg font-heading mb-3">{title}</h3>
    <p className="text-sm text-[#5A6478] leading-relaxed font-body">{body}</p>
  </div>
);

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src="/images/hero-pool-dusk.jpg" alt="Lake Shadroe Resort & Marina" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D2B4E]/70 via-[#0D2B4E]/50 to-[#0D2B4E]/80" />
        <svg className="absolute bottom-0 left-0 right-0 z-10" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" style={{ height: '120px', width: '100%' }}>
          <path d="M0 120L48 108C96 96 192 72 288 66C384 60 480 72 576 78C672 84 768 84 864 78C960 72 1056 60 1152 60C1248 60 1344 72 1392 78L1440 84V120H0Z" fill="#F9F7F3" />
        </svg>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="font-label text-[10px] tracking-[0.3em] uppercase text-[#C89A3A] mb-8">Cape Coral, Florida</div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-6">
            Cape Coral's First<br />Waterfront Resort
          </h1>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-10 font-body">
            48 boutique residences. 7 stories. Panoramic water views.<br className="hidden md:block" />
            Marina. Infinity pool. World-class wellness.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#residences" className="font-label text-[10px] tracking-[0.15em] uppercase px-8 py-4 bg-[#C89A3A] text-[#0D2B4E] hover:bg-[#E2B95A] transition-colors">
              Explore Residences
            </a>
            <a href="#ownership" className="font-label text-[10px] tracking-[0.15em] uppercase px-8 py-4 border border-white/30 text-white hover:border-[#C89A3A] hover:text-[#C89A3A] transition-colors">
              Ownership From $299K
            </a>
          </div>
        </div>
      </section>

      {/* VISION */}
      <S>
        <div className="max-w-3xl mx-auto text-center">
          <Label>The Vision</Label>
          <h2 className="text-3xl md:text-4xl mb-8 leading-snug">A resort purpose-built for income and lifestyle</h2>
          <p className="text-[#5A6478] leading-relaxed text-base mb-4 font-body">
            Lake Shadroe Resort &amp; Marina is a 48-unit, 7-story luxury condo-hotel on the waterfront in Cape Coral, Florida. Purpose-built for short-term rental income and personal use, every residence offers unobstructed water views, resort-class amenities, and professional management by one of Southwest Florida's most respected vacation rental operators.
          </p>
          <p className="text-sm text-[#8A8A94] font-body">218 Burnt Store Road South, Cape Coral, FL 33991</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-16">
          <Stat value="48" label="Residences" />
          <Stat value="7" label="Stories" />
          <Stat value="60,075" label="Total SF" />
          <Stat value="2" label="Unit Types" />
          <Stat value="Full" label="Marina" />
          <Stat value="$81.68M" label="Appraised" />
        </div>
      </S>

      {/* WHY LAKE SHADROE */}
      <S className="bg-[#F2EDE3]">
        <div className="text-center mb-16">
          <Label>Why Lake Shadroe</Label>
          <h2 className="text-3xl md:text-4xl">Structural advantages you can't replicate</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <Card title="38% Below Appraised Value" body="BBG valued completed units at $1,565-$1,770/SF. Launch pricing starts at $950/SF. Built-in equity from day one." />
          <Card title="Rental Income Permanently Protected" body="Commercially zoned condo-hotel. No HOA vote, no city ordinance, no future board can restrict nightly rentals. Protected by law, not covenant." />
          <Card title="Engineered Out of the Flood Zone" body="FEMA CLOMR/LOMR permanent reclassification. Insurance costs structurally lower for the life of the building." />
          <Card title="$2.5 Billion Development Corridor" body="Seven Islands — $1B resort with 240-room Marriott — approved on Old Burnt Store Road. Lake Shadroe is in the path of Cape Coral's largest infrastructure investment." />
        </div>
      </S>

      {/* THE OPERATOR */}
      <S>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Label>The Operator</Label>
            <h2 className="text-3xl md:text-4xl mb-6">Managed by Roelens Vacations</h2>
            <p className="text-[#5A6478] leading-relaxed mb-6 font-body">
              Koen Roelens isn't a hired manager — he's an equity investor in Lake Shadroe and the resort's professional operator. With 300+ vacation rental units under management in Cape Coral, Roelens Vacations brings institutional-grade hospitality to every residence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0D2B4E] p-6 text-center">
              <div className="font-mono text-2xl text-[#C89A3A]">300+</div>
              <div className="font-label text-[9px] tracking-[0.15em] uppercase text-white/50 mt-2">Units Managed</div>
            </div>
            <div className="bg-[#0D2B4E] p-6 text-center">
              <div className="font-mono text-2xl text-[#C89A3A]">15+</div>
              <div className="font-label text-[9px] tracking-[0.15em] uppercase text-white/50 mt-2">Years in Cape Coral</div>
            </div>
            <div className="bg-[#0D2B4E] p-6 text-center">
              <div className="font-mono text-2xl text-[#C89A3A]">Equity</div>
              <div className="font-label text-[9px] tracking-[0.15em] uppercase text-white/50 mt-2">Aligned Operator</div>
            </div>
            <div className="bg-[#0D2B4E] p-6 text-center">
              <div className="font-mono text-2xl text-[#C89A3A]">Full</div>
              <div className="font-label text-[9px] tracking-[0.15em] uppercase text-white/50 mt-2">Service Management</div>
            </div>
          </div>
        </div>
      </S>

      {/* RESIDENCES */}
      <section className="relative">
        <img src="/images/building-water.jpg" alt="Lake Shadroe building from the water" loading="lazy" className="w-full h-[50vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0D2B4E]" />
      </section>
      <S id="residences" className="bg-[#0D2B4E] !pt-0">
        <div className="text-center mb-16">
          <Label>The Residences</Label>
          <h2 className="text-3xl md:text-4xl text-white">Two unit types. Every floor.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 p-8">
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-3">Type C1</div>
            <h3 className="text-2xl text-white mb-2">2 Bedroom / 2 Bath</h3>
            <div className="font-mono text-sm text-white/50 mb-6">1,125 SF &middot; 21 Units &middot; Floors 1-7</div>
            <div className="border-t border-white/10 pt-6">
              <div className="font-mono text-3xl text-[#C89A3A] mb-1">From $1,069,000</div>
              <div className="text-sm text-white/40">$950/SF &middot; Launch Pricing</div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-8">
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-3">Type B1</div>
            <h3 className="text-2xl text-white mb-2">3 Bedroom / 3 Bath</h3>
            <div className="font-mono text-sm text-white/50 mb-6">1,350 SF &middot; 27 Units &middot; Floors 1-7</div>
            <div className="border-t border-white/10 pt-6">
              <div className="font-mono text-3xl text-[#C89A3A] mb-1">From $1,282,500</div>
              <div className="text-sm text-white/40">$950/SF &middot; Launch Pricing</div>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-white/40 mt-8 max-w-2xl mx-auto font-body leading-relaxed">
          Every unit features panoramic water views, luxury finishes, and furniture packages designed for resort rental performance.
        </p>
      </S>

      {/* OWNERSHIP IMAGE */}
      <section className="relative">
        <img src="/images/balcony-dusk.jpg" alt="View from Lake Shadroe residence balcony at dusk" loading="lazy" className="w-full h-[40vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D2B4E] via-transparent to-[#F9F7F3]" />
      </section>

      {/* TWO WAYS TO OWN */}
      <S id="ownership">
        <div className="text-center mb-16">
          <Label>Two Ways to Own</Label>
          <h2 className="text-3xl md:text-4xl">Full ownership or fractional entry</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E8E4DE] p-8">
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Whole Ownership</div>
            <div className="font-mono text-3xl text-[#0D2B4E] mb-2">From $1,069,000</div>
            <p className="text-sm text-[#5A6478] leading-relaxed mb-6 font-body">
              Full deeded ownership. Generate rental income through Roelens Vacations, use personally, or both. 6 launch units at priority pricing.
            </p>
            <a href="https://lake-shadroe-owners.vercel.app" className="inline-block font-label text-[10px] tracking-[0.15em] uppercase px-6 py-3 bg-[#0D2B4E] text-[#C89A3A] hover:bg-[#1A3D66] transition-colors">
              View Available Units
            </a>
          </div>
          <div className="bg-white border border-[#E8E4DE] p-8">
            <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Fractional Ownership</div>
            <div className="font-mono text-3xl text-[#0D2B4E] mb-2">From $299,000</div>
            <p className="text-sm text-[#5A6478] leading-relaxed mb-4 font-body">
              Own 1/8 of a luxury resort unit. Real deeded property.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3A] mt-2 flex-shrink-0" />
                <div>
                  <span className="text-sm font-semibold text-[#0D2B4E]">Investor Fractional</span>
                  <span className="text-sm text-[#5A6478]"> — 100% rental pool. Quarterly income. Cost segregation tax benefits.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3A] mt-2 flex-shrink-0" />
                <div>
                  <span className="text-sm font-semibold text-[#0D2B4E]">Lifestyle Fractional</span>
                  <span className="text-sm text-[#5A6478]"> — 6-7 weeks personal use per year. Your Florida home without the $1M+ commitment.</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#8A8A94] italic font-body">Not a timeshare. Real property. Real equity. Sell whenever you want.</p>
          </div>
        </div>
      </S>

      {/* AMENITIES */}
      <section className="relative">
        <img src="/images/pool-infinity.jpg" alt="Infinity pool at Lake Shadroe" loading="lazy" className="w-full h-[45vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F9F7F3] via-transparent to-[#0D2B4E]" />
      </section>
      <S className="bg-[#0D2B4E] !pt-0">
        <div className="text-center mb-16">
          <Label>Amenities</Label>
          <h2 className="text-3xl md:text-4xl text-white">Resort living. Every day.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Dalal Spa & Wellness Club', desc: 'Full-service spa, wellness programming, recovery treatments' },
            { name: 'Waterfront Restaurant', desc: 'Gulf-inspired cuisine, panoramic water views' },
            { name: 'Full-Service Marina', desc: 'Wet slips, Gulf access via Burnt Store corridor' },
            { name: 'Infinity Pool & Mini-Beach', desc: 'Resort-style pool, jacuzzi, private beach' },
            { name: 'On-Site Management', desc: '24/7 professional operations by Roelens Vacations' },
            { name: 'Commercial Space', desc: '15,000 SF ground-floor commercial' },
          ].map(a => (
            <div key={a.name} className="border border-white/10 p-6">
              <h3 className="text-lg text-white mb-2">{a.name}</h3>
              <p className="text-sm text-white/50 font-body">{a.desc}</p>
            </div>
          ))}
        </div>
      </S>

      {/* INVESTMENT CASE */}
      <S>
        <div className="text-center mb-16">
          <Label>The Investment Case</Label>
          <h2 className="text-3xl md:text-4xl">The Numbers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { val: '$81.68M', label: 'Appraised Value (BBG)' },
            { val: '$950', label: 'Launch Pricing (/SF)' },
            { val: '38%', label: 'Discount to Appraisal' },
            { val: '$24.98M', label: 'Construction Cost (GMP)' },
            { val: '$67K+', label: 'Gross Rental (2BR, 70%)' },
            { val: '~$10,200', label: 'Yr 1 Tax Savings (frac.)' },
            { val: '4.2%', label: 'Cap Rate at Launch' },
            { val: 'Curran Young', label: 'General Contractor' },
          ].map(s => (
            <div key={s.label} className="bg-[#0D2B4E] p-5 text-center">
              <div className="font-mono text-xl text-[#C89A3A]">{s.val}</div>
              <div className="font-label text-[8px] tracking-[0.12em] uppercase text-white/40 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-[#8A8A94] max-w-2xl mx-auto font-body leading-relaxed">
          Structurally de-risked — locked construction cost, independent appraisal, equity-aligned operator, permanent rental rights, engineered flood protection.
        </p>
      </S>

      {/* LOCATION */}
      <S className="bg-[#F2EDE3]">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <Label>Location</Label>
            <h2 className="text-3xl md:text-4xl mb-6">218 Burnt Store Road South</h2>
            <div className="space-y-3">
              {[
                'Direct waterfront on Lake Shadroe',
                'Adjacent to Burnt Store public boat ramp',
                '15 min to Fort Myers Beach',
                '30 min to Sanibel & Captiva',
                '25 min to RSW Airport',
                'Seven Islands ($1B Marriott) on same road',
              ].map(l => (
                <div key={l} className="flex items-center gap-3">
                  <span className="w-1 h-1 rounded-full bg-[#C89A3A]" />
                  <span className="text-sm text-[#5A6478] font-body">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <img src="/images/building-day.jpg" alt="Lake Shadroe Resort from the water" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            <div className="aspect-[2/1] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5!2d-82.0158!3d26.6208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDM3JzE1LjAiTiA4MsKwMDAnNTcuMCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lake Shadroe Location"
              />
            </div>
          </div>
        </div>
      </S>

      {/* DEVELOPER */}
      <S>
        <div className="max-w-3xl mx-auto text-center">
          <Label>Developer</Label>
          <h2 className="text-3xl md:text-4xl mb-6">A Vantage Point Investments Development</h2>
          <p className="text-[#5A6478] leading-relaxed font-body mb-6">
            VPI is a Southwest Florida real estate development and syndication platform led by Robert Knight, Managing Principal. 18+ years across investor, developer, and licensed Realtor roles. Lake Shadroe is VPI's flagship — a ground-up condo-hotel designed for institutional-grade returns with permanently protected income rights.
          </p>
          <a href="https://vpiflorida.com" target="_blank" rel="noopener noreferrer" className="inline-block font-label text-[10px] tracking-[0.15em] uppercase px-6 py-3 border border-[#C89A3A] text-[#C89A3A] hover:bg-[#C89A3A] hover:text-[#0D2B4E] transition-colors">
            vpiflorida.com
          </a>
        </div>
      </S>
    </main>
  );
}
