import React, { useEffect, useState, useRef } from 'react';
import AOS from 'aos';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  TrendingUp, Activity, Briefcase, Link, Brain, Eye, Globe, BookOpen, 
  Award, Mail, MessageCircle, MapPin, Clock, Shield, Cpu, 
  Zap, Heart, Target, Star, Compass, User, MessageSquare, Database,
  ArrowRight, Instagram, Github, Linkedin, Twitter, ChevronRight,
  ExternalLink, Menu, X, Play, Quote, GraduationCap, Users, Music, 
  Camera, Plane, Coffee, Moon, Sun, Infinity as InfinityIcon, HeartHandshake, Search,
  Code, Terminal, Sparkles
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Section } from './components/Section';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Identity', href: '#hero' },
    { name: 'Story', href: '#story' },
    { name: 'Mindset', href: '#mindset' },
    { name: 'Journey', href: '#journey' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Background', href: '#background' },
    { name: 'Framework', href: '#framework' },
    { name: 'Vision', href: '#vision' },
    { name: 'Connect', href: '#connect' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-4 glass-dark border-b border-white/5 shadow-2xl' : 'py-8 bg-transparent'}`}>
      <div className="container-custom flex justify-between items-center relative">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-happy-blue via-happy-purple to-happy-pink flex items-center justify-center font-black text-xl text-white shadow-[0_0_20px_rgba(56,189,248,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              JRH
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-happy-blue to-happy-pink rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-[0.2em] text-sm text-white group-hover:text-happy-blue transition-colors">JEFRI RAHMAN HAKIM</span>
            <span className="text-[10px] font-mono tracking-[0.4em] text-muted-foreground uppercase">Economic Visionary</span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-[11px] font-bold text-muted-foreground hover:text-white transition-all tracking-[0.2em] uppercase relative group/link"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gradient-to-r from-happy-blue to-happy-pink transition-all group-hover/link:w-full" />
            </motion.a>
          ))}
          <Button 
            size="sm" 
            className="rounded-full bg-gradient-to-r from-happy-blue to-happy-purple text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all px-8 h-10 text-[11px] font-black tracking-widest uppercase border-none"
            onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
          >
            CONNECT
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white p-3 glass rounded-2xl border-white/10 hover:bg-white/5 transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[110] lg:hidden bg-background/95 backdrop-blur-3xl flex flex-col items-center justify-center p-8"
          >
            <button className="absolute top-8 right-8 text-white p-3 glass rounded-2xl border-white/10" onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8 w-full max-w-xs">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-black text-muted-foreground hover:text-happy-blue transition-all tracking-[0.1em] uppercase w-full text-center py-2 border-b border-white/5"
                >
                  {link.name}
                </motion.a>
              ))}
              <Button 
                className="mt-8 w-full rounded-2xl h-16 text-xl font-black tracking-widest uppercase bg-gradient-to-r from-happy-blue to-happy-pink text-white shadow-2xl"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                CONNECT
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-grid-pattern">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-happy-blue/10 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-happy-pink/10 rounded-full blur-[150px] animate-pulse-glow delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-happy-purple/5 rounded-full blur-[200px] animate-pulse-glow delay-500" />
      
      <div className="container-custom relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mb-16"
        >
          <div className="relative group">
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-[3.5rem] p-1.5 bg-gradient-to-br from-happy-blue via-happy-purple to-happy-pink shadow-[0_0_50px_rgba(56,189,248,0.3)] group-hover:shadow-[0_0_80px_rgba(56,189,248,0.5)] transition-all duration-700">
              <div className="w-full h-full rounded-[3.3rem] bg-background flex items-center justify-center overflow-hidden border-2 border-white/10">
                <img 
                  src="https://picsum.photos/seed/jrh/800/800" 
                  alt="Jefri Rahman Hakim" 
                  className="w-full h-full object-cover opacity-95 group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Floating Sparkles */}
            <motion.div 
              animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 text-happy-amber"
            >
              <Sparkles className="w-10 h-10" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 text-happy-blue"
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-10"
        >
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] uppercase">
              JEFRI RAHMAN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-happy-blue via-happy-purple to-happy-pink animate-gradient-x drop-shadow-sm">HAKIM</span>
            </h1>
          </div>
          
          <div className="text-xl md:text-3xl font-black tracking-[0.4em] uppercase flex items-center justify-center gap-6 flex-wrap">
            <span className="text-happy-blue">Economic Thinker</span>
            <span className="text-white/10 hidden sm:block">/</span>
            <span className="text-happy-pink">Trader & Investor</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 py-6">
            <Badge variant="outline" className="bg-happy-blue/10 border-happy-blue/20 text-happy-blue px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-happy-blue/20 transition-all">Born — 5 Jan 2003</Badge>
            <Badge variant="outline" className="bg-happy-purple/10 border-happy-purple/20 text-happy-purple px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-happy-purple/20 transition-all">Indonesia</Badge>
            <Badge variant="outline" className="bg-happy-pink/10 border-happy-pink/20 text-happy-pink px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-happy-pink/20 transition-all">Life Path 11/2</Badge>
          </div>

          <p className="text-xl md:text-3xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed text-balance">
            "Understanding markets means understanding <span className="text-white font-bold border-b-2 border-happy-blue/30">people</span>. <br className="hidden md:block" />
            <span className="text-happy-blue font-mono text-base tracking-widest uppercase mt-6 block bg-white/5 py-4 px-8 rounded-2xl border border-white/5">Decisions move with people, numbers only follow."</span>
          </p>

          <div className="flex flex-wrap justify-center gap-8 pt-12">
            <Button 
              size="lg" 
              className="rounded-2xl px-14 h-20 text-xl font-black tracking-widest uppercase bg-gradient-to-r from-happy-blue to-happy-purple text-white shadow-[0_0_40px_rgba(56,189,248,0.4)] hover:shadow-[0_0_60px_rgba(56,189,248,0.6)] hover:scale-110 transition-all group border-none"
              onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
            >
              CONNECT <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-2xl px-14 h-20 text-xl font-black tracking-widest uppercase border-white/10 text-white hover:bg-white/5 hover:scale-110 transition-all backdrop-blur-md"
              onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
            >
              JOURNEY
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-happy-blue/40"
      >
        <div className="w-8 h-12 border-2 border-current rounded-full flex justify-center p-1.5">
          <motion.div 
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-happy-blue rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

