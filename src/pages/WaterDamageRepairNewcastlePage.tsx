import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Wrench, MapPin, Phone, CheckCircle2, ChevronDown, Droplets, AlertOctagon, Flame, HardDrive } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function WaterDamageRepairNewcastlePage() {
  const { openBooking } = useUI();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const waterPrices = [
    { service: 'Emergency Teardown & Ultrasonic Chemical Bath', price: '$89', details: 'Full disassembly, mineral strip & stereoscopic inspection', policy: 'Credited to repair' },
    { service: 'Power Rail & Component Solder Repair', price: '$149', details: 'Replacement of shorted SMD capacitors, diodes & filters', policy: 'No Fix, No Fee' },
    { service: 'Advanced Logic Board Data Recovery', price: '$199 – $299', details: 'Board sandwich split, NAND chip jumper wire & encrypted data rescue', policy: 'No Data, No Fee' },
    { service: 'Screen & Battery Assembly Post-Liquid Damage', price: 'Model Specific', details: 'Fresh OEM-grade display and 0-cycle battery installation', policy: '90-Day Warranty' },
  ];

  const faqs = [
    {
      q: 'Does putting a wet phone in dry rice actually work?',
      a: 'No! Putting a wet phone in rice is a persistent urban myth that does more harm than good. Rice does not draw moisture out from inside sealed smartphone enclosures. Worse, dry rice introduces fine starch dust and grains into open charging ports and speaker grilles, creating a sticky, conductive paste that accelerates copper trace corrosion. Always bring the wet device directly to a professional workshop with ultrasonic chemical baths.'
    },
    {
      q: 'What is your "No Fix, No Fee" policy on water damage?',
      a: 'If your smartphone has suffered fatal catastrophic liquid damage where the core motherboard cannot be restored and your critical data cannot be recovered, you will not be charged for any replacement parts. We believe you should only pay for successful, working solutions.'
    },
    {
      q: 'Can you recover my photos if my water-damaged phone will not turn on?',
      a: 'Yes. At Mayfield Phone Repair, we specialize in component-level micro-soldering. Even if the display, cameras, and housing are completely destroyed by ocean salt water, we can bypass blown power management circuits on the motherboard to temporarily boot the CPU and NAND storage chip, creating an encrypted backup of your irreplaceable family photos and contacts.'
    },
    {
      q: 'What should I do immediately after dropping my phone in liquid?',
      a: '1) Turn it OFF immediately if still on; 2) Do NOT try to charge it or plug any cable in; 3) Do NOT shake it (this pushes water deeper into the camera and speaker modules); 4) Pat the exterior dry with a towel; 5) Remove the SIM tray; 6) Bring it straight to our Mayfield workshop at 276 Maitland Rd.'
    },
    {
      q: 'Is salt water worse than fresh water?',
      a: 'Yes, significantly worse. Ocean water (like at Merewether, Bar Beach, or Nobbys) contains dense sodium chloride minerals. Salt conducts electricity rapidly, causing instant short circuits, and leaves aggressive salt crystals that eat through copper PCB traces within 12 to 24 hours. Salt water emergencies require immediate chemical decontamination in our ultrasonic baths.'
    },
    {
      q: 'Do you offer a warranty on water-damaged repairs?',
      a: 'Yes. All replaced hardware components (new screens, fresh batteries, new charging ports) carry our standard 90-day parts and labor warranty.'
    }
  ];

  const canonicalUrl = 'https://mayfieldphonerepair.com.au/water-damage-phone-repair-newcastle';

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
        'areaServed': ['Newcastle', 'Mayfield', 'Merewether', 'Bar Beach', 'Hamilton', 'Hunter Region']
      },
      {
        '@type': 'Service',
        'name': 'Water Damage Phone Repair Newcastle – No Fix, No Fee',
        'provider': { '@id': 'https://mayfieldphonerepair.com.au/#organization' },
        'serviceType': 'Liquid Damage Diagnostic & Motherboard Micro-Soldering',
        'url': canonicalUrl,
        'description': 'Emergency water damage repair in Newcastle. Ultrasonic chemical cleaning, board-level soldering and data rescue for iPhone, Samsung & Pixel. No Fix, No Fee policy with 90-day warranty.',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'AUD',
          'lowPrice': '89',
          'highPrice': '299'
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
          { '@type': 'ListItem', 'position': 2, 'name': 'Water Damage Services', 'item': 'https://mayfieldphonerepair.com.au/service/water-damage' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Water Damage Repair Newcastle', 'item': canonicalUrl }
        ]
      }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <Helmet>
        <title>Water Damage Phone Repair Newcastle – No Fix, No Fee | Mayfield</title>
        <meta 
          name="description" 
          content="Dropped phone in water or ocean? Urgent ultrasonic chemical cleaning & motherboard data recovery in Newcastle. No Fix, No Fee policy. Walk in at 276 Maitland Rd." 
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Water Damage Phone Repair Newcastle – No Fix, No Fee" />
        <meta property="og:description" content="Emergency water damage restoration at 276 Maitland Rd, Mayfield. Ultrasonic cleaning, micro-soldering & data recovery. No Fix, No Fee guarantee." />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="mx-2 text-slate-300">/</span>
          <Link to="/service/water-damage" className="hover:text-blue-600 transition-colors">Water Damage</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">Water Damage Phone Repair Newcastle</span>
        </nav>

        {/* Hero Section */}
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-bold uppercase tracking-wider">
              <Droplets className="w-3.5 h-3.5" /> Emergency Liquid Restoration Lab
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
              Water Damage Phone Repair Newcastle – No Fix, No Fee
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Dropped your phone in the bath, pool, ocean, or washing machine? Mayfield Phone Repair provides urgent ultrasonic chemical cleaning and component micro-soldering at 276 Maitland Rd, Mayfield with our transparent "No Fix, No Fee" policy. Don't let mineral corrosion destroy your logic board or wipe out your family photos. Walk straight in today.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={openBooking}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench className="w-5 h-5" /> Urgent Water Damage Booking
              </button>
              <a
                href="tel:0240491735"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-cyan-400" /> Call (02) 4049 1735
              </a>
            </div>
          </div>
        </header>

        {/* CRITICAL FIRST HOUR CHECKLIST */}
        <section className="bg-red-500/10 border-2 border-red-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-600 text-white rounded-2xl shrink-0">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                What to Do in the First Hour (Crucial First Aid)
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                How you handle a liquid-damaged smartphone in the first 60 minutes dictates whether your motherboard can be saved.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-800 pt-1">
                <div className="space-y-1">
                  <p className="font-bold text-red-700 flex items-center gap-1.5">
                    <Flame className="w-4 h-4" /> 1. Power Off Immediately
                  </p>
                  <p className="text-xs text-slate-600">Do not touch buttons, check emails, or test functionality. Cut the power circuit right away.</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-red-700 flex items-center gap-1.5">
                    <Flame className="w-4 h-4" /> 2. Do NOT Put in Rice
                  </p>
                  <p className="text-xs text-slate-600">Rice does not absorb internal moisture and deposits starch dust into ports, forming sticky conductive paste.</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-red-700 flex items-center gap-1.5">
                    <Flame className="w-4 h-4" /> 3. Do NOT Plug in Charger
                  </p>
                  <p className="text-xs text-slate-600">Sending 5V to 20V of current across bridged water droplets causes instant fatal short circuits.</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> 4. Rush to 276 Maitland Rd
                  </p>
                  <p className="text-xs text-slate-600">Remove the SIM tray, pat dry, and bring it straight to our Mayfield workshop for urgent teardown.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us Bullets */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-slate-900">Urgent Lab Priority</h3>
            <p className="text-xs text-slate-600">Liquid damage jobs go straight onto the bench for immediate teardown and battery disconnect.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900">No Fix, No Fee</h3>
            <p className="text-xs text-slate-600">If your device motherboard is completely unrecoverable, you do not pay for parts.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <HardDrive className="w-6 h-6 text-cyan-600" />
            <h3 className="font-bold text-slate-900">Data Recovery Specialists</h3>
            <p className="text-xs text-slate-600">We prioritize rescuing irreplaceable photos, family memories, contacts, and WhatsApp chats.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900">Parking at the Back</h3>
            <p className="text-xs text-slate-600">276 Maitland Rd, Mayfield. Dedicated free rear parking via Havelock St.</p>
          </div>
        </section>

        {/* Pricing & Process Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Water Damage Diagnostic & Recovery Pricing
            </h2>
            <p className="text-slate-600">
              Transparent tier-based pricing for clinical electronic decontamination and logic board micro-soldering.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="py-4 px-4">Service Scope</th>
                  <th className="py-4 px-4">Cost (AUD)</th>
                  <th className="py-4 px-4">Technical Details</th>
                  <th className="py-4 px-4">Policy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {waterPrices.map((row) => (
                  <tr key={row.service} className="hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">{row.service}</td>
                    <td className="py-4 px-4 font-bold text-cyan-600 text-base">{row.price}</td>
                    <td className="py-4 px-4 text-slate-600">{row.details}</td>
                    <td className="py-4 px-4 text-emerald-700 font-semibold">{row.policy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Clinical Restoration Process Explained */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Our 4-Stage Clinical Restoration Protocol
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Drying a wet phone on a radiator or in rice leaves conductive mineral salts behind. As soon as power flows, those minerals cause electrolysis that dissolves copper traces. At our Mayfield lab, we follow clinical restoration standards:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-lg">1. Immediate Teardown & Power Isolation</h3>
              <p className="text-sm text-slate-600">We isolate the lithium battery connector within minutes of arrival, terminating active short-circuit corrosion pathways.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-lg">2. Ultrasonic Chemical Bath</h3>
              <p className="text-sm text-slate-600">The bare logic board is submerged in industrial 99.9% electronic solvent vibrating at 40kHz, lifting trapped minerals from underneath BGA chips.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-lg">3. Stereoscopic Micro-Inspection</h3>
              <p className="text-sm text-slate-600">We inspect primary power rails under 45x magnification, locating blown filtering capacitors and burned surface-mount resistors.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-lg">4. Precision Solder Rebuild & Data Rescue</h3>
              <p className="text-sm text-slate-600">Our technicians micro-solder jumper wires and replace shorted ICs to restore boot capability and secure your files.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-display text-slate-900">Frequently Asked Questions: Water Damage</h2>
            <p className="text-slate-600">Important guidance for water damage emergencies across Newcastle.</p>
          </div>

          <div className="divide-y divide-slate-200">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-900 hover:text-cyan-600 transition-colors py-2"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-cyan-600' : 'text-slate-400'}`} />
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
            <span className="text-xs uppercase tracking-widest font-bold text-cyan-400">Emergency Walk-In Lab</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Mayfield Phone Repair</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong>Address:</strong> 276 Maitland Rd, Mayfield NSW 2304 (Free parking behind store via Havelock St).<br />
              <strong>Phone:</strong> <a href="tel:0240491735" className="text-cyan-400 hover:underline">(02) 4049 1735</a> | <strong>WhatsApp:</strong> 0431 618 100<br />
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
            <h3 className="text-xl font-bold font-display text-white">Have a Wet Phone Right Now?</h3>
            <p className="text-slate-300 text-sm">Don't wait for corrosion to set in. Bring your device to our Mayfield lab immediately or call our technician for first-aid advice.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/quote"
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Request Priority Diagnosis &rarr;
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
