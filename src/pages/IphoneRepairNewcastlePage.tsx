import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Wrench, MapPin, Phone, CheckCircle2, ChevronDown, Smartphone, Battery, Zap, Sparkles } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function IphoneRepairNewcastlePage() {
  const { openBooking } = useUI();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const iphonePrices = [
    { generation: 'iPhone 11 / 11 Pro / 11 Pro Max', screen: '$89 – $169', battery: '$89', backGlass: '$149', port: '$89' },
    { generation: 'iPhone 12 / 12 mini / 12 Pro / 12 Pro Max', screen: '$129 – $199', battery: '$99', backGlass: '$149', port: '$99' },
    { generation: 'iPhone 13 / 13 mini / 13 Pro / 13 Pro Max', screen: '$139 – $249', battery: '$99', backGlass: '$159', port: '$99' },
    { generation: 'iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max', screen: '$149 – $289', battery: '$99', backGlass: '$169', port: '$109' },
    { generation: 'iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max', screen: '$189 – $349', battery: '$119', backGlass: '$179', port: '$119' },
    { generation: 'iPhone 16 / 16 Plus / 16 Pro / 16 Pro Max', screen: '$229 – $389', battery: '$119', backGlass: '$199', port: '$129' },
  ];

  const faqs = [
    {
      q: 'How much does iPhone screen repair cost in Newcastle?',
      a: 'iPhone screen replacement at Mayfield Phone Repair starts from $89 for older LCD models (iPhone 11) and $129 to $199 for standard OLED flagships (iPhone 12 to 15). High-refresh Pro Max displays range from $249 to $389. Every screen repair includes full hardware labor, True Tone transfer, and our 90-day warranty.'
    },
    {
      q: 'What is the difference between original-grade and aftermarket iPhone screens?',
      a: 'Original-grade OLED screens offer factory color saturation, 1,000+ nits outdoor brightness, and identical touch sampling. High-grade aftermarket OLEDs provide a great budget-friendly option with slight variances in bezel thickness. We always explain both options upfront so you can choose what best fits your budget. Read our comprehensive guide on original vs aftermarket iPhone screens for a full breakdown.'
    },
    {
      q: 'Will Face ID and True Tone still work after a screen replacement?',
      a: 'Yes! We use specialized hardware display programmers to read the serial numbers from your original screen and rewrite them onto the replacement display. This preserves Apple True Tone color temperature. As long as your original front ear speaker sensor ribbon is undamaged, Face ID continues working flawlessly.'
    },
    {
      q: 'How do you replace cracked iPhone back glass without damaging the phone?',
      a: 'We use a high-precision cold-laser machine programmed with structural CAD outlines for each iPhone model. The laser selectively vaporizes the heavy industrial adhesive bonding the glass to the chassis, allowing safe removal without torch heat that could overheat the motherboard or lithium battery.'
    },
    {
      q: 'How long do iPhone repairs take at Mayfield Phone Repair?',
      a: 'Screen and battery replacements are typically completed in 25 to 35 minutes while you wait. Charging port replacements take 30 to 45 minutes, and back glass laser restorations take approximately 60 to 90 minutes.'
    },
    {
      q: 'Do you offer a warranty on iPhone repairs?',
      a: 'Yes, every iPhone repair includes our written 90-day parts and labor warranty. If you experience any touch digitizer glitch or manufacturing defect, we replace the component free of charge.'
    }
  ];

  const canonicalUrl = 'https://mayfieldphonerepair.com.au/iphone-repair-newcastle';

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
        'areaServed': ['Newcastle', 'Mayfield', 'Hamilton', 'Wallsend', 'Jesmond', 'Charlestown', 'Hunter Region']
      },
      {
        '@type': 'Service',
        'name': 'iPhone Repair Newcastle',
        'provider': { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
        'serviceType': 'Apple iPhone Screen & Battery Repair',
        'url': canonicalUrl,
        'description': 'Same-day iPhone repairs in Mayfield, Newcastle. Screen replacements, battery swaps, laser back glass, and charging ports for iPhone 11 through 16 Pro Max in ~30 minutes with 90-day warranty.',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'AUD',
          'lowPrice': '89',
          'highPrice': '389'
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
          { '@type': 'ListItem', 'position': 2, 'name': 'Apple Repair', 'item': 'https://mayfieldphonerepair.com.au/brand/apple' },
          { '@type': 'ListItem', 'position': 3, 'name': 'iPhone Repair Newcastle', 'item': canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <Helmet>
        <title>iPhone Repair Newcastle – Screens, Batteries & Ports | Mayfield</title>
        <meta 
          name="description" 
          content="Smashed iPhone screen or draining battery? Same-day iPhone repair in Mayfield, Newcastle for iPhone 11–16 Pro Max. 30-min turnaround, True Tone transfer & 90-day warranty." 
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="iPhone Repair Newcastle – Screens, Batteries & Ports | Mayfield Phone Repair" />
        <meta property="og:description" content="Fast, reliable iPhone repairs at 276 Maitland Rd, Mayfield. Screen replacement, battery swap, and laser back glass with 90-day warranty. Free parking at the back." />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-2 text-slate-300">/</span>
          <Link to="/brand/apple" className="hover:text-blue-600 transition-colors">Apple iPhone</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">iPhone Repair Newcastle</span>
        </nav>

        {/* Hero Section */}
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" /> Express iPhone Bench Service Newcastle
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
              iPhone Repair Newcastle
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Smashed display, depleted battery, or damaged charging port on your iPhone? Mayfield Phone Repair at 276 Maitland Rd, Mayfield delivers fast, dealer-grade iPhone repairs in Newcastle with ~30-minute turnarounds and no appointment needed. Walk straight in, enjoy easy rear parking via Havelock St, or contact our technicians for an instant quote.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={openBooking}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench className="w-5 h-5" /> Book An iPhone Repair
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
            <h3 className="font-bold text-slate-900">~30-Min Service</h3>
            <p className="text-xs text-slate-600">iPhone screens and battery replacements completed while you wait in our workshop.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900">90-Day Warranty</h3>
            <p className="text-xs text-slate-600">Written guarantee on touch responsiveness, OLED color accuracy, and all installed components.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Star className="w-6 h-6 text-amber-500" />
            <h3 className="font-bold text-slate-900">4.8★ 477+ Google Reviews</h3>
            <p className="text-xs text-slate-600">Newcastle's premier independent mobile repair lab, trusted across the Hunter Region.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900">Parking at the Back</h3>
            <p className="text-xs text-slate-600">Convenient location at 276 Maitland Rd, Mayfield with dedicated rear parking off Havelock St.</p>
          </div>
        </section>

        {/* Price Table by Model */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              iPhone Repair Pricing Newcastle (2026 Guide)
            </h2>
            <p className="text-slate-600">
              Honest, transparent bench pricing for Apple iPhone models. All prices include labor, dust seals, True Tone programming, and 90-day warranty.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="py-4 px-4">iPhone Generation</th>
                  <th className="py-4 px-4">Screen Replacement</th>
                  <th className="py-4 px-4">Battery Swap</th>
                  <th className="py-4 px-4">Laser Back Glass</th>
                  <th className="py-4 px-4">Charging Port</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {iphonePrices.map((row) => (
                  <tr key={row.generation} className="hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">{row.generation}</td>
                    <td className="py-4 px-4 font-bold text-blue-600">{row.screen}</td>
                    <td className="py-4 px-4 font-semibold text-slate-700">{row.battery}</td>
                    <td className="py-4 px-4 text-slate-600">{row.backGlass}</td>
                    <td className="py-4 px-4 text-slate-600">{row.port}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 italic">
            *Need multiple repairs done on the same iPhone (e.g. screen and battery)? We offer generous bundle discounts on combined service.
          </p>
        </section>

        {/* Aftermarket vs Original & Laser Back Glass Details */}
        <section className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold font-display text-slate-900">
              Original vs Aftermarket Screen Options
            </h2>
            <p className="text-slate-600 leading-relaxed">
              When repairing an iPhone in Newcastle, you shouldn't be forced into a one-size-fits-all replacement. At Mayfield Phone Repair, we stock both <strong>Premium Refurbished OEM OLEDs</strong> and <strong>High-Spec Aftermarket Hard/Soft OLEDs</strong>:
            </p>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Original-Grade OLED:</strong> Salvaged and recapped with new original glass. Matches Apple factory color saturation, 1,200+ nits peak brightness, and 100% True Tone fidelity.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Aftermarket High-Grade:</strong> Built with tier-1 third-party OLED wafers. Saves $40 to $80 while maintaining sharp contrast and responsive touch.</span>
              </li>
            </ul>
            <p className="text-slate-600 text-sm pt-2">
              Learn more in our guide: <Link to="/blog/original-vs-aftermarket-iphone-screen" className="text-blue-600 font-bold hover:underline">Original vs Aftermarket iPhone Screens Explained</Link>.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold font-display text-slate-900">
              Cold-Laser Machine Back Glass Removal
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Replacing cracked back glass on modern iPhones (iPhone 12 through 16 Pro Max) used to require heating the frame with a 400°C blowtorch and manually chiseling shards off—frequently piercing wireless charging coils or melting camera sensors.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At our Mayfield workshop, we use an automated, computer-calibrated <strong>cold-laser stripping machine</strong>. The laser selectively breaks the heavy epoxy bond beneath the shattered glass with zero heat transfer into the battery, logic board, or MagSafe magnets. You get a factory-clean rear glass replacement with perfect alignment.
            </p>
          </div>
        </section>

        {/* 3-Step Process */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">3 Simple Steps to Get Your iPhone Fixed</h2>
            <p className="text-slate-600">No appointments, no waiting weeks for insurance claims, and no data wipes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">1</div>
              <h3 className="font-bold text-slate-900 text-lg">Walk In or Call</h3>
              <p className="text-sm text-slate-600">Bring your iPhone to 276 Maitland Rd, Mayfield. We test the device on the spot for free and provide an exact fixed-price quote.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">2</div>
              <h3 className="font-bold text-slate-900 text-lg">30-Minute Bench Fix</h3>
              <p className="text-sm text-slate-600">Our technicians perform precision microscrew disassembly, transfer your True Tone data, install genuine-spec parts, and replace perimeter dust seals.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">3</div>
              <h3 className="font-bold text-slate-900 text-lg">90-Day Written Warranty</h3>
              <p className="text-sm text-slate-600">Test cameras, Face ID, and audio before paying. Walk away with peace of mind backed by our local Mayfield workshop guarantee.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Frequently Asked Questions: iPhone Repair</h2>
            <p className="text-slate-600">Common questions from iPhone owners visiting our Mayfield shop from Newcastle, Hamilton, and surrounding suburbs.</p>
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

        {/* NAP Block */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-blue-400">Visit Our Mayfield Workshop</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Mayfield Phone Repair</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Address:</strong> 276 Maitland Rd, Mayfield NSW 2304 (Parking at the back via Havelock St).<br />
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
                Directions in Google Maps &rarr;
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-center">
            <h3 className="text-xl font-bold font-display text-white">Get a Fixed Price iPhone Quote</h3>
            <p className="text-slate-300 text-sm">Tell us which iPhone model you have and what needs fixing. We'll give you a transparent price immediately.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quote"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Instant Online Quote &rarr;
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
