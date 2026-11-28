import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Wrench, MapPin, Phone, CheckCircle2, ChevronDown, Battery, AlertTriangle, Zap, Flame } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function BatteryReplacementNewcastlePage() {
  const { openBooking } = useUI();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const batteryPrices = [
    { category: 'iPhone 8 / X / XR / XS / 11 Series', price: '$89', time: '20–25 Mins', spec: 'Premium High-Capacity Cell', warranty: '90-Day Warranty' },
    { category: 'iPhone 12 / 12 Pro / 13 / 13 Pro / 14', price: '$99', time: '25–30 Mins', spec: 'Full Health Calibration Spec', warranty: '90-Day Warranty' },
    { category: 'iPhone 15 / 15 Pro / 16 / 16 Pro Max', price: '$119', time: '30 Mins', spec: 'OEM-Grade High-Cycle Density', warranty: '90-Day Warranty' },
    { category: 'Samsung Galaxy S-Series (S21 to S26 Ultra)', price: '$99 – $119', time: '30–35 Mins', spec: 'Fresh Lithium-Polymer Pack', warranty: '90-Day Warranty' },
    { category: 'Google Pixel (Pixel 6, 6a, 7, 7a, 8, 9)', price: '$89 – $109', time: '30 Mins', spec: 'Quick Charge Certified', warranty: '90-Day Warranty' },
    { category: 'Apple iPad & Android Tablets', price: 'From $129', time: 'Same Day', spec: 'Heavy-Duty Multi-Cell Pack', warranty: '90-Day Warranty' },
    { category: 'Apple Watch (Series 4 through Series 10 / Ultra)', price: 'From $89', time: 'Same Day', spec: 'Precision Miniature Cell', warranty: '90-Day Warranty' },
  ];

  const faqs = [
    {
      q: 'How do I know when my phone battery needs to be replaced?',
      a: 'The key signs are: 1) Battery health percentage has dropped below 80% (check Settings > Battery on iPhone); 2) Phone shuts down abruptly when opening the camera or below 20%; 3) Battery drains in 3 to 4 hours of light use; 4) The back glass or screen is lifting up from a swollen battery; 5) Phone gets unusually hot during normal use.'
    },
    {
      q: 'How long does a phone battery replacement take in Newcastle?',
      a: 'At Mayfield Phone Repair, over 95% of battery replacements for iPhone, Samsung Galaxy, and Google Pixel are completed in 20 to 30 minutes while you wait. No appointment is needed.'
    },
    {
      q: 'What should I do if my phone battery is swollen?',
      a: 'Stop using and charging the phone immediately! A swollen battery poses a severe thermal runaway fire risk. Do not press the screen back down, do not puncture the battery, and do not dispose of it in household trash. Bring it directly to our workshop at 276 Maitland Rd, Mayfield for safe hazardous cell isolation and immediate replacement.'
    },
    {
      q: 'Will a new battery make my older phone faster?',
      a: 'Yes, noticeably! Both Apple iOS and Android throttle CPU processor speeds when an aged lithium battery can no longer deliver peak voltage during demanding tasks. Installing a fresh, 0-cycle battery removes system throttling, eliminates lag, and restores smooth scrolling.'
    },
    {
      q: 'Will I lose my photos, contacts, or apps during a battery swap?',
      a: 'No. Battery replacement is purely physical hardware service. Your onboard NAND flash storage, settings, photos, and messages are completely unaffected.'
    },
    {
      q: 'What warranty is included with new batteries?',
      a: 'Every battery installed at Mayfield Phone Repair comes with our written 90-day comprehensive guarantee. If the battery shows any premature degradation or failure to hold a charge, we replace it on the spot.'
    }
  ];

  const canonicalUrl = 'https://mayfieldphonerepair.com.au/battery-replacement-newcastle';

  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'MobilePhoneRepairStore'],
        '@id': 'https://mayfieldphonerepair.com.au/#organization',
        'name': 'Mayfield Phone Repair',
        'url': 'https://mayfieldphonerepair.com.au',
        'telephone': '+61 2 4049 1735',
        'priceRange': '$$',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': '276 Maitland Rd',
          'addressLocality': 'Mayfield',
          'addressRegion': 'NSW',
          'postalCode': '2304',
          'addressCountry': 'AU'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': -32.8988,
          'longitude': 151.7345
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.8',
          'reviewCount': '477'
        },
        'areaServed': ['Newcastle', 'Mayfield', 'Hamilton', 'Wallsend', 'Jesmond', 'Hunter Region']
      },
      {
        '@type': 'Service',
        'name': 'Phone Battery Replacement Newcastle',
        'provider': { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
        'serviceType': 'Mobile Phone & Tablet Battery Replacement',
        'url': canonicalUrl,
        'description': 'Same-day phone battery replacement in Newcastle. Premium 0-cycle batteries for iPhone, Samsung, Pixel, iPad & Apple Watch in ~30 mins with 90-day warranty.',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'AUD',
          'lowPrice': '89',
          'highPrice': '129'
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': f.a
          }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://mayfieldphonerepair.com.au' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Battery Replacement', 'item': 'https://mayfieldphonerepair.com.au/service/battery-replacement' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Battery Replacement Newcastle', 'item': canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <Helmet>
        <title>Phone Battery Replacement Newcastle – iPhone, Samsung, Pixel</title>
        <meta 
          name="description" 
          content="Phone battery dying before lunchtime? Express battery replacement in Mayfield, Newcastle for iPhone, Samsung & Pixel. 30-min fixes, 0-cycle cells & 90-day warranty." 
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Phone Battery Replacement Newcastle – iPhone, Samsung, Pixel" />
        <meta property="og:description" content="Fast 30-min battery replacement at 276 Maitland Rd, Mayfield. iPhone from $89, Samsung from $99. Swollen battery safety removal and 90-day warranty." />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-2 text-slate-300">/</span>
          <Link to="/service/battery-replacement" className="hover:text-blue-600 transition-colors">Battery Services</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">Battery Replacement Newcastle</span>
        </nav>

        {/* Hero Section */}
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider">
              <Battery className="w-3.5 h-3.5" /> High-Capacity 0-Cycle Battery Lab
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
              Phone Battery Replacement Newcastle
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Is your smartphone dying by lunchtime, shutting down unexpectedly at 20%, or feeling hot during charging? Mayfield Phone Repair replaces degraded batteries for iPhone, Samsung Galaxy, and Google Pixel in under 30 minutes at 276 Maitland Rd, Mayfield. We restore all-day battery life backed by our comprehensive 90-day warranty. Free parking at the rear via Havelock St.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={openBooking}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench className="w-5 h-5" /> Book A Battery Swap
              </button>
              <a
                href="tel:0240491735"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" /> Call (02) 4049 1735
              </a>
            </div>
          </div>
        </header>

        {/* URGENT SAFETY ALERT: Swollen Battery Warning */}
        <section className="bg-amber-500/10 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-500 text-white rounded-2xl shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                Swollen Phone Battery? Stop Using It Immediately
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                If your screen is lifting away from the frame, the back glass feels spongy, or you smell a sweet chemical odor, your lithium battery has suffered internal gas expansion. <strong>Swollen batteries pose serious thermal runaway fire hazards.</strong>
              </p>
              <ul className="grid sm:grid-cols-2 gap-2 text-slate-800 text-sm pt-1 font-medium">
                <li className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-red-600" /> <strong>Disconnect charger:</strong> Never charge a swollen pack.
                </li>
                <li className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-red-600" /> <strong>Do not press or puncture:</strong> Avoid popping the bulge.
                </li>
                <li className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-red-600" /> <strong>Do not toss in bins:</strong> Lithium fires ignite waste trucks.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> <strong>Bring to Mayfield:</strong> Safe disposal and immediate replacement.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Why Us Trust Bullets */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-slate-900">~30-Minute Fix</h3>
            <p className="text-xs text-slate-600">Walk in with a dying phone and leave 30 minutes later with 100% full capacity.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900">90-Day Guarantee</h3>
            <p className="text-xs text-slate-600">Full warranty covering battery health, cycle endurance, and power stability.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Star className="w-6 h-6 text-amber-500" />
            <h3 className="font-bold text-slate-900">4.8★ from 477+ Reviews</h3>
            <p className="text-xs text-slate-600">Newcastle's top-rated independent phone diagnostic lab on Google.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900">Parking at the Back</h3>
            <p className="text-xs text-slate-600">276 Maitland Rd, Mayfield. Free parking directly behind the shop via Havelock St.</p>
          </div>
        </section>

        {/* Pricing Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Phone Battery Replacement Prices Newcastle (2026)
            </h2>
            <p className="text-slate-600">
              Flat-rate pricing including premium 0-cycle lithium-ion cells, adhesive resealing, and precision bench installation.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="py-4 px-4">Device Generation</th>
                  <th className="py-4 px-4">Price (AUD)</th>
                  <th className="py-4 px-4">Turnaround</th>
                  <th className="py-4 px-4">Cell Specification</th>
                  <th className="py-4 px-4">Warranty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {batteryPrices.map((row) => (
                  <tr key={row.category} className="hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">{row.category}</td>
                    <td className="py-4 px-4 font-bold text-emerald-600 text-base">{row.price}</td>
                    <td className="py-4 px-4 text-slate-600">{row.time}</td>
                    <td className="py-4 px-4 text-slate-600">{row.spec}</td>
                    <td className="py-4 px-4 text-blue-700 font-semibold">{row.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Why Replace vs Buying New Phone */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
            Why a $89–$99 Battery Swap Beats Spending $1,500 on a New Phone
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Modern smartphones have incredible processors and cameras that easily stay fast for 4 to 6 years. However, all lithium-ion batteries chemically degrade after approximately 500 to 800 charge cycles (typically 24 months of daily use). Once chemical aging sets in, users assume their phone is "old and slow", when in reality, it just needs a fresh energy source.
          </p>
          <p className="text-slate-600 leading-relaxed">
            A quick $89 to $99 battery replacement at Mayfield Phone Repair instantly removes CPU performance throttling, extends battery life back to 24+ hours per charge, and prevents premature e-waste. It is the single highest-return maintenance you can perform on your device.
          </p>
        </section>

        {/* 3-Step Process */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">3 Easy Steps to Restore Battery Life</h2>
            <p className="text-slate-600">No appointments required. Walk in anytime during shop hours.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold font-display flex items-center justify-center text-lg">1</div>
              <h3 className="font-bold text-slate-900 text-lg">Walk In for Battery Check</h3>
              <p className="text-sm text-slate-600">We connect your phone to digital diagnostic analyzers to read true remaining milliamp capacity and cycle count for free.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold font-display flex items-center justify-center text-lg">2</div>
              <h3 className="font-bold text-slate-900 text-lg">25-Min Clean Swap</h3>
              <p className="text-sm text-slate-600">We carefully release battery adhesive pull tabs, install fresh 0-cycle lithium cells, and apply new factory water resistance seals.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold font-display flex items-center justify-center text-lg">3</div>
              <h3 className="font-bold text-slate-900 text-lg">90-Day Comprehensive Warranty</h3>
              <p className="text-sm text-slate-600">Enjoy full day battery longevity again, backed by our 90-day local workshop guarantee.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Frequently Asked Questions: Phone Battery Replacements</h2>
            <p className="text-slate-600">Everything you need to know about smartphone battery health and maintenance in Newcastle.</p>
          </div>

          <div className="divide-y divide-slate-200">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-900 hover:text-emerald-600 transition-colors py-2"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                </button>
                {openFaq === idx && (
                  <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed pl-1">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* NAP Block */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-emerald-400">Visit Our Mayfield Workshop</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Mayfield Phone Repair</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Address:</strong> 276 Maitland Rd, Mayfield NSW 2304 (Free parking behind store via Havelock St).<br />
              <strong>Phone:</strong> <a href="tel:0240491735" className="text-emerald-400 hover:underline">(02) 4049 1735</a> | <strong>WhatsApp:</strong> 0431 618 100<br />
              <strong>Email:</strong> mayfieldphonerepair@gmail.com
            </p>
            <div className="text-slate-400 text-xs space-y-1">
              <p><strong>Opening Hours:</strong></p>
              <p>Mon–Fri: 9:00 AM – 5:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <p>Sunday: 10:00 AM – 2:00 PM (Open 7 Days)</p>
            </div>
            <div className="pt-2">
              <a
                href="https://maps.google.com/?q=276+Maitland+Rd+Mayfield+NSW+2304"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold text-sm"
              >
                Directions in Google Maps &rarr;
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-center">
            <h3 className="text-xl font-bold font-display text-white">Check Your Battery Health Today</h3>
            <p className="text-slate-300 text-sm">Walk into our store on Maitland Rd for an instant battery health check or message us for a quote.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quote"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Get a Battery Quote &rarr;
              </Link>
              <a
                href="tel:0240491735"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all text-sm"
              >
                Call (02) 4049 1735
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
