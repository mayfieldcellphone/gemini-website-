import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Wrench, MapPin, Phone, ArrowRight, CheckCircle2, ChevronDown, Smartphone } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function GooglePixelScreenRepairPage() {
  const { openBooking } = useUI();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const priceTable = [
    { model: 'Google Pixel 6', price: '$189', turnaround: '30–45 Mins', panel: 'OLED (90Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 6a', price: '$189', turnaround: '30–45 Mins', panel: 'OLED (60Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 6 Pro', price: '$289', turnaround: '40–50 Mins', panel: 'Curved LTPO OLED (120Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 7', price: '$219', turnaround: '30–45 Mins', panel: 'OLED (90Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 7a', price: '$199', turnaround: '30–45 Mins', panel: 'OLED (90Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 7 Pro', price: '$299', turnaround: '40–50 Mins', panel: 'Curved LTPO OLED (120Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 8', price: '$249', turnaround: '30–45 Mins', panel: 'Actua OLED (120Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 8 Pro', price: '$329', turnaround: '40–50 Mins', panel: 'Super Actua OLED (120Hz)', warranty: '90 Days' },
    { model: 'Google Pixel 9 / 9 Pro', price: '$240 – $340', turnaround: '45 Mins', panel: 'Actua OLED (120Hz)', warranty: '90 Days' },
  ];

  const faqs = [
    {
      q: 'How much does a Pixel 6a screen repair cost in Newcastle?',
      a: 'A Google Pixel 6a screen replacement costs $189 at Mayfield Phone Repair. This flat-rate price includes a genuine-spec OLED display module, precision labor, optical fingerprint scanner recalibration, and our 90-day warranty.'
    },
    {
      q: 'Will my under-display fingerprint sensor work after the repair?',
      a: 'Yes, 100%. Google Pixel 6 through 9 models use an optical or ultrasonic fingerprint scanner bonded beneath the OLED panel. We run Google diagnostic calibration software following display installation to ensure instant, reliable biometric unlock.'
    },
    {
      q: 'What is the difference between genuine-spec OLED and cheap aftermarket screens?',
      a: 'Cheap aftermarket conversion screens found online use thick TFT LCD panels instead of true OLED. These cheap copies cause heavy battery drain, disable the fingerprint sensor, run warm, and wash out colors. We only install high-grade OLED assemblies that maintain factory brightness and smooth 90Hz/120Hz refresh rates.'
    },
    {
      q: 'How long does a Google Pixel screen replacement take?',
      a: 'Most Pixel screen repairs are completed in 30 to 45 minutes while you wait. You can relax in our waiting area, grab a coffee along Maitland Road, or park right at the back of our shop.'
    },
    {
      q: 'Do I need to back up or wipe my Pixel before bringing it in?',
      a: 'No. Screen replacements are electromechanical repairs that do not touch your onboard storage. Your photos, apps, Google accounts, and chat histories remain completely untouched. However, keeping regular cloud backups is always recommended.'
    },
    {
      q: 'Do I need to book an appointment in advance?',
      a: 'Walk-ins are always welcome Monday to Saturday (and Sundays 10am–2pm)! You can drop straight in to 276 Maitland Rd, Mayfield or message us online to confirm immediate stock for your exact Pixel color or model.'
    }
  ];

  const canonicalUrl = 'https://mayfieldphonerepair.com.au/google-pixel-screen-repair';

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
        'name': 'Google Pixel Screen Repair Newcastle',
        'provider': { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
        'serviceType': 'Mobile Phone Screen Replacement',
        'url': canonicalUrl,
        'description': 'Professional Google Pixel screen repairs in Newcastle. Pixel 6, 6a, 7, 7a, 8 & 9 screen replacements completed in 30 mins with optical fingerprint recalibration and 90-day warranty.',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'AUD',
          'lowPrice': '189',
          'highPrice': '340'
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
          { '@type': 'ListItem', 'position': 2, 'name': 'Google Pixel Repair', 'item': 'https://mayfieldphonerepair.com.au/brand/google' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Pixel Screen Repair Newcastle', 'item': canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <Helmet>
        <title>Google Pixel Screen Repair Newcastle – Prices | Mayfield</title>
        <meta 
          name="description" 
          content="Cracked Google Pixel screen? Fast OLED screen replacement for Pixel 6, 6a, 7, 7a, 8 & 9 in Mayfield, Newcastle. 30-min fixes, fingerprint calibration & 90-day warranty." 
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Google Pixel Screen Repair Newcastle – Prices | Mayfield Phone Repair" />
        <meta property="og:description" content="Broken Google Pixel display? We replace Pixel screens in ~30 mins at 276 Maitland Rd, Mayfield. Optical fingerprint calibration included with 90-day warranty." />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-2 text-slate-300">/</span>
          <Link to="/brand/google" className="hover:text-blue-600 transition-colors">Google Pixel</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">Pixel Screen Repair</span>
        </nav>

        {/* Hero Section */}
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" /> Google Pixel Specialists Newcastle
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
              Google Pixel Screen Repair Newcastle – Prices
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Cracked screen, green line flickering, or unresponsive touch on your Google Pixel? At Mayfield Phone Repair (276 Maitland Rd, Mayfield), our senior technicians repair Pixel screens on-site in ~30 to 45 minutes with no need to mail your device away to Sydney or Melbourne. Enjoy easy walk-in access and free parking at the back via Havelock Street.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={openBooking}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench className="w-5 h-5" /> Book A Pixel Repair
              </button>
              <a
                href="tel:0240491735"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-blue-400" /> Call (02) 4049 1735
              </a>
            </div>
          </div>
        </header>

        {/* Why Us Trust Bullets */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-slate-900">~30-Min Walk-In Fix</h3>
            <p className="text-xs text-slate-600">Most Pixel screen replacements are completed in 30 to 45 minutes while you wait.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900">90-Day Guarantee</h3>
            <p className="text-xs text-slate-600">Full warranty covering screen digitizer touch, OLED display fidelity, and workmanship.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Star className="w-6 h-6 text-amber-500" />
            <h3 className="font-bold text-slate-900">4.8★ from 477+ Reviews</h3>
            <p className="text-xs text-slate-600">Newcastle's top-rated independent phone repair diagnostic laboratory on Google.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900">Parking at the Back</h3>
            <p className="text-xs text-slate-600">276 Maitland Rd, Mayfield. Free parking directly behind the workshop via Havelock St.</p>
          </div>
        </section>

        {/* 2026 Newcastle Pixel Screen Price Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Google Pixel Screen Replacement Cost in Newcastle (2026)
            </h2>
            <p className="text-slate-600">
              Transparent, flat-rate pricing for genuine-spec OLED display panels including labor and fingerprint sensor calibration.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="py-4 px-4">Pixel Model</th>
                  <th className="py-4 px-4">Screen Price (AUD)</th>
                  <th className="py-4 px-4">Display Technology</th>
                  <th className="py-4 px-4">Turnaround</th>
                  <th className="py-4 px-4">Warranty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {priceTable.map((row) => (
                  <tr key={row.model} className="hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">{row.model}</td>
                    <td className="py-4 px-4 font-bold text-blue-600 text-base">{row.price}</td>
                    <td className="py-4 px-4 text-slate-600">{row.panel}</td>
                    <td className="py-4 px-4 text-slate-600">{row.turnaround}</td>
                    <td className="py-4 px-4 text-emerald-700 font-semibold">{row.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 italic">
            *All prices include GST, complete parts, precision technician bench labor, and Google optical fingerprint sensor calibration. Need a battery or charging port fixed at the same time? Ask us for a bundle discount.
          </p>
        </section>

        {/* Deep Explainer: Optical Fingerprint & Genuine vs Aftermarket */}
        <section className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold font-display text-slate-900">
              Why Under-Display Fingerprint Calibration Matters
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Google Pixel 6, 6a, 7, 8, and 9 series devices utilize an optical or ultrasonic biometric scanner located directly beneath the glass. When an uncertified repairer installs a screen without Google's proprietary diagnostic calibration suite, the sensor fails to register fingerprints, returning an error stating: <em>"Fingerprint hardware not available"</em>.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At Mayfield Phone Repair, we run official optical calibration procedures following every screen installation. We test biometric recognition and ensure your Google Wallet tap-to-pay functions immediately. Read our detailed <Link to="/blog/pixel-screen-replacement-cost-newcastle-2026-guide" className="text-blue-600 font-bold hover:underline">Pixel screen replacement guide</Link> for more information.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold font-display text-slate-900">
              Genuine-Spec OLED vs Cheap LCD Panels
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Online marketplaces and budget kiosks frequently cut corners by installing cheap TFT/LCD conversion panels on Google Pixel phones. Because the Google Tensor chip is engineered for pure OLED displays, cheap LCD copies cause severe issues:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>High Battery Drain:</strong> LCD backlights draw up to 40% more battery power.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span><strong>Fingerprint Scanner Disabled:</strong> Optical sensors cannot read through thick LCD backlights.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Our Solution:</strong> We only install genuine-grade OLED assemblies that guarantee 100% color fidelity and 90Hz/120Hz refresh rates.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 3-Step Repair Process */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Our 3-Step Pixel Repair Process</h2>
            <p className="text-slate-600">Straightforward, transparent bench repairs with no hidden surcharges.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">1</div>
              <h3 className="font-bold text-slate-900 text-lg">Walk In or Free Quote</h3>
              <p className="text-sm text-slate-600">Drop into our shop at 276 Maitland Rd, Mayfield. We inspect your Pixel screen digitizer and frame for free and confirm the exact quote upfront.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">2</div>
              <h3 className="font-bold text-slate-900 text-lg">Repair While You Wait</h3>
              <p className="text-sm text-slate-600">Our senior technician replaces the screen assembly, applies fresh water resistance perimeter seals, and runs optical sensor calibration in ~30–45 mins.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">3</div>
              <h3 className="font-bold text-slate-900 text-lg">90-Day Warranty</h3>
              <p className="text-sm text-slate-600">Test multi-touch, front selfie camera, and fingerprint unlock at the counter. Leave with your phone restored and our written 90-day guarantee.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Frequently Asked Questions: Pixel Screen Repair</h2>
            <p className="text-slate-600">Answers to common questions from Google Pixel owners across Newcastle and the Hunter.</p>
          </div>

          <div className="divide-y divide-slate-200">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-900 hover:text-blue-600 transition-colors py-2"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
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

        {/* NAP Block & Hours */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-blue-400">Visit Our Newcastle Diagnostic Lab</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Mayfield Phone Repair</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Address:</strong> 276 Maitland Rd, Mayfield NSW 2304 (Free parking at the back via Havelock St).<br />
              <strong>Phone:</strong> <a href="tel:0240491735" className="text-blue-400 hover:underline">(02) 4049 1735</a> | <strong>After-Hours Text/WhatsApp:</strong> 0431 618 100<br />
              <strong>Email:</strong> mayfieldphonerepair@gmail.com
            </p>
            <div className="text-slate-400 text-xs space-y-1">
              <p><strong>Trading Hours:</strong></p>
              <p>Mon–Fri: 9:00 AM – 5:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <p>Sunday: 10:00 AM – 2:00 PM (Open 7 Days)</p>
            </div>
            <div className="pt-2">
              <a
                href="https://maps.google.com/?q=276+Maitland+Rd+Mayfield+NSW+2304"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-center">
            <h3 className="text-xl font-bold font-display text-white">Need an Instant Pixel Quote?</h3>
            <p className="text-slate-300 text-sm">Tell us your Google Pixel model and what is broken. We will reply immediately with exact pricing and parts availability.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quote"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Get a Free Quote &rarr;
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
