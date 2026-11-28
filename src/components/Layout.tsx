import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Smartphone, Phone, Menu, X, Facebook, Instagram, Twitter, Linkedin, Youtube, MessageSquare, MapPin, Clock, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { suburbs } from '../data/suburbs';
import { OpeningStatus } from './OpeningStatus';
import { useUI } from '../contexts/UIContext';

const BookingModal = lazy(() => import('./BookingModal'));

const socialLinks = [
  { name: 'Facebook', url: 'https://www.facebook.com/mayfieldcellphonerepairs', icon: <Facebook className="w-5 h-5" /> },
  { name: 'Instagram', url: 'https://www.instagram.com/mayfieldcellphonerepairs/', icon: <Instagram className="w-5 h-5" /> },
  { name: 'Twitter', url: 'https://twitter.com/Mayfiel32990272', icon: <Twitter className="w-5 h-5" /> },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/mayfield-cell-phone-repairs/', icon: <Linkedin className="w-5 h-5" /> },
  { name: 'YouTube', url: 'https://www.youtube.com/@mayfieldcellphonerepairs', icon: <Youtube className="w-5 h-5" /> },
  { 
    name: 'Pinterest', 
    url: 'https://www.pinterest.com/mayfieldcellphonerepairs0496', 
    icon: <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z"/></svg> 
  },
  { 
    name: 'TikTok', 
    url: 'https://www.tiktok.com/@mayfield.cell.pho', 
    icon: <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.25-.12 2.52-.61 3.69-.73 1.75-2.22 3.16-4.04 3.73-1.89.58-4.03.49-5.83-.41-1.65-.83-2.3-3.41-4.07-.46-1.64-.32-3.46.36-5.01.69-1.55 2.05-2.74 3.66-3.23 1.56-.47 3.29-.36 4.79.24V14.1c-1.08-.24-2.24-.1-3.21.36-.88.42-1.57 1.17-1.86 2.09-.28.91-.21 1.94.19 2.8.44.95 1.34 1.66 2.35 1.92s2.17.06 3.06-.35c1.03-.48 1.77-1.42 2.06-2.52.17-.67.24-1.37.24-2.06V.02z"/></svg> 
  }
];

