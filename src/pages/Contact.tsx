import { useState, FormEvent } from 'react';
import { Mail, MapPin, CheckCircle2, Calendar, Clock, ArrowRight, Shield, Award } from 'lucide-react';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [headcount, setHeadcount] = useState('');
  const [bottleneck, setBottleneck] = useState(() => {
    const focus = new URLSearchParams(window.location.search).get('focus') || '';
    return ['changeover', 'queues', 'scrap', 'traceability', 'digital-transformation'].includes(focus) ? focus : 'unsure';
  });
  const transformation = bottleneck === 'digital-transformation';
  const requestType = transformation ? 'Digital transformation enquiry' : 'Diagnostic request';
  const [records, setRecords] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const timeSlots = [
    'Monday, 10:00 AM (UK time)',
    'Monday, 2:30 PM (UK time)',
    'Tuesday, 11:00 AM (UK time)',
    'Tuesday, 4:00 PM (UK time)',
    'Wednesday, 9:30 AM (UK time)',
    'Thursday, 1:00 PM (UK time)'
  ];

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  /* Live Formspree endpoint carried over from the previous site. The AI Studio
     draft only flipped local state on submit, so enquiries were never actually
     sent anywhere. Do not change this ID, it routes to the existing inbox. */
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzzwerva';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !company.trim()) {
      setSubmitError('Please enter your name, email and company.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          headcount,
          interest: bottleneck,
          ...(records.trim() && { availableRecords: records.trim() }),
          preferredSlot: selectedSlot || 'Arrange by email',
          _subject: `${requestType}, ${company}`,
        }),
      });

      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      setFormSubmitted(true);
    } catch {
      setSubmitError(
        'Something went wrong sending your request. Please email info@inshira.co.uk directly and we will pick it up.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="contact-page-root" className="mx-auto max-w-7xl space-y-16 px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      
      {/* Header */}
      <section id="contact-header" className="inshira-hero inshira-hero-art space-y-4">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl">
          {transformation ? 'Discuss your digital transformation' : 'Book a diagnostic'}
        </h1>
        <p className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          {transformation
            ? 'Tell us what you want to change, which systems you use and where your team needs support.'
            : 'The first call is to discuss one recurring problem. We’ll agree the scope and fee before any paid diagnostic begins.'}
        </p>
        <a className="inline-block font-semibold underline" href="mailto:info@inshira.co.uk">Prefer email? Contact info@inshira.co.uk</a>
      </section>

      {/* Main Layout */}
      <section id="contact-form-layout">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Contact Information Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/30 p-6 rounded-2xl border border-slate-800 space-y-6">
              <span className="font-mono text-[12px] text-teal-400 font-bold uppercase tracking-wider block">Corporate Office</span>
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider">Inshira Technologies Ltd</h3>
              
              <div className="space-y-4 font-sans text-xs text-slate-400">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    {/* Corrected to the registered address used on the previous
                        site and in the Organization schema. */}
                    <span className="text-white font-semibold block">London (Registered Address)</span>
                    <span className="block mt-0.5 leading-relaxed">71-75 Shelton Street, London, WC2H 9JQ, UK</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                  <div>
                    <span className="text-white font-semibold block">Email</span>
                    {/* Corrected from solutions@, that mailbox does not exist,
                        so these enquiries would have bounced. */}
                    <a href="mailto:info@inshira.co.uk" className="text-teal-400 hover:underline block mt-0.5">
                      info@inshira.co.uk
                    </a>
                  </div>
                </div>

                {/* Telephone block removed, the number in the AI Studio draft
                    (+44 113 555 0190) was a placeholder. Re-add here with a real
                    number if you want a phone contact shown. */}
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Booking Form (7 cols) */}
          <div className="order-first lg:order-none lg:col-span-7 bg-slate-900/30 border border-slate-800 rounded-2xl p-6 sm:p-8">
            {formSubmitted ? (
              <div id="booking-confirmation-box" className="text-center py-12 space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>
                
                <div className="space-y-2">
                  <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">Request received</span>
                  <h4 className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight">Thank you for your {requestType.toLowerCase()}</h4>
                  <p className="font-sans text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                    We’ll follow up at{' '}
                    <strong className="font-semibold text-white">{email}</strong>.
                  </p>
                  <p className="font-mono text-xs text-teal-400 bg-slate-950 px-4 py-2 rounded-lg border border-slate-850 inline-block mt-3">
                    {selectedSlot ? `Preferred time: ${selectedSlot}` : 'We’ll arrange a time by email.'}
                  </p>
                </div>

                <p className="font-sans text-[12px] text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Please bring one example of a recurring issue. A description of the records you keep is enough for this call.
                </p>

                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setName('');
                    setEmail('');
                    setCompany('');
                    setSelectedSlot(null);
                    setHeadcount('');
                    setRecords('');
                    setBottleneck('unsure');
                  }}
                  className="px-5 py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 font-sans text-xs rounded-xl transition-colors"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <span className="font-mono text-[12px] text-teal-400 uppercase tracking-wider font-bold block">Inshira Scheduler</span>
                  <h3 className="font-display text-base font-bold text-white uppercase tracking-wider">{requestType}</h3>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    Only your name, email and company are required. We’ll follow up by email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="font-sans text-[12px] text-slate-300 font-semibold block">Full Name *</label>
                    <input id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-sans text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="font-sans text-[12px] text-slate-300 font-semibold block">Work email *</label>
                    <input id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourcompany.co.uk"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-sans text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-company" className="font-sans text-[12px] text-slate-300 font-semibold block">Company *</label>
                    <input id="contact-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-sans text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-headcount" className="font-sans text-[12px] text-slate-300 font-semibold block">Company size (optional)</label>
                    <select id="contact-headcount"
                      value={headcount}
                      onChange={(e) => setHeadcount(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-sans text-xs text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="">Select a range</option>
                      <option value="1-19">1–19 employees</option>
                      <option value="20-50">20 - 50 employees</option>
                      <option value="51-200">51 - 200 employees</option>
                      <option value="201-500">201 - 500 employees</option>
                      <option value="501+">501+ employees</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-bottleneck" className="font-sans text-[12px] text-slate-300 font-semibold block">What would you like to discuss?</label>
                  <select id="contact-bottleneck"
                    value={bottleneck}
                    onChange={(e) => setBottleneck(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-sans text-xs text-white focus:outline-none focus:border-teal-500"
                  >
                    <option value="unsure">Unsure where to start</option>
                    <option value="digital-transformation">Digital transformation</option>
                    <option value="multi-site">Improving operations across sites</option>
                    <option value="changeover">Changeover and setup time</option>
                    <option value="queues">Job queues and late orders</option>
                    <option value="scrap">Scrap and rework</option>
                    <option value="downtime">Machine downtime</option>
                    <option value="speed">Production speed and capacity</option>
                    <option value="overtime">Overtime and labour costs</option>
                    <option value="waste">Energy and material waste</option>
                    <option value="knowledge">Retaining operator knowledge</option>
                    <option value="traceability">Traceability and compliance evidence</option>
                  </select>
                  <label htmlFor="contact-records" className="block pt-3 text-xs font-semibold text-slate-300">Which records do you keep? (optional)</label>
                  <input id="contact-records" value={records} onChange={(e) => setRecords(e.target.value)} maxLength={200}
                    placeholder="e.g. shift notes or batch cards"
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-sm text-white" />
                </div>

                {/* Slot Selector */}
                <div className="space-y-2">
                  <label className="font-sans text-[12px] text-slate-300 font-semibold block">
                    Preferred call time (optional)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        id={`btn-time-slot-${slot.replace(/[^a-zA-Z0-9]/g, '')}`}
                        onClick={() => setSelectedSlot(selectedSlot === slot ? null : slot)}
                        aria-pressed={selectedSlot === slot}
                        className={`p-2.5 rounded-lg border text-left font-sans text-xs transition-colors flex items-center justify-between ${
                          selectedSlot === slot
                            ? 'bg-teal-500/10 border-teal-500 text-teal-400 font-semibold'
                            : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white hover:border-slate-800'
                        }`}
                      >
                        {slot}
                        {selectedSlot === slot && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="font-sans text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-sans text-xs font-bold tracking-wide transition-all shadow-lg shadow-teal-500/10 flex items-center justify-center gap-2"
                >
                  {submitting ? 'Sending…' : 'Request a call'}
                  {!submitting && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
