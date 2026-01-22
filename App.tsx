
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Navigation, 
  Menu, 
  X, 
  Zap, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle, 
  Mail,
  ArrowRight,
  ShieldCheck,
  BatteryCharging,
  Gauge,
  User,
  Leaf,
  CircleDollarSign,
  Smartphone,
  Wrench,
  Loader2
} from 'lucide-react';
import { SCOOTERS, FEATURES, IMAGES } from './constants';
import { ScooterModel } from './types';

// Improved SafeImage with better loading state and fallback
const SafeImage: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gray-900/50 ${className}`}>
      {(!isLoaded && !hasError) && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 z-10">
          <div className="flex flex-col items-center gap-3">
             <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
             <span className="text-[10px] text-green-500/50 font-black tracking-widest uppercase">Initializing...</span>
          </div>
        </div>
      )}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 p-6 text-center">
          <Zap className="w-10 h-10 text-green-500/20 mb-3" />
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          loading="lazy"
        />
      )}
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Zap className="text-green-500 w-8 h-8 fill-green-500" />
          <span className="text-2xl font-extrabold tracking-tighter text-white">WEGO <span className="text-green-500">PEDELECS</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-bold tracking-widest text-white">
          {['HOME', 'ABOUT', 'MODELS', 'WHY US', 'CONTACT'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-green-500 transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a href="#test-ride" className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-2xl font-black transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-green-500/30">
            BOOK TEST RIDE
          </a>
        </div>

        <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-gray-950/95 backdrop-blur-2xl border-t border-white/5 overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-8 space-y-6 text-lg font-bold text-white">
              {['HOME', 'ABOUT', 'MODELS', 'WHY US', 'CONTACT'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setIsMobileMenuOpen(false)} className="hover:text-green-500">
                  {item}
                </a>
              ))}
              <a href="#test-ride" onClick={() => setIsMobileMenuOpen(false)} className="bg-green-500 text-center py-4 rounded-2xl font-black">BOOK TEST RIDE</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[160px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-black tracking-[0.3em] mb-8 uppercase">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Modern Dehradun
            </span>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-white">
              Ride <span className="text-green-500 text-glow">Smart</span>.<br />
              Live <span className="text-white/40">Clean</span>.<br />
              Wego <span className="text-green-500">Electric</span>.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-12 leading-relaxed">
              Future-proof your daily commute with the silent power of Wego Pedelecs. Engineered for Dehradun's hills and Nalapani's vibrant streets.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <a href="#models" className="w-full sm:w-auto px-10 py-5 bg-green-500 hover:bg-green-600 rounded-2xl font-black flex items-center justify-center gap-3 group transition-all shadow-2xl shadow-green-500/40 text-white">
                VIEW MODELS <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="w-full sm:w-auto px-10 py-5 glass border-white/10 hover:bg-white/5 rounded-2xl font-black transition-all text-white">
                GET EMI OFFERS
              </button>
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 perspective-1000">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative preserve-3d"
          >
            <div className="relative z-10 p-2">
              <SafeImage 
                src={IMAGES.HERO_SCOOTER} 
                alt="Wego Electric Scooter Hero" 
                className="w-full aspect-[4/3] rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform -rotate-2 hover:rotate-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-black/60 blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-gray-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative group">
              <SafeImage 
                src={IMAGES.SHOWROOM} 
                alt="Wego Showroom Dehradun" 
                className="w-full aspect-video rounded-[2.5rem] shadow-2xl relative z-10"
              />
              <div className="absolute -inset-4 border-2 border-green-500/20 rounded-[3rem] -z-0 group-hover:inset-0 transition-all duration-700" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-white">Driven by <span className="text-green-500">Sustainability</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed text-lg">
              At Wego Pedelecs, we believe Dehradun deserves cleaner air and smarter transport. From Nalapani Chock to the furthest corners of Sahastradhara Road, we are leading the EV revolution with reliable technology and unmatched local service.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="p-6 rounded-3xl glass border-white/5">
                <div className="text-4xl font-black text-green-500 mb-2">500+</div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-widest">Active Riders</div>
              </div>
              <div className="p-6 rounded-3xl glass border-white/5">
                <div className="text-4xl font-black text-green-500 mb-2">12+</div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-widest">Service Points</div>
              </div>
            </div>
            <a href="#test-ride" className="inline-flex items-center gap-3 text-green-500 font-black hover:gap-5 transition-all text-sm tracking-widest group">
              JOIN THE REVOLUTION <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ScooterCard: React.FC<{ scooter: ScooterModel }> = ({ scooter }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative perspective-1000"
    >
      <div className="relative glass rounded-[3rem] p-8 transition-all duration-700 group-hover:-translate-y-6 group-hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] group-hover:border-green-500/20 preserve-3d">
        <div className="h-64 mb-10 overflow-hidden rounded-[2rem] bg-gray-900/50 flex items-center justify-center relative">
          <SafeImage 
            src={scooter.image} 
            alt={scooter.name} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          {scooter.featured && (
             <div className="absolute top-5 right-5 bg-green-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest z-20 shadow-xl shadow-green-500/40">
                Top Rated
             </div>
          )}
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-2xl font-black text-white">{scooter.name}</h3>
            <div className="text-2xl font-black text-green-500">{scooter.price}</div>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{scooter.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 opacity-60 group-hover:opacity-100 transition-opacity">
          <div className="flex flex-col items-center">
            <BatteryCharging className="w-5 h-5 text-green-500 mb-2" />
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Range</span>
            <span className="text-sm font-bold text-white">{scooter.range}</span>
          </div>
          <div className="flex flex-col items-center">
            <Gauge className="w-5 h-5 text-green-500 mb-2" />
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Speed</span>
            <span className="text-sm font-bold text-white">{scooter.topSpeed}</span>
          </div>
          <div className="flex flex-col items-center">
            <User className="w-5 h-5 text-green-500 mb-2" />
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Type</span>
            <span className="text-[10px] font-bold text-white text-center leading-tight">{scooter.userType}</span>
          </div>
        </div>

        <a href="#test-ride" className="block w-full text-center mt-10 py-5 rounded-[1.5rem] bg-white/5 border border-white/10 text-white font-black tracking-widest hover:bg-green-500 transition-all active:scale-95 group-hover:border-transparent text-xs">
          BOOK A TEST RIDE
        </a>
      </div>
    </motion.div>
  );
};

const ScootersSection = () => {
  return (
    <section id="models" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-8 text-white"
          >
            Choose Your <span className="text-green-500">Ride</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            From heavy-duty delivery models to sleek campus cruisers, our lineup is designed for performance and built for Dehradun.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SCOOTERS.map((scooter) => (
            <ScooterCard key={scooter.id} scooter={scooter} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf': return <Leaf className="w-8 h-8" />;
      case 'CircleDollarSign': return <CircleDollarSign className="w-8 h-8" />;
      case 'Smartphone': return <Smartphone className="w-8 h-8" />;
      case 'Wrench': return <Wrench className="w-8 h-8" />;
      default: return <ShieldCheck className="w-8 h-8" />;
    }
  };

  return (
    <section id="why-us" className="py-32 bg-gray-950/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="w-full lg:w-1/3">
            <h2 className="text-4xl font-black mb-8 leading-tight text-white">Why Choose <span className="text-green-500">Wego Pedelecs?</span></h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              We aren't just selling scooters; we are building a zero-emission ecosystem for our community in Rishi Nagar and beyond.
            </p>
            <div className="p-10 rounded-[2.5rem] glass border-green-500/20 shadow-2xl">
              <ShieldCheck className="w-16 h-16 text-green-500 mb-8" />
              <h4 className="text-2xl font-black mb-3 text-white">3-Year Warranty</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Our batteries are built for long-term endurance, backed by an industry-leading comprehensive warranty.</p>
            </div>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {FEATURES.map((feature, idx) => (
              <motion.div 
                key={feature.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-10 rounded-[2.5rem] glass border-white/5 transition-all duration-500 hover:bg-white/[0.05] hover:border-green-500/30 group"
              >
                <div className="w-20 h-20 rounded-[1.5rem] bg-green-500/10 flex items-center justify-center text-green-500 mb-8 group-hover:bg-green-500 group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactAndBooking = () => {
  return (
    <section id="contact" className="py-32 bg-gray-950">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black mb-12 leading-tight text-white">Visit Our <span className="text-green-500">Experience Center</span></h2>
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-green-500 shrink-0 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <MapPin className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl mb-2 text-white">Our Location</h4>
                  <p className="text-gray-400 leading-relaxed">Sahastradhara Road, Nalapani Chock, Rishi Nagar, Dehradun, Uttarakhand 248001</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-green-500 shrink-0 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl mb-2 text-white">Contact Us</h4>
                  <p className="text-gray-400 font-bold">+91 98765 43210</p>
                  <p className="text-gray-500 text-sm">sales@wegopedelecs.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-green-500 shrink-0 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-xl mb-2 text-white">Opening Hours</h4>
                  <p className="text-gray-400">Monday - Saturday: 10:00 AM to 08:00 PM</p>
                  <p className="text-green-500 text-sm font-black mt-1">Open Now</p>
                </div>
              </div>
            </div>

            <div className="mt-16 rounded-[3rem] overflow-hidden glass border-white/5 h-[400px] relative group shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.435773177894!2d78.077651!3d30.342132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929cd88f5f03d%3A0xc3f8e6e580a80e4!2sWego%20Pedelecs!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
                className="w-full h-full opacity-60 group-hover:opacity-100 transition-all grayscale hover:grayscale-0 duration-1000 scale-105 group-hover:scale-100" 
                frameBorder="0" 
                allowFullScreen={true} 
                loading="lazy"
                title="Wego Pedelecs Showroom Dehradun Location"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-gray-950/20 rounded-[3rem]" />
            </div>
          </motion.div>

          <motion.div
            id="test-ride"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-[4rem] glass border-green-500/20 relative overflow-hidden shadow-3xl"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-500/10 rounded-full blur-[100px]" />
            <h3 className="text-4xl font-black mb-4 text-white">Book Your <span className="text-green-500">Test Ride</span></h3>
            <p className="text-gray-400 mb-12 text-lg">Experience the future of Indian roads first-hand.</p>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Your Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-green-500 transition-all text-white font-bold" placeholder="Full Name" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Mobile Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-green-500 transition-all text-white font-bold" placeholder="+91" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Preferred Model</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-green-500 transition-all appearance-none text-white font-bold">
                  {SCOOTERS.map(s => <option key={s.id} value={s.id} className="bg-gray-950">{s.name}</option>)}
                </select>
              </div>
              <button className="w-full py-6 bg-green-500 hover:bg-green-600 rounded-[2rem] font-black text-xl shadow-[0_25px_50px_-12px_rgba(34,197,94,0.5)] transition-all active:scale-95 text-white tracking-widest">
                SEND REQUEST
              </button>
            </form>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-10 border-t border-white/5 pt-12">
              <a href="https://wa.me/919876543210" className="flex items-center gap-3 text-green-500 font-black tracking-widest hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7" /> WHATSAPP
              </a>
              <a href="mailto:sales@wegopedelecs.com" className="flex items-center gap-3 text-blue-400 font-black tracking-widest hover:scale-110 transition-transform">
                <Mail className="w-7 h-7" /> EMAIL
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 border-t border-white/5 bg-gray-950">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <Zap className="text-green-500 w-10 h-10 fill-green-500" />
              <span className="text-3xl font-black tracking-tighter text-white">WEGO <span className="text-green-500">PEDELECS</span></span>
            </div>
            <p className="text-gray-500 leading-relaxed font-medium">
              Dehradun's premier destination for sustainable mobility. Located at Sahastradhara Road, we provide end-to-end EV solutions for the modern commuter.
            </p>
          </div>
          
          <div>
            <h4 className="font-black mb-10 uppercase tracking-[0.2em] text-xs text-gray-400">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#home" className="hover:text-green-500 transition-colors">Home</a></li>
              <li><a href="#models" className="hover:text-green-500 transition-colors">Our Models</a></li>
              <li><a href="#about" className="hover:text-green-500 transition-colors">Our Mission</a></li>
              <li><a href="#contact" className="hover:text-green-500 transition-colors">Test Ride</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-10 uppercase tracking-[0.2em] text-xs text-gray-400">Support</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li><a href="#" className="hover:text-green-500 transition-colors">Service Centers</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Warranty Policy</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">EMI Calculator</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-10 uppercase tracking-[0.2em] text-xs text-gray-400">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Stay ahead of the curve. Get EV updates.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm w-full focus:outline-none focus:border-green-500 text-white" />
              <button className="bg-green-500 px-6 py-3 rounded-xl text-white font-black text-xs hover:bg-green-600 transition-colors">JOIN</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 text-[10px] text-gray-700 font-black tracking-widest uppercase">
          <p>© 2024 Wego Pedelecs Dehradun. Engineered for the future.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-green-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-green-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-green-500 transition-colors">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative overflow-x-hidden selection:bg-green-500 selection:text-white bg-slate-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ScootersSection />
        <Features />
        <ContactAndBooking />
      </main>
      <Footer />
      
      {/* Sticky Floating Action Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-green-500 text-white p-5 rounded-full shadow-2xl shadow-green-500/50 hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-6 top-1/2 -translate-y-1/2 bg-white text-gray-900 px-5 py-3 rounded-2xl text-[10px] font-black whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none shadow-xl tracking-widest">
          TALK TO SALES
        </span>
      </a>
    </div>
  );
}
