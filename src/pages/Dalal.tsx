import { Link } from 'react-router-dom';

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="font-label text-[10px] tracking-[0.25em] uppercase text-[#C89A3A] mb-4">{children}</div>
);

export default function Dalal() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-[60vh] flex items-center justify-center relative">
        <img src="/images/tiki-pool-dusk.jpg" alt="Lake Shadroe pool and tiki area" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0D2B4E]/70" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <Label>Lake Shadroe Resort &amp; Marina</Label>
          <h1 className="text-5xl md:text-7xl text-white leading-[0.95] tracking-tight mb-6">
            Dalal Spa &amp;<br />Wellness Club
          </h1>
          <p className="text-lg text-white/60 font-body leading-relaxed">A destination within the destination.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#5A6478] leading-relaxed text-lg font-body">
            Dalal is Lake Shadroe's dedicated wellness experience — a full-service spa and wellness club within the resort's commercial podium. It transforms the vacation rental experience into a true resort destination.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-[#F2EDE3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Label>Experiences</Label>
            <h2 className="text-3xl md:text-4xl">Curated wellness</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E8E4DE] p-8">
              <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Spa Services</div>
              <h3 className="text-xl mb-3">Restorative Treatments</h3>
              <p className="text-sm text-[#5A6478] leading-relaxed font-body">
                Massage therapy, facials, and body treatments designed for deep recovery and relaxation. Expert therapists. Premium products. An environment that dissolves stress the moment you arrive.
              </p>
            </div>
            <div className="bg-white border border-[#E8E4DE] p-8">
              <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Wellness Programming</div>
              <h3 className="text-xl mb-3">Mind &amp; Movement</h3>
              <p className="text-sm text-[#5A6478] leading-relaxed font-body">
                Yoga, meditation, and fitness classes led by experienced instructors. Waterfront yoga at sunrise. Guided meditation. Functional fitness in a resort setting.
              </p>
            </div>
            <div className="bg-white border border-[#E8E4DE] p-8">
              <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Recovery &amp; Performance</div>
              <h3 className="text-xl mb-3">Advanced Modalities</h3>
              <p className="text-sm text-[#5A6478] leading-relaxed font-body">
                Cold plunge therapy, infrared sauna, compression recovery, and performance optimization. The tools serious athletes and wellness-focused travelers expect.
              </p>
            </div>
            <div className="bg-white border border-[#E8E4DE] p-8">
              <div className="font-label text-[10px] tracking-[0.2em] uppercase text-[#C89A3A] mb-4">Membership</div>
              <h3 className="text-xl mb-3">Open to All</h3>
              <p className="text-sm text-[#5A6478] leading-relaxed font-body">
                Available to Lake Shadroe owners and resort guests. Membership options provide priority access and preferred pricing for Cape Coral residents and frequent visitors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-[#0D2B4E] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-white mb-6">Explore the full Dalal vision</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://dalal.life" target="_blank" rel="noopener noreferrer" className="font-label text-[10px] tracking-[0.15em] uppercase px-8 py-4 bg-[#C89A3A] text-[#0D2B4E] hover:bg-[#E2B95A] transition-colors">
              dalal.life
            </a>
            <Link to="/contact" className="font-label text-[10px] tracking-[0.15em] uppercase px-8 py-4 border border-white/30 text-white hover:border-[#C89A3A] hover:text-[#C89A3A] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
