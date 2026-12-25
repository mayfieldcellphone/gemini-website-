import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  Smartphone,
  ShieldCheck,
  IdCard,
  MapPin,
  Phone,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { sendSMSNotification } from '../lib/notifications';

const CANONICAL_URL = 'https://mayfieldphonerepair.com.au/sell-your-phone';

const faqs = [
  {
    q: 'Do you buy cracked or broken phones?',
    a: 'No. We only buy phones that are in full working order, with no cracked screens or broken parts. If your phone needs fixing, we can repair it for you instead.',
  },
  {
    q: 'What does unlocked mean?',
    a: 'An unlocked phone works with any SIM card and is signed out of its Apple ID or Google account. If you are not sure, leave that question blank and we will check it with you.',
  },
  {
    q: 'Why do I need to bring photo ID?',
    a: 'We keep a record of who sells us each phone, and we check that the phone is not blocked or reported stolen before we buy it.',
  },
  {
    q: 'Can I use my phone to upgrade instead?',
    a: 'Yes. You can put the value of your phone toward one of our tested second-hand phones, which come with a 90-day warranty.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Sell Your Phone in Newcastle',
  url: CANONICAL_URL,
  description:
    'Sell your new or working phone (newer models) to Mayfield Phone Repair in Newcastle. Tell us about your phone and we will contact you with an offer.',
  publisher: { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 bg-white';

export default function SellYourPhonePage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    model: '',
    storage: '',
    condition: '',
    unlocked: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please tell us your name.');
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please give us a phone number or an email so we can send you an offer.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const notSure = 'Not specified';
    const model = form.model.trim() || notSure;
    const details = [
      '[Sell Your Phone] Offer request',
      `Model: ${model}`,
      `Storage: ${form.storage || notSure}`,
      `Condition: ${form.condition || notSure}`,
      `Unlocked: ${form.unlocked || notSure}`,
      `Email: ${form.email.trim() || 'Not given'}`,
      `Notes: ${form.notes.trim() || 'None'}`,
    ].join('. ');

    const payload = {
      category: 'Phone',
      brand: model,
      model,
      service: 'Sell Your Phone (offer request)',
      date: 'Offer request',
      time: 'Not booked',
      customerName: form.name.trim().slice(0, 200),
      email: form.email.trim(),
      phone: form.phone.trim().slice(0, 50),
      details,
    };

    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([
        import('../lib/firebase'),
        import('firebase/firestore'),
      ]);

      await addDoc(collection(db, 'bookings'), {
        ...payload,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setIsSuccess(true);

      sendSMSNotification('booking', payload).catch(err => {
        console.warn('Notification failure:', err);
      });
    } catch (err) {
      console.error('Sell request save error:', err);
      setError('Something went wrong. Please try again, or call us on (02) 4049 1735.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <Helmet>
        <title>Sell My Phone Newcastle | Get an Offer | Mayfield Phone Repair</title>
        <meta
          name="description"
          content="Sell your new or working phone in Newcastle. Tell us the model and we'll contact you with an offer. Working, unlocked phones only. Mayfield NSW."
        />
        <link rel="canonical" href={CANONICAL_URL} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-14">
          <span className="bg-blue-100 text-blue-800 font-semibold px-4 py-1.5 rounded-full text-sm tracking-wide uppercase inline-flex items-center gap-1.5 mb-4 shadow-sm">
            <Smartphone className="w-4 h-4" /> We buy phones
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 font-display mb-6 tracking-tight leading-tight">
            Sell Your Phone in Newcastle — Get an Offer
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Mayfield Phone Repair buys new and working phones (newer models only). Tell us about your phone and we&apos;ll get back to you
            with an offer. You can also put it toward one of our tested second-hand phones.
          </p>
        </div>

        {/* What we buy */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <div className="bg-white p-8 rounded-3xl border border-emerald-200 shadow-sm">
            <h2 className="font-bold text-slate-900 text-xl mb-4 font-display">Phones we buy</h2>
            <ul className="space-y-3 text-slate-600">
              {[
                'New or working phones',
                'Newer models (not very old phones)',
                'In full working order',
                'Not locked to an Apple ID, Google account or phone carrier',
              ].map(item => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-rose-200 shadow-sm">
            <h2 className="font-bold text-slate-900 text-xl mb-4 font-display">Phones we can&apos;t buy</h2>
            <ul className="space-y-3 text-slate-600">
              {[
                'Cracked screens or broken parts',
                'Phones that don\u2019t turn on or have water damage',
                'Very old models',
                'Locked, blocked or reported stolen phones',
              ].map(item => (
                <li key={item} className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500 mt-4">
              Phone broken? We can <Link to="/quote" className="text-blue-600 font-semibold hover:underline">repair it</Link> instead.
            </p>
          </div>
        </div>

        {/* Offer form */}
        <div id="get-an-offer" className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-lg mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-display mb-2">Ask for an offer</h2>
          <p className="text-slate-500 mb-8">
            Only your name and a phone number or email are needed. Fill in what you know about the phone and leave the
            rest blank if you&apos;re not sure.
          </p>

          {isSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-emerald-900 font-display mb-2">Thanks, we&apos;ve got your details</h3>
              <p className="text-emerald-800 mb-4">
                Our Mayfield team will look at your phone details and contact you with an offer. Any offer is confirmed
                once we&apos;ve checked the phone in store.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setForm(prev => ({ ...prev, model: '', storage: '', condition: '', unlocked: '', notes: '' }));
                }}
                className="text-sm font-bold text-emerald-700 underline"
              >
                Ask about another phone
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="sell-name" className="block text-sm font-bold text-slate-700 mb-2">
                    Your name
                  </label>
                  <input id="sell-name" type="text" autoComplete="name" value={form.name} onChange={update('name')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="sell-phone" className="block text-sm font-bold text-slate-700 mb-2">
                    Mobile number
                  </label>
                  <input id="sell-phone" type="tel" autoComplete="tel" value={form.phone} onChange={update('phone')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="sell-email" className="block text-sm font-bold text-slate-700 mb-2">
                    Email <span className="font-normal text-slate-400">(or use this instead)</span>
                  </label>
                  <input id="sell-email" type="email" autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="sell-model" className="block text-sm font-bold text-slate-700 mb-2">
                    Phone model <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="sell-model"
                    type="text"
                    placeholder="e.g. iPhone 15, Galaxy S24"
                    value={form.model}
                    onChange={update('model')}
                    className={inputClass}
                  />
                  <p className="text-xs text-slate-400 mt-1">Not sure? Leave it blank.</p>
                </div>
                <div>
                  <label htmlFor="sell-storage" className="block text-sm font-bold text-slate-700 mb-2">
                    Storage <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <select id="sell-storage" value={form.storage} onChange={update('storage')} className={inputClass}>
                    <option value="">Not sure</option>
                    <option>64GB</option>
                    <option>128GB</option>
                    <option>256GB</option>
                    <option>512GB</option>
                    <option>1TB</option>
                  </select>
                  <p className="text-xs text-slate-400 mt-1">You can find it in Settings, or leave it as Not sure.</p>
                </div>
                <div>
                  <label htmlFor="sell-condition" className="block text-sm font-bold text-slate-700 mb-2">
                    Condition <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <select id="sell-condition" value={form.condition} onChange={update('condition')} className={inputClass}>
                    <option value="">Not sure</option>
                    <option>Brand new, still sealed</option>
                    <option>Like new, no marks</option>
                    <option>Lightly used, small marks</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sell-unlocked" className="block text-sm font-bold text-slate-700 mb-2">
                    Is it unlocked? <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <select id="sell-unlocked" value={form.unlocked} onChange={update('unlocked')} className={inputClass}>
                    <option value="">Not sure</option>
                    <option>Yes, unlocked</option>
                    <option>No, it is locked</option>
                  </select>
                  <p className="text-xs text-slate-400 mt-1">
                    Unlocked means it takes any SIM and is signed out of Apple ID or Google. Not sure? We&apos;ll check.
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="sell-notes" className="block text-sm font-bold text-slate-700 mb-2">
                  Anything else? <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  id="sell-notes"
                  rows={3}
                  placeholder="e.g. comes with box and charger, battery health 95%"
                  value={form.notes}
                  onChange={update('notes')}
                  className={inputClass}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-rose-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs text-slate-400 max-w-md">
                  Any offer depends on checking the phone in store. Please bring photo ID when you come in.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold font-display hover:bg-blue-500 transition-all shadow-md disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending…' : 'Ask for an offer'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* How it works */}
        <div className="space-y-12 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm mb-14">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">How selling your phone works</h2>
            <ol className="space-y-4 text-slate-600">
              <li className="flex gap-3 items-start">
                <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">1</span>
                <span><strong>Tell us about your phone</strong> using the form above, or call us.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">2</span>
                <span><strong>We contact you with an offer</strong> based on the model and condition.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">3</span>
                <span>
                  <strong>Bring the phone and photo ID</strong> to 276 Maitland Rd, Mayfield. We check that it works and that
                  it isn&apos;t blocked or reported stolen, then confirm the offer.
                </span>
              </li>
            </ol>
          </section>

          <hr className="border-slate-100" />

          <section className="grid sm:grid-cols-2 gap-6">
            <div className="flex gap-3 items-start">
              <IdCard className="w-6 h-6 text-blue-600 shrink-0" />
              <p className="text-slate-600">
                <strong className="text-slate-900">Photo ID needed.</strong> We keep a record of who sells us each phone.
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
              <p className="text-slate-600">
                <strong className="text-slate-900">IMEI check.</strong> Every phone is checked to make sure it isn&apos;t
                blocked or reported stolen.
              </p>
            </div>
          </section>

          <hr className="border-slate-100" />

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">Upgrading? Trade it in</h2>
            <p className="text-slate-600 leading-relaxed">
              Instead of selling, you can put the value of your phone toward one of our tested second-hand phones. Every
              second-hand phone we sell comes with a 90-day warranty.
            </p>
            <div className="mt-4">
              <Link to="/second-hand-phones" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline">
                See our second-hand phones <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          <hr className="border-slate-100" />

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">Questions</h2>
            <div className="space-y-5">
              {faqs.map(f => (
                <div key={f.q}>
                  <h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
                  <p className="text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Visit us */}
        <div className="bg-slate-900 text-white p-10 md:p-14 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-extrabold font-display mb-6 text-center">Visit Mayfield Phone Repair</h2>
          <div className="grid sm:grid-cols-3 gap-6 text-slate-300 mb-8">
            <div className="flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span>276 Maitland Rd, Mayfield NSW 2304</span>
            </div>
            <div className="flex gap-3 items-start">
              <Clock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span>Mon–Fri 9am–5pm, Sat 10am–4pm, Sun 10am–2pm</span>
            </div>
            <div className="flex gap-3 items-start">
              <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <a href="tel:0240491735" className="hover:text-white">(02) 4049 1735</a>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#get-an-offer"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold font-display hover:bg-blue-500 transition-all shadow-lg text-center"
            >
              Ask for an offer
            </a>
            <a
              href="tel:0240491735"
              className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold font-display hover:bg-slate-100 transition-all shadow-lg text-center"
            >
              Call (02) 4049 1735
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