export default function Layout({ children }: { children?: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isBookingModalOpen, openBooking, closeBooking } = useUI();
  const [isSeoDirOpen, setIsSeoDirOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Scroll to top on route change if no hash is present
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // Use requestAnimationFrame for smoother performance on hash scroll
      requestAnimationFrame(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Auto-open booking modal if parameters exist
    const params = new URLSearchParams(window.location.search);
    if (params.get('booking') === 'true' || params.get('book') === 'true' || params.get('service')) {
      openBooking();
    }
  }, [pathname, hash, openBooking]);

  const getCanonicalUrl = (path: string) => {
    let clean = path.toLowerCase().trim();
    if (clean.endsWith('/') && clean !== '/') {
      clean = clean.slice(0, -1);
    }
    if (clean === '/' || clean === '/index.html' || clean === '/index.htm') {
      return 'https://mayfieldphonerepair.com.au';
    }
    return `https://mayfieldphonerepair.com.au${clean}`;
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col scroll-smooth">
      <Helmet>
        <link rel="canonical" href={getCanonicalUrl(pathname)} />
        <meta property="og:url" content={getCanonicalUrl(pathname)} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_AU" />
        <meta property="og:site_name" content="Mayfield Phone Repair" />
        <meta property="og:image" content="https://mayfieldphonerepair.com.au/logo.png" />
        <meta property="og:image:alt" content="Mayfield Phone Repair Logo" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:domain" content="mayfieldphonerepair.com.au" />
        <meta name="twitter:url" content={getCanonicalUrl(pathname)} />
        <meta name="twitter:site" content="@Mayfiel32990272" />
        <meta name="twitter:creator" content="@Mayfiel32990272" />
        <meta name="twitter:image" content="https://mayfieldphonerepair.com.au/logo.png" />
        <meta name="twitter:image:alt" content="Mayfield Phone Repair Logo" />
        {pathname !== '/' && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "MobilePhoneRepairShop"],
              "name": "Mayfield Phone Repair",
              "image": "https://mayfieldphonerepair.com.au/logo.png",
              "@id": "https://mayfieldphonerepair.com.au/#organization",
              "url": "https://mayfieldphonerepair.com.au/",
              "telephone": "+61240491735",
              "email": "mayfieldphonerepair@gmail.com",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "276 Maitland Rd",
                "addressLocality": "Mayfield",
                "addressRegion": "NSW",
                "postalCode": "2304",
                "addressCountry": "AU"
              },
              "areaServed": ["Mayfield", "Newcastle", "Hamilton", "Wallsend", "Jesmond", "Lambton", "Kotara", "Charlestown", "Maitland", "Cardiff", "Hunter Region"],
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -32.8988,
                "longitude": 151.7345
              },
              "hasMap": "https://maps.google.com/?q=276+Maitland+Rd+Mayfield+NSW+2304",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "477",
                "bestRating": "5",
                "worstRating": "1"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "17:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "10:00",
                  "closes": "16:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Sunday",
                  "opens": "10:00",
                  "closes": "14:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/mayfieldcellphonerepairs/",
                "https://www.instagram.com/mayfieldcellphonerepairs/",
                "https://www.pinterest.com/mayfieldcellphonerepairs0496",
                "https://twitter.com/Mayfiel32990272",
                "https://www.linkedin.com/company/mayfield-cell-phone-repairs/",
                "https://www.youtube.com/@mayfieldcellphonerepairs",
                "https://www.tiktok.com/@mayfield.cell.pho"
              ]
            })}
          </script>
        )}
        {pathname !== '/' && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": pathname.split('/').filter(Boolean).reduce((acc: any[], curr, idx, arr) => {
                const url = `/${arr.slice(0, idx + 1).join('/')}`;
                acc.push({
                  "@type": "ListItem",
                  "position": idx + 2,
                  "name": curr.charAt(0).toUpperCase() + curr.slice(1).replace(/-/g, ' '),
                  "item": `https://mayfieldphonerepair.com.au${url}`
                });
                return acc;
              }, [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://mayfieldphonerepair.com.au"
                }
              ])
            })}
          </script>
        )}
      </Helmet>
      {/* Top Utility Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-slate-200 py-2.5 px-6 md:px-12 text-xs font-medium flex flex-col lg:flex-row justify-between items-center gap-3 relative z-50 border-b border-white/5 transition-all">
        <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-2">
          <a 
            href="https://maps.google.com/?q=Mayfield+Cell+Phone+Repairs,+276+Maitland+Rd,+Mayfield+NSW+2304" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 hover:text-white transition-colors duration-200 group"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform duration-200 shrink-0" />
            <span className="tracking-wide">276 Maitland Rd, Mayfield, NSW, 2304</span>
          </a>
          <div className="hidden sm:block w-px h-4 bg-slate-800"></div>
          <div className="flex items-center gap-2">
            <OpeningStatus compact />
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
          <a href="tel:0240491735" className="flex items-center gap-1.5 hover:text-white transition group">
            <Phone className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-12 transition-transform duration-200" />
            <span className="tracking-wide">02 4049 1735</span>
          </a>
          <div className="w-px h-4 bg-slate-800"></div>
          <a href="sms:+61485002786" className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/20 px-3.5 py-1 rounded-full text-emerald-400 hover:bg-emerald-500/20 transition-all duration-200 group">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="font-semibold tracking-wide text-xs">Text/SMS: 0485 002 786</span>
          </a>
          <div className="hidden xl:flex items-center gap-3.5 border-l border-slate-800 pl-6 ml-2">
            {socialLinks.slice(0, 4).map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors duration-200" aria-label={link.name}>
                {React.cloneElement(link.icon as React.ReactElement<any>, { className: 'w-4 h-4' })}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <nav id="main-navigation" className="h-20 bg-white/95 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 md:px-12 sticky top-0 z-[60] shadow-[0_2px_15px_-4px_rgba(0,0,0,0.03)] transition-all">
        <Link to="/" className="flex items-center shrink-0 group" onClick={closeMenu}>
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 flex items-center font-display">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent hover:opacity-90 transition-opacity">Mayfield</span>
            <div className="flex items-center justify-center mx-1.5 sm:mx-2 w-7.5 h-7.5 sm:w-8.5 sm:h-8.5 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-500/20 group-hover:rotate-6 transition-transform duration-300">
              <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" strokeWidth={2.5} />
            </div>
            <span className="text-slate-900 group-hover:text-blue-600 transition-colors duration-200">Repair</span>
          </span>
        </Link>
        
        {/* Desktop Nav Tabs */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600 flex-1 justify-center ml-8 font-sans">
          <Link to="/" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link to="/#brands" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Brands
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link to="/#services" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link to="/blog" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Blog
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link to="/#why-us" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Why Choose Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link to="/#contact" className="relative hover:text-blue-600 transition-colors duration-200 py-1.5 px-0.5 group">
            Location
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <button 
            onClick={openBooking}
            className="cursor-pointer relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white px-7 py-3 rounded-xl font-bold uppercase tracking-wider text-[10px] shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Book a Repair
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden sticky top-20 z-[55] shadow-lg"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              <Link to="/" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Home</Link>
              <Link to="/#brands" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Brands</Link>
              <Link to="/#services" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Services</Link>
              <Link to="/blog" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Blog</Link>
              <Link to="/#why-us" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Why Choose Us</Link>
              <Link to="/#contact" onClick={closeMenu} className="text-slate-700 font-semibold hover:text-blue-600 text-base py-1">Location & Contact</Link>
              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
                <Link to="/second-hand-phones" onClick={closeMenu} className="text-slate-600 hover:text-blue-600 text-sm font-medium">Shop Phones</Link>
                <Link to="/accessories" onClick={closeMenu} className="text-slate-600 hover:text-blue-600 text-sm font-medium">Accessories</Link>
                <Link to="/corporate-repairs" onClick={closeMenu} className="text-slate-600 hover:text-blue-600 text-sm font-medium">Corporate Repairs</Link>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a href="tel:0240491735" className="flex items-center justify-center gap-2 text-blue-600 bg-blue-50/50 hover:bg-blue-50 py-3 rounded-xl font-bold text-sm transition-colors border border-blue-100/50">
                  <Phone className="w-4 h-4" />
                  <span>Call: 02 4049 1735</span>
                </a>
                <button 
                  onClick={() => { openBooking(); closeMenu(); }}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/15 text-sm hover:shadow-xl transition-all"
                >
                  Book Online Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col">
        {children || <Outlet />}
      </main>

      <Suspense fallback={null}>
        {isBookingModalOpen && <BookingModal isOpen={isBookingModalOpen} onClose={closeBooking} />}
      </Suspense>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center gap-3 shadow-[0_-8px_25px_-5px_rgba(0,0,0,0.08)]">
        <a
          href="tel:0240491735"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs uppercase tracking-wider transition-colors"
        >
          <Phone className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Call (02) 4049 1735</span>
        </a>
        <button
          onClick={openBooking}
          className="flex-1 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-600/25 transition-colors"
        >
          Book / Free Quote
        </button>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-56 lg:bottom-52 right-6 z-40 bg-white text-slate-900 w-12 h-12 lg:w-14 lg:h-14 rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border border-slate-200 group"
            aria-label="Scroll to Top"
            id="scroll-to-top-button"
          >
            <ArrowUp className="w-5 h-5 lg:w-6 lg:h-6 group-hover:-translate-y-1 transition-transform" strokeWidth={3} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modern Footer */}
      <footer className="bg-slate-950 pt-32 pb-28 lg:pb-12 px-6 md:px-12 text-slate-500 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 mb-24 relative z-10">
          <div className="lg:col-span-5 space-y-10">
            <Link to="/" className="inline-flex items-center group">
              <span className="text-2xl font-black tracking-tight text-white flex items-center font-display">
                Mayfield
                <div className="flex items-center justify-center mx-3 w-9 h-9 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-600/20 group-hover:-rotate-6 transition-transform">
                  <Smartphone className="w-5 h-5" strokeWidth={3} />
                </div>
                Repair
              </span>
            </Link>
            <p className="text-lg leading-relaxed text-slate-400 font-medium max-w-sm">
              The premier destination for certified mobile diagnostics and precision hardware restoration in Mayfield.
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm hover:shadow-blue-600/20 hover:-translate-y-1"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-7 grid sm:grid-cols-4 gap-12">
             <div className="space-y-8">
               <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] font-display">Service Areas</h4>
               <ul className="space-y-4 text-sm font-medium">
                 <li><Link to="/phone-repair/newcastle" className="hover:text-blue-400 transition-colors">Newcastle</Link></li>
                 <li><Link to="/phone-repair/mayfield" className="hover:text-blue-400 transition-colors">Mayfield</Link></li>
                 <li><Link to="/phone-repair/waratah" className="hover:text-blue-400 transition-colors">Waratah</Link></li>
                 <li><Link to="/phone-repair/hamilton" className="hover:text-blue-400 transition-colors">Hamilton</Link></li>
                 <li><Link to="/phone-repair/wallsend" className="hover:text-blue-400 transition-colors">Wallsend</Link></li>
                 <li><Link to="/phone-repair/jesmond" className="hover:text-blue-400 transition-colors">Jesmond</Link></li>
               </ul>
             </div>
             <div className="space-y-8">
               <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] font-display">Specialist Pages</h4>
               <ul className="space-y-4 text-sm font-medium">
                 <li><Link to="/second-hand-phones" className="hover:text-blue-400 transition-colors">Buy Refurbished</Link></li>
                 <li><Link to="/accessories" className="hover:text-blue-400 transition-colors">Accessories</Link></li>
                 <li><Link to="/corporate-repairs" className="hover:text-blue-400 transition-colors">B2B Repairs</Link></li>
                 <li><Link to="/after-hours" className="hover:text-emerald-400 transition-colors font-bold">After Hours</Link></li>
                 <li><Link to="/#services" className="hover:text-blue-400 transition-colors">All Services</Link></li>
               </ul>
             </div>
             <div className="space-y-8">
               <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] font-display">Quick Links</h4>
               <ul className="space-y-4 text-sm font-medium">
                 <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                 <li><Link to="/repair-guides" className="hover:text-blue-400 transition-colors">Repair Guides & FAQ</Link></li>
                 <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Repair Blog</Link></li>
                 <li className="hidden md:block"><Link to="/about-us" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                 <li><Link to="/#contact" className="hover:text-blue-400 transition-colors">Location</Link></li>
                 <li><Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy</Link></li>
                  <li>
                    <a 
                      href="https://selfrepairkit.com.au" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-blue-400 transition-colors"
                    >
                      DIY Repair Kits
                    </a>
                  </li>
               </ul>
             </div>
             <div className="space-y-8">
               <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] font-display">Contact Us</h4>
               <div className="space-y-4">
                                   <a href="mailto:support@mayfieldphonerepair.com.au" className="block text-lg font-bold text-white hover:text-blue-400 transition-colors font-display italic">support@mayfieldphonerepair.com.au</a>
                  <a href="tel:0240491735" className="block text-xl font-bold text-white hover:text-blue-400 transition-colors font-display">02 4049 1735</a>
                  <a href="sms:+61485002786" className="block text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors">Text / SMS: 0485 002 786</a>
                 <p className="text-xs text-slate-500 leading-relaxed font-medium">Free advice & quotes.</p>
                 <p className="text-xs text-slate-400 leading-relaxed pt-2">
                   Mayfield Phone Repair is operated by Khalil Ahmad trading as AUSSIBK. ABN 11 433 439 336. 276 Maitland Rd, Mayfield NSW 2304.
                 </p>
                 <p className="text-xs text-slate-400 leading-relaxed">
                   Email: support@mayfieldphonerepair.com.au
                 </p>
               </div>
             </div>
          </div>
        </div>

        {/* SEO Local Suburbs Mega Footer (Expandable) */}
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 mb-12 hidden md:block relative z-10">
           <button 
             onClick={() => setIsSeoDirOpen(!isSeoDirOpen)}
             className="flex items-center text-[10px] text-slate-600 uppercase tracking-[0.5em] font-black hover:text-blue-400 transition-colors w-full text-left focus:outline-none"
             aria-expanded={isSeoDirOpen}
           >
             Local Areas We Serve
             <svg 
               className={`w-4 h-4 ml-3 transform transition-transform duration-500 ${isSeoDirOpen ? 'rotate-180 text-blue-500' : ''}`} 
               fill="none" viewBox="0 0 24 24" stroke="currentColor"
             >
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
             </svg>
           </button>
           
           <AnimatePresence>
             {isSeoDirOpen && (
               <motion.div 
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 exit={{ height: 0, opacity: 0 }}
                 transition={{ duration: 0.5, ease: "circOut" }}
                 className="overflow-hidden"
               >
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-6 text-xs font-medium text-slate-400">
                    {suburbs.map((suburb) => (
                      <Link 
                        key={suburb.id} 
                        to={`/phone-repair/${suburb.id}`} 
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 transition-colors border border-white/5 text-center" 
                      >
                        Phone Repair {suburb.name}
                      </Link>
                    ))}
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 text-center md:text-left relative z-10">
          <div className="flex flex-col gap-2">
            <div>
              <a 
                href="https://repairrange.io" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs font-semibold text-slate-500 hover:text-blue-400 hover:underline transition-colors duration-200"
              >
                Repair Guides & Cost Calculator
              </a>
            </div>
            <div>
              <a 
                href="https://repairrange.io/calculator.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs text-slate-600 hover:text-blue-400 hover:underline transition-colors duration-200"
              >
                Compare repair costs across Australia
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.4em] gap-8 border-t border-white/5 mt-12 pt-12 opacity-30">
          <div>&copy; {new Date().getFullYear()} MAYFIELD PHONE REPAIR.</div>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-blue-400 transition-colors">Terms</Link>
            <Link to="/admin" rel="nofollow" className="text-slate-500 hover:text-blue-500 transition-colors border-l border-white/5 pl-8">Staff Portal</Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-12 border-t border-white/5 opacity-40">
          <div className="flex flex-col gap-6 text-[9px] leading-relaxed text-slate-600 font-display font-black uppercase tracking-[0.2em] text-center md:text-left">
            <p>
              Mayfield Phone Repair is operated by Khalil Ahmad trading as AUSSIBK. ABN 11 433 439 336. 276 Maitland Rd, Mayfield NSW 2304.
            </p>
            <p>
              Email: support@mayfieldphonerepair.com.au
            </p>
            <p>
              Aussibk with ABN 11433439336 trading as Mayfield Phone Repair.
            </p>
            <p className="max-w-4xl normal-case tracking-normal font-medium text-slate-700 italic">
              Mayfield Phone Repair is an independent repair service provider and is not affiliated with Apple Inc., Samsung Electronics, or any other original equipment manufacturer (OEM). All trademarks are the property of their respective owners. We use high-quality replacement parts for all repairs.
            </p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#a1a1a1', textAlign: 'center' }} className="normal-case tracking-normal">
              Partnered with <a href="https://repairrange.io" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>RepairRange</a> for Australia-wide phone repair price guides.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
