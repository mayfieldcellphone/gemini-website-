import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Wrench, MapPin, Phone, CheckCircle2, ChevronDown, Gamepad2, Zap, Flame, Disc } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function Ps5RepairNewcastlePage() {
  const { openBooking } = useUI();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const consolePrices = [
    { service: 'PS5 HDMI Port Replacement (OEM Spec)', price: '$189', turnaround: 'Same Day / 24h', warranty: '90-Day Warranty' },
    { service: 'PS5 Liquid Metal Thermal Service & Heatsink De-dust', price: '$120', turnaround: 'Same Day', warranty: '90-Day Warranty' },
    { service: 'PS5 Disc Drive Laser Lens & Mechanical Alignment', price: '$149', turnaround: 'Same Day / 24h', warranty: '90-Day Warranty' },
    { service: 'PS5 Power Supply Unit (PSU) / No Power Diagnostic', price: '$169 – $220', turnaround: '24–48 Hours', warranty: '90-Day Warranty' },
    { service: 'DualSense Controller Stick Drift (Hall Effect Magnetic Upgrade)', price: '$69', turnaround: 'Same Day', warranty: '90-Day Warranty' },
    { service: 'Xbox Series X / Series S HDMI Port Replacement', price: '$189', turnaround: 'Same Day / 24h', warranty: '90-Day Warranty' },
  ];

  const faqs = [
    {
      q: 'How much does a PS5 HDMI port repair cost in Newcastle?',
      a: 'PS5 HDMI port replacement costs $189 at Mayfield Phone Repair. We desolder the sheared connector using precision hot-air micro-soldering stations and install a reinforced, original-specification HDMI 2.1 port capable of full 4K 120Hz and HDR output. All labor and our 90-day warranty are included.'
    },
    {
      q: 'Why does my PS5 turn off after 15 to 30 minutes of gaming?',
      a: 'This is a classic symptom of thermal overheating. The PS5 uses liquid metal thermal compound over the AMD APU processor. Over 2+ years of use, liquid metal can dry, oxidize, or pool unevenly, while dust builds up like felt across internal cooling fins. We completely disassemble the console, chemically deoxidize the processor heatsink, repour fresh thermal compound, and restore silent cooling.'
    },
    {
      q: 'Can you fix DualSense controller stick drift permanently?',
      a: 'Yes! Standard Sony DualSense controllers use carbon-track potentiometers that wear out from physical friction. We can solder in upgraded Hall-Effect magnetic joystick modules. Hall-effect sensors use magnetic fields instead of physical contact, permanently eliminating stick drift for smoother, more precise aiming.'
    },
    {
      q: 'Do you also repair Xbox Series X and Nintendo Switch HDMI ports?',
      a: 'Yes. We repair HDMI ports, damaged USB-C charging ports, and power management ICs for Xbox Series X, Xbox Series S, and Nintendo Switch OLED models at our Mayfield workshop.'
    },
    {
      q: 'How long does a console repair take?',
      a: 'Most HDMI port replacements and thermal cleanings are completed same-day or within 24 hours. Because we work locally in Mayfield, you avoid the 2 to 4 week shipping delays common with big-box service depots.'
    },
    {
      q: 'Do I need to bring my power cables or controllers?',
      a: 'Just bring your console unit itself! We have high-end test monitors, genuine Sony power cables, and test controllers at our bench.'
    }
  ];

  const canonicalUrl = 'https://mayfieldphonerepair.com.au/ps5-repair-newcastle';

  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ElectronicsStore'],
        '@id': 'https://mayfieldphonerepair.com.au/#organization',
        'name': 'Mayfield Phone Repair - Gaming Console Division',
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
        'name': 'PS5 Repair Newcastle',
        'provider': { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
        'serviceType': 'PlayStation & Xbox Console Hardware Repair',
        'url': canonicalUrl,
        'description': 'Specialist PS5 HDMI port repairs, liquid metal thermal restoration, and DualSense controller stick drift fixes in Newcastle. Fast local turnaround with 90-day warranty.',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'AUD',
          'lowPrice': '69',
          'highPrice': '220'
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
          { '@type': 'ListItem', 'position': 2, 'name': 'Gaming Console Repair', 'item': 'https://mayfieldphonerepair.com.au/service/gaming-console-repair' },
          { '@type': 'ListItem', 'position': 3, 'name': 'PS5 Repair Newcastle', 'item': canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <Helmet>
        <title>PS5 Repair Newcastle – HDMI Port, Overheating & Controllers | Mayfield</title>
        <meta 
          name="description" 
          content="PS5 no picture or loud fan? Fast PS5 HDMI port repair ($189), liquid metal thermal clean & DualSense stick drift fixes in Newcastle. Walk-in Mayfield, 90-day warranty." 
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="PS5 Repair Newcastle – HDMI Port, Overheating & Controller Repairs" />
        <meta property="og:description" content="Local PS5 console repairs at 276 Maitland Rd, Mayfield. HDMI port replacement, liquid metal cleaning & Xbox Series X repairs with 90-day warranty." />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-2 text-slate-300">/</span>
          <Link to="/service/gaming-console-repair" className="hover:text-blue-600 transition-colors">Gaming Consoles</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">PS5 Repair Newcastle</span>
        </nav>

        {/* Hero Section */}
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold uppercase tracking-wider">
              <Gamepad2 className="w-3.5 h-3.5" /> Newcastle Console Hardware Lab
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
              PS5 Repair Newcastle – HDMI Port, Overheating & Controller Repairs
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              White light of death, loose HDMI cable, loud fan noise, or stick drift on your PlayStation 5? Mayfield Phone Repair at 276 Maitland Rd, Mayfield provides expert microscopic soldering and thermal restoration for PS5 consoles, Xbox Series X, and DualSense controllers in Newcastle. Skip the 3-week wait to ship your console to Sydney—bring it straight to our diagnostic bench.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={openBooking}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench className="w-5 h-5" /> Book A Console Repair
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

        {/* Why Us Bullets */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-slate-900">Fast Local Turnaround</h3>
            <p className="text-xs text-slate-600">Same-day or 24-hour console turnaround. No shipping away to interstate service centres.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900">90-Day Hardware Warranty</h3>
            <p className="text-xs text-slate-600">Every replacement HDMI port, power supply, and thermal repaste is backed by our full warranty.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Star className="w-6 h-6 text-amber-500" />
            <h3 className="font-bold text-slate-900">4.8★ from 477+ Reviews</h3>
            <p className="text-xs text-slate-600">Trusted by gamers across Newcastle, Lake Macquarie, and Maitland for precision hardware repairs.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900">Easy Rear Parking</h3>
            <p className="text-xs text-slate-600">276 Maitland Rd, Mayfield. Dedicated parking behind the store makes dropping off consoles hassle-free.</p>
          </div>
        </section>

        {/* Price Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              PS5 & Console Repair Prices in Newcastle (2026)
            </h2>
            <p className="text-slate-600">
              Clear, transparent bench pricing for Sony PlayStation 5 and Microsoft Xbox Series hardware repairs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="py-4 px-4">Repair Service</th>
                  <th className="py-4 px-4">Fixed Cost (AUD)</th>
                  <th className="py-4 px-4">Turnaround Time</th>
                  <th className="py-4 px-4">Warranty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {consolePrices.map((row) => (
                  <tr key={row.service} className="hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">{row.service}</td>
                    <td className="py-4 px-4 font-bold text-blue-600 text-base">{row.price}</td>
                    <td className="py-4 px-4 text-slate-600">{row.turnaround}</td>
                    <td className="py-4 px-4 text-emerald-700 font-semibold">{row.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Deep Explanations: HDMI, Overheating & Controllers */}
        <section className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <Zap className="w-8 h-8 text-blue-600" />
            <h2 className="text-xl font-bold font-display text-slate-900">PS5 HDMI Port Replacement</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Tripping over an HDMI cable or shoving the console into an entertainment unit often shears delicate internal copper pins off the motherboard. If your PS5 powers on with a solid white light but your TV shows "No Signal", the HDMI port needs replacement.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We desolder the damaged connector under stereoscopic microscopes, reconstruct any torn copper PCB traces, and solder a reinforced OEM HDMI 2.1 connector to restore full 4K 120Hz high-refresh output.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <Flame className="w-8 h-8 text-amber-500" />
            <h2 className="text-xl font-bold font-display text-slate-900">Overheating & Liquid Metal</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Unlike consoles that use standard silicone paste, the PS5 relies on liquid gallium metal between the APU chip and the nickel-plated copper heatsink. Standing the console vertically over years can cause the liquid metal to pool, creating a hot dry spot.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We completely strip the console down, safely remove oxidized residue, resurface the thermal contact plane, repour fresh thermal liquid, and wash internal fan vents so your console runs silent and cold.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <Gamepad2 className="w-8 h-8 text-purple-600" />
            <h2 className="text-xl font-bold font-display text-slate-900">DualSense Hall-Effect Joysticks</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Stick drift ruins competitive gaming. Instead of spending $110 on a brand-new controller that will drift again in 6 months, bring your controller to Mayfield Phone Repair.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We can desolder the worn factory potentiometers and install <strong>Hall-Effect magnetic joysticks</strong> for $69. Magnetic sensors never make physical contact, eliminating drift forever with smoother circularity and center deadzones.
            </p>
          </div>
        </section>

        {/* Secondary Section: Xbox Series X & Nintendo Switch */}
        <section className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-emerald-900/40 space-y-4">
          <div className="flex items-center gap-3">
            <Gamepad2 className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold font-display">Xbox Series X & Nintendo Switch Repairs</h2>
          </div>
          <p className="text-slate-300 leading-relaxed max-w-3xl">
            We don't just fix Sony consoles. We also provide express HDMI port replacements for <strong>Xbox Series X</strong> ($189) and <strong>Xbox Series S</strong> ($189), fix Nintendo Switch USB-C charging ports, repair power management ICs (M92T36), and replace damaged Switch OLED screens at our Mayfield workshop.
          </p>
          <div className="pt-2">
            <Link
              to="/service/gaming-console-repair"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-sm"
            >
              Explore All Gaming Console Services &rarr;
            </Link>
          </div>
        </section>

        {/* 3-Step Process */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Our 3-Step Console Repair Process</h2>
            <p className="text-slate-600">Fast local bench repairs with zero risk to your saved games or digital accounts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">1</div>
              <h3 className="font-bold text-slate-900 text-lg">Drop Off Console</h3>
              <p className="text-sm text-slate-600">Bring your PS5 or Xbox to 276 Maitland Rd, Mayfield. Free parking at the back makes carrying consoles easy.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">2</div>
              <h3 className="font-bold text-slate-900 text-lg">Bench Micro-Soldering</h3>
              <p className="text-sm text-slate-600">Our technician cleans the motherboard, replaces the HDMI port or repours liquid metal, and runs benchmark stress tests under load.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold font-display flex items-center justify-center text-lg">3</div>
              <h3 className="font-bold text-slate-900 text-lg">Pickup with 90-Day Warranty</h3>
              <p className="text-sm text-slate-600">Pick up your console running silent and cool, backed by our 90-day parts and labor warranty.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Frequently Asked Questions: Console Repairs</h2>
            <p className="text-slate-600">Common questions about PS5, Xbox, and controller repairs in Newcastle.</p>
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
            <span className="text-xs uppercase tracking-widest font-bold text-blue-400">Visit Our Workshop</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Mayfield Phone Repair</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Address:</strong> 276 Maitland Rd, Mayfield NSW 2304 (Free parking behind store via Havelock St).<br />
              <strong>Phone:</strong> <a href="tel:0240491735" className="text-blue-400 hover:underline">(02) 4049 1735</a> | <strong>WhatsApp:</strong> 0431 618 100<br />
              <strong>Email:</strong> mayfieldphonerepair@gmail.com
            </p>
            <div className="text-slate-400 text-xs space-y-1">
              <p><strong>Opening Hours:</strong></p>
              <p>Mon–Fri: 9:00 AM – 5:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <p>Sunday: 10:00 AM – 2:00 PM (Open 7 Days)</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 text-center">
            <h3 className="text-xl font-bold font-display text-white">Get a Console Repair Quote</h3>
            <p className="text-slate-300 text-sm">Tell us your console model and symptoms. We'll diagnose the issue and provide a flat-rate quote.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quote"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Get a Quote Online &rarr;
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
