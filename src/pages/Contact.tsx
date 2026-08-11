import { useState } from 'react';

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="font-label text-[10px] tracking-[0.25em] uppercase text-[#C89A3A] mb-4">{children}</div>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const inputCls = "w-full px-4 py-3 bg-white border border-[#E8E4DE] text-sm font-body text-[#0D2B4E] focus:outline-none focus:border-[#C89A3A] transition-colors";

  return (
    <main>
      {/* Hero */}
      <section className="min-h-[40vh] flex items-center justify-center" style={{ background: 'linear-gradient(160deg, #0D2B4E 0%, #1A3D66 100%)' }}>
        <div className="text-center px-6">
          <Label>Get in Touch</Label>
          <h1 className="text-5xl md:text-6xl text-white leading-[0.95] tracking-tight">Contact</h1>
        </div>
      </section>

      <section className="section">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <div className="mb-12">
              <Label>Sales</Label>
              <h3 className="text-xl mb-2">Deborah Knight</h3>
              <p className="text-sm text-[#5A6478] mb-1 font-body">Vantage Point Investments &middot; FL SL3332353</p>
              <a href="tel:+12394646887" className="block text-sm text-[#0D2B4E] font-mono hover:text-[#C89A3A] transition-colors">(239) 464-6887</a>
              <a href="mailto:deborah@vpiflorida.com" className="block text-sm text-[#0D2B4E] hover:text-[#C89A3A] transition-colors font-body">deborah@vpiflorida.com</a>
            </div>

            <div className="mb-12">
              <Label>Sales &amp; Marketing</Label>
              <h3 className="text-xl mb-2">Robert Knight</h3>
              <p className="text-sm text-[#5A6478] mb-1 font-body">Managing Principal, Vantage Point Investments &middot; FL SL3481954</p>
              <a href="tel:+12393149707" className="block text-sm text-[#0D2B4E] font-mono hover:text-[#C89A3A] transition-colors">(239) 314-9707</a>
              <a href="mailto:rob@vpiflorida.com" className="block text-sm text-[#0D2B4E] hover:text-[#C89A3A] transition-colors font-body">rob@vpiflorida.com</a>
            </div>

            <div>
              <Label>Resources</Label>
              <div className="space-y-3">
                <a href="https://lake-shadroe-owners.vercel.app" target="_blank" rel="noopener noreferrer" className="block text-sm text-[#C89A3A] hover:text-[#E2B95A] transition-colors font-body">
                  Exclusive Owner Offer &rarr;
                </a>
                <a href="https://lake-shadroe-brochure.vercel.app" target="_blank" rel="noopener noreferrer" className="block text-sm text-[#C89A3A] hover:text-[#E2B95A] transition-colors font-body">
                  Resort Brochure &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div className="bg-[#0D2B4E] p-12 text-center">
                <div className="font-mono text-3xl text-[#C89A3A] mb-4">Thank you</div>
                <p className="text-white/60 font-body">We'll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div>
                  <label className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] block mb-2">Name</label>
                  <input type="text" required value={form.name} onChange={set('name')} className={inputCls} />
                </div>
                <div>
                  <label className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] block mb-2">Email</label>
                  <input type="email" required value={form.email} onChange={set('email')} className={inputCls} />
                </div>
                <div>
                  <label className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] block mb-2">Phone</label>
                  <input type="tel" value={form.phone} onChange={set('phone')} className={inputCls} />
                </div>
                <div>
                  <label className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] block mb-2">I'm interested in</label>
                  <select value={form.interest} onChange={set('interest')} className={inputCls}>
                    <option value="">Select an option</option>
                    <option value="whole">Whole Ownership</option>
                    <option value="investor_fractional">Investor Fractional</option>
                    <option value="lifestyle_fractional">Lifestyle Fractional</option>
                    <option value="family_office">Family Office</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-label text-[9px] tracking-[0.15em] uppercase text-[#8A8A94] block mb-2">Message</label>
                  <textarea rows={4} value={form.message} onChange={set('message')} className={inputCls} />
                </div>
                <button type="submit" className="w-full font-label text-[10px] tracking-[0.15em] uppercase px-8 py-4 bg-[#C89A3A] text-[#0D2B4E] hover:bg-[#E2B95A] transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