const OriginStory = () => (
  <Section id="story" className="relative overflow-hidden bg-white/[0.01]">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-happy-blue/5 rounded-full blur-[150px] animate-pulse-glow" />
    <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
      <div data-aos="fade-right">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-8">Origin Story</h2>
        <h3 className="text-5xl md:text-7xl font-black mb-10 leading-[1] uppercase tracking-tighter">
          MEMAHAMI DUNIA <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-happy-blue to-happy-purple">MELALUI LENSA</span> <br />
          EKONOMI & MANUSIA
        </h3>
        <div className="space-y-8 text-xl text-muted-foreground leading-relaxed font-light">
          <p>Lahir di awal milenium baru, saya tumbuh di era di mana informasi bergerak lebih cepat daripada pemahaman manusia. Hal ini memicu rasa ingin tahu yang mendalam tentang bagaimana dunia bekerja.</p>
          <p>Bagi saya, ekonomi bukan sekadar grafik dan angka di layar. Ia adalah narasi besar tentang psikologi kolektif, keputusan strategis, dan bagaimana miliaran orang berinteraksi untuk menciptakan nilai.</p>
          <div className="flex gap-8 pt-6">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white">2003</span>
              <span className="text-xs font-bold tracking-widest text-happy-blue uppercase">Birth Year</span>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white">5+</span>
              <span className="text-xs font-bold tracking-widest text-happy-pink uppercase">Years Analysis</span>
            </div>
          </div>
        </div>
      </div>
      <div className="relative" data-aos="fade-left">
        <div className="aspect-square glass rounded-[4rem] overflow-hidden relative group border-white/10 shadow-2xl">
          <img 
            src="https://picsum.photos/seed/vision/1000/1000" 
            alt="Vision" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-12 left-12 right-12">
            <div className="glass p-8 rounded-3xl border-white/10 backdrop-blur-xl">
              <Quote className="text-happy-blue w-10 h-10 mb-4 opacity-50" />
              <p className="text-lg font-medium italic text-white/90">"The market is a pendulum that forever swings between unsustainable optimism and unjustified pessimism."</p>
            </div>
          </div>
        </div>
        {/* Floating Element */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -top-10 -right-10 w-32 h-32 glass rounded-full flex items-center justify-center border-happy-blue/30 shadow-[0_0_30px_rgba(56,189,248,0.2)]"
        >
          <TrendingUp className="text-happy-blue w-12 h-12" />
        </motion.div>
      </div>
    </div>
  </Section>
);

const Mindset = () => {
  const mindsets = [
    { icon: <Globe />, title: "Connected Systems", desc: "Melihat dunia sebagai sistem yang saling terhubung antara ekonomi, teknologi, dan psikologi.", color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { icon: <Brain />, title: "Human Behavior", desc: "Pasar keuangan adalah refleksi dari harapan, ketakutan, dan keputusan kolektif manusia.", color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { icon: <Zap />, title: "Continuous Growth", desc: "Setiap hari adalah kesempatan untuk mendekonstruksi ide lama dan membangun pemahaman baru.", color: "text-happy-pink", bg: "bg-happy-pink/10" },
  ];

  return (
    <Section id="mindset" className="bg-white/[0.01]">
      <div className="text-center mb-20" data-aos="fade-up">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Mindset</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">FILOSOFI BERPIKIR</h3>
      </div>
      <div className="grid md:grid-cols-3 gap-10">
        {mindsets.map((m, i) => (
          <div key={i} className="glass p-12 rounded-[3rem] border-white/5 hover:bg-white/[0.05] transition-all group relative overflow-hidden" data-aos="fade-up" data-aos-delay={i * 100}>
            <div className={`w-16 h-16 rounded-2xl ${m.bg} flex items-center justify-center ${m.color} mb-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
              {React.cloneElement(m.icon as React.ReactElement, { className: "w-8 h-8" })}
            </div>
            <h4 className="text-2xl font-black mb-6 tracking-tight uppercase">{m.title}</h4>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">{m.desc}</p>
            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-happy-blue to-transparent w-0 group-hover:w-full transition-all duration-700`} />
          </div>
        ))}
      </div>
    </Section>
  );
};

const Knowledge = () => {
  const topics = [
    { name: "Economics", color: "text-happy-blue" },
    { name: "Financial Markets", color: "text-happy-purple" },
    { name: "Investment", color: "text-happy-pink" },
    { name: "Blockchain", color: "text-happy-amber" },
    { name: "AI", color: "text-happy-emerald" },
    { name: "Psychology", color: "text-happy-blue" },
    { name: "Geopolitics", color: "text-happy-purple" },
    { name: "Philosophy", color: "text-happy-pink" }
  ];

  return (
    <Section id="knowledge">
      <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
        <div className="max-w-3xl">
          <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Knowledge</h2>
          <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter">INTELLECTUAL CURIOSITY</h3>
        </div>
        <p className="text-muted-foreground text-xl max-w-sm font-light leading-relaxed">Topik-topik yang membentuk fondasi pemikiran dan visi strategis saya.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {topics.map((t, i) => (
          <div key={i} className="glass p-10 rounded-3xl text-center hover:bg-white/[0.05] transition-all border-white/5 group relative overflow-hidden" data-aos="zoom-in" data-aos-delay={i * 50}>
            <div className={`w-2 h-2 rounded-full ${t.color.replace('text', 'bg')} mx-auto mb-6 group-hover:scale-150 transition-transform shadow-[0_0_10px_currentColor]`} />
            <span className={`font-black text-sm tracking-widest uppercase block ${t.color} group-hover:text-white transition-colors`}>{t.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Journey = () => {
  const timeline = [
    { year: "2003", title: "Born", desc: "Lahir di Indonesia.", color: "bg-happy-blue" },
    { year: "2019", title: "Start Journey", desc: "Mulai mempelajari trading dan investasi.", color: "bg-happy-purple" },
    { year: "2021", title: "Economic Studies", desc: "Mulai studi Ilmu Ekonomi di Universitas Islam Indonesia.", color: "bg-happy-pink" },
    { year: "Present", title: "Exploring Ideas", desc: "Terus belajar dan berbagi perspektif global.", color: "bg-happy-emerald" },
  ];

  return (
    <Section id="journey" className="bg-white/[0.01]">
      <div className="text-center mb-20" data-aos="fade-up">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Timeline</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">JEJAK LANGKAH</h3>
      </div>
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 hidden md:block" />
        <div className="space-y-16 md:space-y-32">
          {timeline.map((item, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`} data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}>
              <div className="flex-1 text-center md:text-right">
                {i % 2 === 0 && (
                  <div className="md:pr-16">
                    <span className={`text-3xl font-black ${item.color.replace('bg', 'text')} mb-4 block`}>{item.year}</span>
                    <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-muted-foreground text-lg font-light leading-relaxed">{item.desc}</p>
                  </div>
                )}
              </div>
              <div className={`w-14 h-14 rounded-full glass flex items-center justify-center z-10 border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]`}>
                <div className={`w-3 h-3 rounded-full ${item.color} shadow-[0_0_15px_currentColor]`} />
              </div>
              <div className="flex-1 text-center md:text-left">
                {i % 2 !== 0 && (
                  <div className="md:pl-16">
                    <span className={`text-3xl font-black ${item.color.replace('bg', 'text')} mb-4 block`}>{item.year}</span>
                    <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-muted-foreground text-lg font-light leading-relaxed">{item.desc}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const Expertise = () => {
  const expertises = [
    { name: "Public Relations", icon: <Users />, color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { name: "Public Speaking", icon: <MessageSquare />, color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { name: "Traderpreneur", icon: <TrendingUp />, color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { name: "Investor", icon: <Activity />, color: "text-happy-amber", bg: "bg-happy-amber/10" },
    { name: "Problem Solving", icon: <Zap />, color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
    { name: "Leadership", icon: <Shield />, color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { name: "Business Analysis", icon: <Database />, color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { name: "Research", icon: <Search />, color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { name: "Finance", icon: <TrendingUp />, color: "text-happy-amber", bg: "bg-happy-amber/10" }
  ];

  return (
    <Section id="expertise" className="bg-white/[0.01]">
      <div className="text-center mb-20">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Expertise</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">KEAHLIAN & KOMPETENSI</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {expertises.map((exp, i) => (
          <div 
            key={i} 
            className="glass p-10 rounded-[2.5rem] border-white/5 hover:bg-white/[0.05] transition-all group relative overflow-hidden"
            data-aos="fade-up"
            data-aos-delay={i * 50}
          >
            <div className="flex items-center justify-between mb-8">
              <div className={`w-14 h-14 rounded-2xl ${exp.bg} flex items-center justify-center ${exp.color} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                {React.cloneElement(exp.icon as React.ReactElement, { className: "w-7 h-7" })}
              </div>
              <ArrowRight className={`w-6 h-6 text-white/10 group-hover:${exp.color} group-hover:translate-x-1 transition-all`} />
            </div>
            <h4 className="text-xl font-black tracking-tight mb-4 uppercase">{exp.name}</h4>
            <div className={`h-1 bg-gradient-to-r from-transparent via-happy-blue to-transparent w-0 group-hover:w-full transition-all duration-700`} />
          </div>
        ))}
      </div>
    </Section>
  );
};

const Background = () => {
  return (
    <Section id="background">
      <div className="grid lg:grid-cols-2 gap-20">
        <div data-aos="fade-right">
          <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-10">Education</h2>
          <div className="glass p-12 rounded-[3rem] border-white/5 space-y-10 hover:bg-white/[0.02] transition-all group relative overflow-hidden">
            <div className="flex gap-8">
              <div className="w-20 h-20 rounded-3xl bg-happy-blue/10 flex items-center justify-center text-happy-blue shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                <GraduationCap className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-3xl font-black mb-2 uppercase tracking-tighter">Universitas Islam Indonesia</h4>
                <p className="text-happy-blue text-xl font-black tracking-widest uppercase">Ilmu Ekonomi</p>
                <p className="text-muted-foreground text-sm font-mono tracking-[0.2em] mt-2 opacity-60">2021 – Sekarang</p>
              </div>
            </div>
            <div className="pl-28 space-y-8">
              <p className="text-[11px] font-black text-white/30 uppercase tracking-[0.4em]">Kegiatan Kampus:</p>
              <ul className="space-y-6">
                <li className="flex items-start gap-6">
                  <div className="w-2 h-2 rounded-full bg-happy-blue mt-2.5 shrink-0 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                  <span className="text-lg text-muted-foreground leading-relaxed font-light">
                    <span className="text-white font-black uppercase tracking-wider">KSPM</span> — Berpartisipasi aktif dalam diskusi strategis mengenai pasar keuangan global.
                  </span>
                </li>
              </ul>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-happy-blue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-happy-blue/10 transition-colors" />
          </div>
        </div>

        <div data-aos="fade-left">
          <h2 className="text-happy-purple font-mono tracking-[0.4em] text-[11px] uppercase mb-10">Organization</h2>
          <div className="space-y-8">
            <div className="glass p-10 rounded-[2.5rem] border-white/5 flex gap-8 hover:bg-white/[0.02] transition-all group relative overflow-hidden">
              <div className="w-16 h-16 rounded-2xl bg-happy-blue/10 flex items-center justify-center text-happy-blue shrink-0 group-hover:scale-110 transition-transform duration-500">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-2xl font-black mb-2 uppercase tracking-tight">Ketua OSIS (SMA)</h4>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">Mengkoordinasi kegiatan siswa, memimpin organisasi, dan menghubungkan komunikasi antara siswa dan sekolah.</p>
              </div>
            </div>
            <div className="glass p-10 rounded-[2.5rem] border-white/5 flex gap-8 hover:bg-white/[0.02] transition-all group relative overflow-hidden">
              <div className="w-16 h-16 rounded-2xl bg-happy-purple/10 flex items-center justify-center text-happy-purple shrink-0 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-2xl font-black mb-2 uppercase tracking-tight">Bendahara Paskibra</h4>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">Mengelola keuangan organisasi secara presisi dan mendukung koordinasi kegiatan latihan intensif.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

const Hobbies = () => {
  const hobbies = [
    { icon: <BookOpen />, name: "Economics", color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { icon: <Play />, name: "Watching Films", color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { icon: <Camera />, name: "Korean Drama", color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { icon: <Music />, name: "Listening Music", color: "text-happy-amber", bg: "bg-happy-amber/10" },
    { icon: <Plane />, name: "Traveling", color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
    { icon: <MessageSquare />, name: "Discussing Ideas", color: "text-happy-blue", bg: "bg-happy-blue/10" },
  ];

  return (
    <Section id="hobbies">
      <div className="text-center mb-20">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Interests</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">HOBI & MINAT</h3>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
        {hobbies.map((h, i) => (
          <div key={i} className="glass p-10 rounded-[2.5rem] text-center hover:bg-white/[0.05] transition-all group border-white/5 relative overflow-hidden" data-aos="zoom-in" data-aos-delay={i * 100}>
            <div className={`w-16 h-16 rounded-2xl ${h.bg} flex items-center justify-center ${h.color} mx-auto mb-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500`}>
              {React.cloneElement(h.icon as React.ReactElement, { className: "w-8 h-8" })}
            </div>
            <p className="text-[11px] font-black tracking-[0.2em] uppercase leading-tight text-white/60 group-hover:text-white transition-colors">{h.name}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

const LifeFramework = () => {
  const framework = [
    { name: "Kesehatan mental", color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { name: "Kesehatan fisik", color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { name: "Literasi keuangan", color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { name: "Pertumbuhan intelektual", color: "text-happy-amber", bg: "bg-happy-amber/10" },
    { name: "Networking", color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
    { name: "Nilai spiritual", color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { name: "Manajemen waktu", color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { name: "Visi karier", color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { name: "Pemahaman teknologi", color: "text-happy-amber", bg: "bg-happy-amber/10" },
    { name: "Kemampuan komunikasi", color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
    { name: "Kontribusi sosial", color: "text-happy-blue", bg: "bg-happy-blue/10" }
  ];

  return (
    <Section id="framework" className="bg-white/[0.01]">
      <div className="text-center mb-20">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Life Framework</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">ASPEK PERTUMBUHAN</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {framework.map((f, i) => (
          <div key={i} className="glass p-8 rounded-3xl flex items-center gap-6 group hover:bg-white/[0.05] transition-all relative overflow-hidden" data-aos="fade-up" data-aos-delay={i * 30}>
            <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center ${f.color} font-black text-lg group-hover:scale-110 transition-transform duration-500`}>
              {i + 1}
            </div>
            <span className="text-sm font-black tracking-widest uppercase text-white/80 group-hover:text-white transition-colors">{f.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
};

const SelfReflection = () => {
  return (
    <Section id="reflection">
      <div className="text-center mb-20">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Self Reflection</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">IDENTITAS DIRI</h3>
      </div>
      <div className="grid lg:grid-cols-3 gap-10">
        {[
          { icon: <Star />, title: "ASTROLOGI", subtitle: "Capricorn", desc: "Sering diasosiasikan dengan disiplin, ketekunan, dan visi jangka panjang yang tak tergoyahkan.", color: "text-happy-amber", bg: "bg-happy-amber/10" },
          { icon: <Users />, title: "TRADISI JAWA", subtitle: "Minggu Legi", desc: "Sering dikaitkan dengan sifat sosial yang kuat dan kemampuan luar biasa dalam membangun relasi strategis.", color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
          { icon: <InfinityIcon />, title: "NUMEROLOGI", subtitle: "Life Path 11/2", desc: "Sering diinterpretasikan sebagai jalur yang berkaitan dengan visi futuristik, intuisi tajam, dan inspirasi global.", color: "text-happy-blue", bg: "bg-happy-blue/10" }
        ].map((item, i) => (
          <div key={i} className="glass p-12 rounded-[3rem] border-white/5 space-y-8 hover:bg-white/[0.02] transition-all group relative overflow-hidden" data-aos="fade-up" data-aos-delay={i * 100}>
            <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
              {React.cloneElement(item.icon as React.ReactElement, { className: "w-8 h-8" })}
            </div>
            <div>
              <h4 className="text-[11px] font-black tracking-[0.4em] text-muted-foreground mb-4 uppercase">{item.title}</h4>
              <p className={`${item.color} font-black text-3xl tracking-widest uppercase mb-6`}>{item.subtitle}</p>
              <p className="text-muted-foreground text-lg leading-relaxed font-light">{item.desc}</p>
            </div>
            <div className={`absolute top-0 right-0 w-32 h-32 ${item.bg} rounded-full blur-3xl -mr-16 -mt-16 opacity-30 group-hover:opacity-60 transition-opacity`} />
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Particle Background ---
const ParticleBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => {
        const colors = ['bg-happy-blue', 'bg-happy-purple', 'bg-happy-pink', 'bg-happy-amber'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return (
          <motion.div
            key={i}
            initial={{ 
              opacity: Math.random() * 0.3, 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%" 
            }}
            animate={{ 
              y: [null, Math.random() * 100 + "%"],
              opacity: [0.05, 0.2, 0.05]
            }}
            transition={{ 
              duration: Math.random() * 30 + 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className={`absolute w-1.5 h-1.5 ${color} rounded-full blur-[2px]`}
          />
        );
      })}
    </div>
  );
};

const Skills = () => {
  const skills = [
    { name: "Economic Analysis", level: 95, color: "bg-happy-blue" },
    { name: "Financial Trading", level: 90, color: "bg-happy-purple" },
    { name: "Leadership", level: 92, color: "bg-happy-pink" },
    { name: "Strategic Thinking", level: 88, color: "bg-happy-emerald" },
  ];

  return (
    <Section id="skills" className="bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Skills Mastery</h2>
          <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">TECHNICAL & SOFT SKILLS</h3>
        </div>
        <div className="space-y-12">
          {skills.map((skill, i) => (
            <div key={i} className="space-y-6 group" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="flex justify-between items-end">
                <span className={`text-2xl font-black tracking-tight group-hover:${skill.color.replace('bg', 'text')} transition-colors uppercase`}>{skill.name}</span>
                <span className={`${skill.color.replace('bg', 'text')} font-mono font-black text-lg`}>{skill.level}%</span>
              </div>
              <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0 relative">
                <motion.div 
                   initial={{ width: 0 }}
                   whileInView={{ width: `${skill.level}%` }}
                   transition={{ duration: 1.5, ease: "easeOut" }}
                   className={`h-full ${skill.color} rounded-full shadow-[0_0_20px_currentColor]`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { text: "Jefri sangat enak diajak diskusi dan cara berpikirnya luas.", author: "Colleague", role: "Economic Analyst", color: "text-happy-blue" },
    { text: "Ngobrol dengan Jefri selalu membuka perspektif baru.", author: "Partner", role: "Tech Visionary", color: "text-happy-purple" },
    { text: "Dia tipe orang yang lebih memilih memahami daripada menghakimi.", author: "Friend", role: "Creative Director", color: "text-happy-pink" },
    { text: "Analisisnya tajam dan selalu didasarkan pada data yang kuat.", author: "Client", role: "Investor", color: "text-happy-amber" },
  ];

  return (
    <Section className="relative overflow-hidden py-32">
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Testimonials</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">APA KATA MEREKA</h3>
      </div>
      <div className="flex gap-10 animate-scroll hover:[animation-play-state:paused] relative z-10">
        <div className="flex gap-10 min-w-full">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="min-w-[400px] glass p-12 rounded-[3rem] border-white/5 hover:bg-white/[0.05] transition-all group relative overflow-hidden">
              <div className="flex text-happy-amber mb-8">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-xl mb-10 font-light italic leading-relaxed text-white/90">"{t.text}"</p>
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl ${t.color.replace('text', 'bg')}/10 flex items-center justify-center ${t.color} font-black text-xl`}>
                  {t.author[0]}
                </div>
                <div>
                  <h5 className="font-black text-base tracking-tight uppercase">{t.author}</h5>
                  <p className={`${t.color} font-mono text-[11px] tracking-[0.2em] uppercase mt-1`}>{t.role}</p>
                </div>
              </div>
              <div className={`absolute top-0 right-0 w-24 h-24 ${t.color.replace('text', 'bg')}/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:opacity-100 transition-opacity`} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const ModernWorld = () => {
  const techs = [
    { icon: <Cpu />, name: "Artificial Intelligence", color: "text-happy-blue", bg: "bg-happy-blue/10" },
    { icon: <Database />, name: "Blockchain & Web3", color: "text-happy-purple", bg: "bg-happy-purple/10" },
    { icon: <TrendingUp />, name: "Digital Economy", color: "text-happy-pink", bg: "bg-happy-pink/10" },
    { icon: <Globe />, name: "Global Networks", color: "text-happy-emerald", bg: "bg-happy-emerald/10" },
  ];

  return (
    <Section id="modern-world" className="bg-white/[0.01]">
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Modern World Perspective</h2>
        <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">TEKNOLOGI & MASA DEPAN</h3>
        <p className="text-muted-foreground mt-8 text-xl max-w-3xl mx-auto font-light leading-relaxed">Memahami teknologi dan ekonomi menjadi kunci utama untuk mendekonstruksi masa depan peradaban.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {techs.map((t, i) => (
          <div key={i} className="glass p-12 rounded-[3rem] border-white/5 flex flex-col items-center text-center group hover:bg-white/[0.05] transition-all" data-aos="fade-up" data-aos-delay={i * 100}>
            <div className={`w-20 h-20 rounded-3xl ${t.bg} flex items-center justify-center ${t.color} mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
              {React.cloneElement(t.icon as React.ReactElement, { className: "w-10 h-10" })}
            </div>
            <h4 className="text-sm font-black tracking-[0.2em] uppercase text-white/80 group-hover:text-white transition-colors">{t.name}</h4>
          </div>
        ))}
      </div>
    </Section>
  );
};

const RelationshipPerspective = () => {
  return (
    <Section id="relationship">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div data-aos="fade-right">
          <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-8">Relationship Perspective</h2>
          <h3 className="text-5xl md:text-7xl font-black mb-10 leading-tight tracking-tighter uppercase">KONEKSI & PERTUMBUHAN</h3>
          <div className="space-y-10 text-xl text-muted-foreground leading-relaxed font-light">
            <p>Saya percaya hubungan yang kuat dibangun melalui rasa saling menghargai, komunikasi yang terbuka, kesamaan nilai hidup, dan dukungan tanpa henti terhadap pertumbuhan bersama.</p>
            <div className="glass p-12 rounded-[3rem] border-white/5 space-y-10 hover:bg-white/[0.02] transition-all group relative overflow-hidden">
              <h4 className="text-white text-2xl font-black flex items-center gap-6 uppercase tracking-tight"><Heart className="text-happy-pink w-8 h-8" /> Karakter Ideal:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-base">
                {[
                  { name: "Kedewasaan Emosional", color: "bg-happy-blue" },
                  { name: "Curiosity Intelektual", color: "bg-happy-purple" },
                  { name: "Integritas Tinggi", color: "bg-happy-pink" },
                  { name: "Visi Jangka Panjang", color: "bg-happy-emerald" }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${item.color} shadow-[0_0_10px_currentColor]`} />
                    <span className="font-black tracking-widest uppercase text-white/80 group-hover:text-white transition-colors">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="relative" data-aos="fade-left">
          <div className="aspect-square glass rounded-[4rem] overflow-hidden relative group border-white/10 shadow-2xl">
            <img 
              src="https://picsum.photos/seed/connection/1000/1000" 
              alt="Connection" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <HeartHandshake className="w-32 h-32 text-white/10 group-hover:text-happy-pink/30 group-hover:scale-110 transition-all duration-700" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

const FutureVision = () => (
  <Section id="vision" className="relative py-64 overflow-hidden">
    <div className="container-custom relative z-10 text-center max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-12">Visi Masa Depan</h2>
        <h3 className="text-4xl md:text-7xl font-black mb-16 leading-tight tracking-tighter uppercase">
          MEMBANGUN SEBUAH <span className="text-transparent bg-clip-text bg-gradient-to-r from-happy-blue via-happy-purple to-happy-pink animate-gradient-x">FOUNDATION</span> YANG BERFOKUS PADA EDUKASI, LITERASI KEUANGAN, & KONTRIBUSI SOSIAL GLOBAL.
        </h3>
        <div className="flex items-center justify-center gap-6 text-white/40 italic text-xl font-light mb-16">
          <Sparkles className="w-8 h-8 text-happy-amber animate-pulse" />
          <span>Inspired by the philanthropic approach of Bill Gates</span>
        </div>
        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-happy-blue to-transparent mx-auto" />
      </motion.div>
    </div>
    {/* Background Glows */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-happy-blue/5 blur-[120px] rounded-full -z-10" />
  </Section>
);

const Connect = () => (
  <Section id="connect" className="bg-white/[0.01]">
    <div className="glass p-12 md:p-24 rounded-[4rem] border-white/5 relative overflow-hidden shadow-2xl">
      <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div data-aos="fade-right">
          <h2 className="text-happy-blue font-mono tracking-[0.4em] text-[11px] uppercase mb-6">Connect</h2>
          <h3 className="text-5xl md:text-7xl font-black mb-10 leading-tight tracking-tighter uppercase">
            MARI BERDISKUSI & BERKOLABORASI
          </h3>
          <p className="text-xl text-muted-foreground mb-16 leading-relaxed font-light">
            Saya selalu terbuka untuk ide-ide baru, diskusi mendalam, atau peluang kolaborasi yang visioner di persimpangan ekonomi dan teknologi.
          </p>
          <div className="flex flex-wrap gap-8">
            <Button size="lg" className="rounded-full px-12 h-16 text-xl font-black bg-gradient-to-r from-happy-blue to-happy-purple hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all group" asChild>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-3 w-6 h-6" /> Instagram
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-xl font-black border-white/10 hover:bg-white/5 hover:scale-105 transition-all group" asChild>
              <a href="https://wa.me" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-3 w-6 h-6 text-happy-emerald" /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
        <div className="space-y-8" data-aos="fade-left">
          {[
            { icon: <MapPin />, label: "Location", value: "Indonesia // Southeast Asia", color: "text-happy-blue" },
            { icon: <Clock />, label: "Timezone", value: "GMT+7 (WIB) // Active Now", color: "text-happy-purple" },
            { icon: <InfinityIcon />, label: "Availability", value: "Open for High-Impact Projects", color: "text-happy-pink" }
          ].map((item, i) => (
            <div key={i} className="glass p-10 rounded-3xl border-white/5 group hover:bg-white/[0.05] transition-all relative overflow-hidden">
              <h4 className={`text-[11px] font-black mb-3 flex items-center gap-3 ${item.color} uppercase tracking-[0.3em]`}>
                {React.cloneElement(item.icon as React.ReactElement, { className: "w-5 h-5" })} {item.label}
              </h4>
              <p className="text-xl text-white/90 font-black tracking-tight">{item.value}</p>
              <div className={`absolute bottom-0 left-0 h-1 ${item.color.replace('text', 'bg')} w-0 group-hover:w-full transition-all duration-500`} />
            </div>
          ))}
        </div>
      </div>
      {/* Background Accents */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-happy-blue/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-happy-purple/10 rounded-full blur-[100px] -z-10" />
    </div>
  </Section>
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-happy-blue via-happy-purple to-happy-pink z-[100] origin-left shadow-[0_0_15px_rgba(56,189,248,0.5)]"
      style={{ scaleX }}
    />
  );
};

const Footer = () => (
  <footer className="py-32 border-t border-white/5 bg-black relative overflow-hidden">
    <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
      <div className="flex flex-col items-center md:items-start gap-8">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-happy-blue to-happy-purple flex items-center justify-center font-black text-2xl tracking-tighter shadow-lg">JRH</div>
          <div>
            <span className="font-black tracking-[0.3em] text-lg uppercase text-white block">Jefri Rahman Hakim</span>
            <span className="text-happy-blue font-mono text-[10px] tracking-[0.4em] uppercase">Economic Visionary</span>
          </div>
        </div>
        <p className="text-muted-foreground text-lg max-w-sm text-center md:text-left font-light tracking-wide leading-relaxed opacity-60">
          Economic Thinker, Trader & Investor. Understanding markets through the lens of human behavior.
        </p>
      </div>

      <div className="flex flex-col items-center md:items-end gap-10">
        <div className="flex gap-10">
          {[
            { Icon: Instagram, href: "https://instagram.com", color: "hover:text-happy-pink" },
            { Icon: Github, href: "https://github.com", color: "hover:text-white" },
            { Icon: Linkedin, href: "https://linkedin.com", color: "hover:text-happy-blue" },
            { Icon: Twitter, href: "https://twitter.com", color: "hover:text-happy-blue" }
          ].map(({ Icon, href, color }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={`text-muted-foreground ${color} transition-all hover:scale-125 duration-300`}>
              <Icon className="w-8 h-8" />
            </a>
          ))}
        </div>
        <div className="text-right">
          <p className="text-[11px] font-mono text-muted-foreground/30 tracking-[0.5em] uppercase">
            &copy; {new Date().getFullYear()} // JEFRI RAHMAN HAKIM
          </p>
          <p className="text-[9px] font-mono text-muted-foreground/20 tracking-[0.3em] uppercase mt-2">
            Designed with Elegance & Passion
          </p>
        </div>
      </div>
    </div>
    {/* Background Accents */}
    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-happy-blue via-happy-purple to-happy-pink opacity-20" />
  </footer>
);

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.pageYOffset > 500);
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.5 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-10 right-10 z-50 w-16 h-16 rounded-full glass flex items-center justify-center text-happy-blue shadow-[0_0_30px_rgba(56,189,248,0.2)] hover:scale-110 hover:shadow-[0_0_40px_rgba(56,189,248,0.4)] transition-all duration-500 group"
    >
      <ChevronRight className="-rotate-90 w-8 h-8 group-hover:-translate-y-1 transition-transform" />
      <div className="absolute inset-0 rounded-full border border-happy-blue/20 animate-ping opacity-20" />
    </motion.button>
  );
};

// --- Main App ---

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      {/* Overlays */}
      <div className="noise-overlay" />
      <ParticleBackground />
      <ScrollProgress />
      
      <Navbar />
      <main>
        <Hero />
        <OriginStory />
        <Mindset />
        <Knowledge />
        <Background />
        <Journey />
        <Expertise />
        <Skills />
        <LifeFramework />
        <SelfReflection />
        <ModernWorld />
        <RelationshipPerspective />
        <FutureVision />
        <Hobbies />
        <Testimonials />
        <Connect />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
