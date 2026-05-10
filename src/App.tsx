/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { 
  Scissors, 
  Sparkles, 
  Layers, 
  Smartphone, 
  BarChart3, 
  Clock, 
  ChevronRight, 
  Menu, 
  X,
  CreditCard,
  Users,
  MessageSquare,
  Settings,
  Zap,
  TrendingUp,
  LayoutDashboard,
  Calendar,
  Star,
  Bell,
  Search,
  MoreVertical,
  Briefcase
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import Lenis from "lenis";
import { LuxuryLoader, CustomCursor, Magnetic, TiltCard, GlowButton } from "./components/PolishInteractions";
import { LoginPage } from "./components/LoginPage";

const IMAGE_HERO = "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop";
const IMAGE_ATMOSPHERE = "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2070&auto=format&fit=crop";
const IMAGE_TOOLS = "https://images.unsplash.com/photo-1512690118275-1100023f02e0?q=80&w=2070&auto=format&fit=crop";

const revealVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState<'landing' | 'login'>('landing');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const navigateToLogin = () => {
    setView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLanding = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-trimly-black font-sans selection:bg-trimly-gold/30">
      <LuxuryLoader />
      <CustomCursor />
      <div className="noise" />
      
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} onLogin={navigateToLogin} />
            
            <main>
              <HeroSection onCTA={navigateToLogin} />
              <RealitySection />
              <TransformationSection />
              <DashboardSection />
              <AtmosphereSection />
              <SocialProofSection />
              <PricingSection onCTA={navigateToLogin} />
              <FinalCTASection onCTA={navigateToLogin} />
            </main>

            <Footer />
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <LoginPage onBack={navigateToLanding} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} onLogin={navigateToLogin} />}
      </AnimatePresence>
    </div>
  );
}

function Navbar({ isMenuOpen, setIsMenuOpen, onLogin }: { isMenuOpen: boolean, setIsMenuOpen: (o: boolean) => void, onLogin: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 py-6 lg:px-12 ${
        scrolled ? "bg-trimly-black/60 backdrop-blur-2xl py-4 border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Magnetic>
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="w-8 h-8 bg-trimly-gold flex items-center justify-center rounded-sm cursor-pointer"
            >
              <Scissors className="text-trimly-black w-4 h-4 translate-x-[1px]" />
            </motion.div>
          </Magnetic>
          <span className="font-display text-xl font-bold tracking-widest uppercase selection:bg-trimly-gold selection:text-trimly-black">Trimly</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
          <Magnetic><a href="#reality" className="hover:text-white transition-colors py-2 px-4">Reality</a></Magnetic>
          <Magnetic><a href="#dashboard" className="hover:text-white transition-colors py-2 px-4">Intelligence</a></Magnetic>
          <Magnetic><a href="#pricing" className="hover:text-white transition-colors py-2 px-4">Investment</a></Magnetic>
        </div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogin}
            className="hidden md:block px-8 py-3 bg-white text-trimly-black text-[10px] font-black uppercase tracking-[0.3em] rounded-sm shadow-xl shadow-white/10"
          >
            Join the Era
          </motion.button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-white/80 hover:text-white transition-colors md:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="relative group transition-colors hover:text-white">
      <span>{children}</span>
      <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-trimly-gold transition-all duration-500 group-hover:w-full" />
    </a>
  );
}

function HeroSection({ onCTA }: { onCTA: () => void }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const moveX = (clientX - window.innerWidth / 2) / 50;
    const moveY = (clientY - window.innerHeight / 2) / 50;
    mouseX.set(moveX);
    mouseY.set(moveY);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-trimly-black"
    >
      {/* Layer 1: Cinematic Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105 brightness-[0.2] transition-transform duration-[30s] ease-linear"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-barber-shaving-a-man-with-a-straight-razor-41223-large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Layer 2: Overlays */}
      <div className="absolute inset-0 z-[1] hero-video-fade" />
      <div className="absolute inset-0 z-[1] vignette opacity-60" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_30%_50%,rgba(197,157,95,0.08)_0%,transparent_50%)]" />

      {/* Layer 3: Floating Fragments */}
      <motion.div 
        style={{ x: mouseX, y: mouseY }}
        className="absolute inset-0 z-[2] pointer-events-none"
      >
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-trimly-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 blur-[150px] rounded-full" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-20 items-center">
        {/* Left Side: Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={revealVariants} className="text-[10px] font-bold text-trimly-gold uppercase tracking-[0.8em] mb-8 block">
              Built for modern barbershops
            </motion.span>
            
            <motion.h1 variants={revealVariants} className="text-5xl md:text-8xl lg:text-[10rem] font-display font-medium tracking-tighter leading-[0.8] mb-12 uppercase">
              Your Era <br /> <span className="text-white/20">Starts Now.</span>
            </motion.h1>

            <motion.div variants={revealVariants} className="flex flex-wrap gap-x-8 gap-y-3 mb-16 text-white/40 text-[11px] font-bold uppercase tracking-[0.4em]">
              {["Bookings", "AI Receptionist", "Client Retention", "Automated Follow-ups", "Review Generation"].map((item, i) => (
                <div key={item} className="flex items-center gap-3">
                  {i > 0 && <div className="w-1.5 h-1.5 rounded-full bg-trimly-gold/40" />}
                  <span className="hover:text-trimly-gold transition-colors cursor-default">{item}</span>
                </div>
              ))}
            </motion.div>
            
            <motion.p variants={revealVariants} className="text-white/40 text-xl md:text-2xl max-w-2xl mb-20 leading-relaxed font-light italic border-l border-trimly-gold/30 pl-8">
              "We provide the operating system for the world's most ambitious barbers. Scale your craft, automate your business, own your legacy."
            </motion.p>

            <motion.div variants={revealVariants} className="flex flex-col sm:flex-row gap-6">
              <GlowButton onClick={onCTA} className="px-16 py-8 bg-trimly-gold text-trimly-black font-black uppercase tracking-[0.4em] text-[11px] rounded-sm transition-all duration-700 hover:scale-[1.03] shadow-2xl shadow-trimly-gold/30">
                <span className="relative z-10">Start Reactivation Campaign</span>
              </GlowButton>
              <button 
                onClick={onCTA}
                className="px-16 py-8 border border-white/10 text-white font-black uppercase tracking-[0.4em] text-[11px] rounded-sm hover:bg-white hover:text-trimly-black transition-all duration-700"
              >
                Explore The System
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Animated Dashboard */}
        <div className="lg:col-span-5 hidden lg:block perspective-1000">
          <motion.div
            initial={{ opacity: 0, rotateY: 20, x: 50 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="animate-float"
          >
            <div className="glass-card rounded-lg border border-white/10 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] glow-gold">
              <div className="h-10 bg-white/[0.03] border-b border-white/5 flex items-center px-4 justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                </div>
                <div className="text-[8px] font-bold text-white/20 tracking-[0.4em]">LIVE_EMPIRE_METRICS</div>
                <div className="w-10 flex justify-end">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
              
              <div className="p-8 space-y-8">
                {/* Visual Chart Placeholder */}
                <div className="h-32 flex items-end gap-2 px-2">
                  {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1.5, delay: 1 + i * 0.1, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
                      className="flex-1 bg-gradient-to-t from-trimly-gold/20 to-trimly-gold/60 rounded-t-sm"
                    />
                  ))}
                </div>

                {/* Simulated notifications */}
                <div className="space-y-4">
                  {[
                    { label: "AI Receptionist", text: "New booking: Classic Fade", time: "Just now" },
                    { label: "Retention Pulse", text: "Win-back campaign triggered", time: "2m ago" },
                    { label: "Revenue Index", text: "Monthly target exceeded", time: "Target 115%" }
                  ].map((note, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2 + i * 0.3 }}
                      className="p-4 bg-white/[0.02] border border-white/5 flex flex-col gap-1"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-bold text-trimly-gold/60 uppercase tracking-widest">{note.label}</span>
                        <span className="text-[7px] text-white/20 font-mono">{note.time}</span>
                      </div>
                      <p className="text-[10px] text-white/60 font-light">{note.text}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-white/20 uppercase font-black">Daily Rev</span>
                    <span className="text-xl font-display text-white">$1,482.00</span>
                  </div>
                  <div className="px-4 py-2 bg-trimly-gold/10 rounded-full border border-trimly-gold/20">
                    <span className="text-[8px] font-bold text-trimly-gold uppercase tracking-widest">+24.8%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-20 z-20 p-6 bg-trimly-dark border border-white/10 rounded-sm shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                <BarChart3 className="text-green-500 w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] text-white/20 uppercase font-bold">Optimization</span>
                <span className="text-xs font-display text-white">Neural Load: 12%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute right-12 bottom-12 hidden lg:flex flex-col gap-6 text-right z-20">
        {[
          { label: "Bookings Synced", val: "2,841" },
          { label: "Revenue Saved", val: "$12.4k" },
          { label: "Response Time", val: "0.1s" }
        ].map((m, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3 + i * 0.2 }}
            className="flex flex-col"
          >
            <span className="text-trimly-gold font-display text-2xl tracking-tighter">{m.val}</span>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/40">{m.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function RealitySection() {
  const points = [
    { label: "Missed calls become missed income.", icon: <X className="text-red-500/40" />, rotation: -2, delay: 0.2 },
    { label: "Customers disappear without follow-ups.", icon: <X className="text-red-500/40" />, rotation: 1.5, delay: 0.4 },
    { label: "Empty slots in the schedule is leakage.", icon: <X className="text-red-500/40" />, rotation: -1, delay: 0.1 },
    { label: "PAPER NOTES & MANUAL STRESS.", icon: <X className="text-red-500/40" />, rotation: 3, delay: 0.3 },
  ];

  return (
    <section id="reality" className="py-40 bg-trimly-black relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-trimly-gold/[0.02] mix-blend-overlay" />
      <div className="scanline" />
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-white h-full" />
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
        >
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.6em] mb-10 block opacity-50">Industrial Chaos</span>
          <h2 className="text-6xl md:text-8xl font-display leading-[0.85] mb-12 tracking-tighter uppercase">
            GREAT BARBERS <br /> <span className="text-white/10">LOSE CLIENTS</span> <br /> EVERY DAY.
          </h2>
          <p className="text-white/40 text-xl font-light max-w-sm leading-relaxed italic">
            Manual management is the silent tax on your ambition. Every missed call is a client in another shop's chair.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute inset-0 bg-red-500/[0.03] blur-[150px] animate-pulse" />
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6 relative z-10"
          >
            {points.map((point, i) => (
              <motion.div
                key={i}
                variants={revealVariants}
                className="p-10 border border-white/5 bg-trimly-dark/40 backdrop-blur-sm group hover:bg-red-500/[0.05] hover:border-red-500/30 transition-all duration-700"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xl md:text-2xl font-display text-white/30 group-hover:text-white transition-colors">"{point.label}"</p>
                  <div className="group-hover:rotate-180 transition-transform duration-700 text-red-500/40">{point.icon}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TransformationSection() {
  return (
    <section id="transformation" className="py-48 bg-trimly-dark relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,157,95,0.05)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-trimly-gold/50 to-transparent animate-scan" style={{ animation: 'scan 4s linear infinite' }} />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <motion.span 
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            className="text-[10px] font-bold text-trimly-gold uppercase tracking-[0.8em] mb-8 block transition-all"
          >
            The Transition
          </motion.span>
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            className="text-6xl md:text-8xl font-display leading-tight tracking-tighter uppercase relative"
          >
            Trimly <span className="text-white/20">Takes Over.</span>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-1 bg-trimly-gold origin-center"
            />
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          { [
            { title: "AI Receptionist", desc: "Instantly handles every call and DM in your brand voice. No more missed opportunities while you're deep in a cut.", stat: "24/7 Availability" },
            { title: "Smart Rebooking", desc: "Automated sequences that win back customers using predictive neural scheduling. Your schedule fills itself.", stat: "+32% Retention" },
            { title: "Luxury CRM", desc: "Knows your clients better than they know themselves. Personalization at scale that builds deep loyalty.", stat: "Verified Growth" },
          ].map((item, i) => (
            <TiltCard key={i} className="h-full">
              <motion.div
                variants={revealVariants}
                className="group p-12 bg-trimly-gray border border-white/5 hover:border-trimly-gold/30 h-full transition-all duration-1000 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-trimly-gold/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-trimly-gold mb-12">{item.stat}</div>
                <h3 className="text-3xl font-display mb-6 group-hover:text-trimly-gold-light transition-colors">{item.title}</h3>
                <p className="text-white/40 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AtmosphereSection() {
  return (
    <section className="relative h-[120vh] flex items-center justify-center overflow-hidden bg-trimly-black">
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <div className="relative w-full h-full">
          <motion.div 
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="absolute inset-0 bg-trimly-black z-10 origin-top"
          />
          <img 
            src={IMAGE_TOOLS} 
            alt="Luxury"
            className="w-full h-full object-cover brightness-[0.15] grayscale group-hover:scale-110 transition-transform duration-[4s]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-trimly-black via-trimly-black/60 to-trimly-black" />
        <div className="absolute inset-0 vignette opacity-80" />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.span variants={revealVariants} className="text-[10px] font-bold text-trimly-gold uppercase tracking-[1em] mb-12 block">The Modern Artisan</motion.span>
          <motion.h2 variants={revealVariants} className="text-5xl md:text-8xl font-display leading-[0.9] tracking-tighter mb-12 uppercase">
            NOT JUST SOFTWARE. <br /> <span className="text-white italic font-light lowercase">your</span> IDENTITY.
          </motion.h2>
          <motion.p variants={revealVariants} className="text-white/40 text-xl font-light mb-16 leading-relaxed italic max-w-2xl mx-auto border-l border-trimly-gold/30 pl-8">
            "We didn't build Trimly for everyone. We built it for the shops that treat barbering as high-art. For the owners who understand that luxury is found in the details—both in the chair and in the back-office."
          </motion.p>
          <motion.div variants={revealVariants} className="flex flex-wrap justify-center gap-16 mt-24">
            {[
              { label: "Community", val: "Loyalty" },
              { label: "Atmosphere", val: "Premium" },
              { label: "Confidence", val: "Culture" }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-4 text-center">
                <div className="w-1.5 h-1.5 bg-trimly-gold rounded-full shadow-[0_0_15px_rgba(197,157,95,0.8)]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-white/70">{s.val}</span>
                <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function DashboardSection() {
  const sidebarItems = [
    { icon: <LayoutDashboard size={14} />, label: "Dashboard", active: true },
    { icon: <Users size={14} />, label: "Clients" },
    { icon: <Calendar size={14} />, label: "Bookings" },
    { icon: <MessageSquare size={14} />, label: "AI Receptionist" },
    { icon: <Star size={14} />, label: "Reviews" },
    { icon: <Zap size={14} />, label: "Campaigns" },
    { icon: <Settings size={14} />, label: "Automations" },
    { icon: <TrendingUp size={14} />, label: "Analytics" },
  ];

  const stats = [
    { label: "Bookings Today", val: "32", change: "+12%", trend: "up" },
    { label: "Repeat Clients", val: "84%", change: "+3.2%", trend: "up" },
    { label: "AI Recovered", val: "14", change: "2 active", trend: "neutral" },
    { label: "Monthly Income", val: "$42.8k", change: "+24%", trend: "up" },
  ];

  return (
    <section id="dashboard" className="py-60 bg-trimly-black px-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(197,157,95,0.03)_0%,transparent_50%)]" />
      <div className="absolute bottom-0 left-0 w-full h-[400px] bg-gradient-to-t from-trimly-gold/10 opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-40">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-bold text-trimly-gold uppercase tracking-[1em] mb-8 block"
          >
            The Operating System
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-display leading-[0.9] tracking-tighter uppercase">
            A PLATFORM <br /> <span className="text-white/20">WORTHY OF YOUR</span> ART.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Dashboard UI Container */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12 perspective-1000"
          >
            <div className="glass-card rounded-xl overflow-hidden shadow-[0_80px_200px_rgba(0,0,0,1)] border border-white/5 relative glow-gold min-h-[700px] flex">
              {/* Sidebar Overlay */}
              <div className="w-60 border-r border-white/5 bg-white/[0.01] p-8 hidden md:flex flex-col gap-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-6 h-6 bg-trimly-gold rounded-sm flex items-center justify-center">
                    <Scissors size={12} className="text-trimly-black" />
                  </div>
                  <span className="text-xs font-display font-bold tracking-widest uppercase">Trimly</span>
                </div>
                
                <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <div 
                      key={item.label}
                      className={`flex items-center gap-4 px-4 py-3 rounded-sm transition-all duration-300 group cursor-pointer ${
                        item.active ? "bg-white/5 text-white" : "text-white/30 hover:bg-white/[0.02] hover:text-white/60"
                      }`}
                    >
                      <span className={item.active ? "text-trimly-gold" : "text-current group-hover:text-trimly-gold/60"}>
                        {item.icon}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                    </div>
                  ))}
                </nav>

                <div className="mt-auto">
                  <div className="p-4 bg-trimly-gold/5 border border-trimly-gold/10 rounded-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-[8px] font-bold text-trimly-gold uppercase tracking-widest">System Health</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-trimly-gold/40" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main App Content */}
              <div className="flex-1 flex flex-col">
                {/* Dashboard Header */}
                <header className="h-20 border-b border-white/5 px-10 flex items-center justify-between">
                  <div className="flex items-center gap-6 text-white/20">
                    <Search size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Search enterprise...</span>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="flex gap-4">
                      <div className="relative">
                        <Bell size={16} className="text-white/30" />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-trimly-gold rounded-full border-2 border-trimly-black" />
                      </div>
                      <Settings size={16} className="text-white/30" />
                    </div>
                    <div className="w-px h-6 bg-white/5" />
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-bold text-white uppercase tracking-widest">Empire Studio</span>
                        <span className="text-[8px] text-white/20 font-mono">ID: 8824-ALPH</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                    </div>
                  </div>
                </header>

                {/* Dashboard Viewport */}
                <div className="p-10 flex-1 overflow-auto space-y-10 custom-scrollbar">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                      <motion.div 
                        key={s.label}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="p-6 bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group"
                      >
                        <div className="flex justify-between items-start mb-6">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{s.label}</span>
                          <span className={`text-[8px] font-mono ${s.trend === "up" ? "text-green-500" : "text-white/40"}`}>{s.change}</span>
                        </div>
                        <div className="text-3xl font-display text-white group-hover:text-trimly-gold transition-colors flex items-baseline gap-1">
                          <motion.span
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                          >
                            {s.val}
                          </motion.span>
                          <span className="text-[10px] text-white/10 animate-pulse font-mono tracking-tighter">AI_TRACKED</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Main Visual Panels */}
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Activity Feed */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em]">Live Activity Feed</h3>
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500/20 animate-pulse" />
                          <span className="text-[8px] font-mono text-white/20">REAL_TIME_SYNC</span>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { icon: <Scissors size={14} />, title: "New Booking Confirmed", user: "Classic Fade // Alex Morris", time: "Just now", type: "booking" },
                          { icon: <MessageSquare size={14} />, title: "AI Assistant Replied", user: "Missed Call // +1 (212) 555-0128", time: "2m ago", type: "ai" },
                          { icon: <Zap size={14} />, title: "Automation Triggered", user: "Birthday Campaign // David K.", time: "15m ago", type: "campaign" },
                          { icon: <Star size={14} />, title: "5-Star Review Received", user: "Client: Julian James", time: "1h ago", type: "review" },
                        ].map((act, i) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + i * 0.1 }}
                            className="p-6 bg-white/[0.01] border border-white/5 rounded-sm flex items-center gap-6 group hover:bg-white/[0.03] transition-colors"
                          >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/5 ${
                              act.type === "ai" ? "bg-trimly-gold/10 text-trimly-gold" : "bg-white/5 text-white/40"
                            }`}>
                              {act.icon}
                            </div>
                            <div className="flex-1">
                              <div className="text-[10px] font-bold text-white uppercase tracking-widest mb-1">{act.title}</div>
                              <div className="text-[9px] text-white/30 font-medium">{act.user}</div>
                            </div>
                            <div className="text-[8px] font-mono text-white/10 uppercase">{act.time}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* AI Receptionist Simulation */}
                    <div className="space-y-6">
                      <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em]">AI Receptionist Live</h3>
                      <TiltCard className="h-full">
                        <div className="bg-trimly-black/40 border border-white/5 rounded-sm h-[400px] flex flex-col group/card relative overflow-hidden">
                          <div className="absolute inset-0 bg-trimly-gold/[0.01] opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />
                          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02] relative z-10 transition-colors group-hover/card:bg-trimly-gold/[0.03]">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                              <span className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Active Call</span>
                            </div>
                            <span className="text-[8px] font-mono text-white/20">00:42</span>
                          </div>
                        <div className="flex-1 p-6 space-y-6 overflow-hidden">
                          <div className="space-y-2">
                            <span className="text-[7px] font-bold text-white/20 uppercase">Caller</span>
                            <div className="p-3 bg-white/5 rounded-sm text-[10px] text-white/70 leading-relaxed max-w-[80%]">
                              "Hey, do you have any openings for a beard trim tomorrow afternoon?"
                            </div>
                          </div>
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 2 }}
                            className="space-y-2 flex flex-col items-end"
                          >
                            <span className="text-[7px] font-bold text-trimly-gold uppercase">Trimly AI</span>
                            <div className="p-3 bg-trimly-gold/10 border border-trimly-gold/20 rounded-sm text-[10px] text-trimly-gold/80 leading-relaxed max-w-[80%]">
                              "Looking through the schedule... We have a 2:45 PM and a 4:30 PM with Marco. Would either of those work for you?"
                            </div>
                          </motion.div>
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 4 }}
                            className="space-y-2"
                          >
                            <span className="text-[7px] font-bold text-white/20 uppercase">Caller</span>
                            <div className="p-3 bg-white/5 rounded-sm text-[10px] text-white/70 leading-relaxed max-w-[80%]">
                              "2:45 PM sounds perfect. Let's do it."
                            </div>
                          </motion.div>
                        </div>
                          <div className="p-4 bg-trimly-gold/10 border-t border-trimly-gold/20 relative z-10">
                            <div className="text-[9px] font-black text-trimly-gold uppercase tracking-[0.2em] animate-pulse">
                              Booking confirmed during call...
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-12 grid md:grid-cols-3 gap-12 mt-20">
            {[
              { title: "Everything Connected.", desc: "Your calls, bookings, payments, and client history are unified in one central intelligence hub." },
              { title: "Zero Data Silos.", desc: "Information flows instantly between modules. When a call ends, your schedule is already updated." },
              { title: "Pure Performance.", desc: "Optimized for high-volume shops where seconds matter and missed details cost revenue." },
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="border-t border-white/10 pt-10"
              >
                <h4 className="text-xl font-display uppercase mb-6 tracking-tight">{card.title}</h4>
                <p className="text-white/30 text-sm leading-relaxed font-light">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section className="py-60 bg-trimly-black relative px-6 border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-40">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            className="text-5xl md:text-8xl font-display uppercase tracking-tight leading-[0.9]"
          >
            THE ARTISAN <br /> <span className="text-white/20">RECORDS.</span>
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            transition={{ delay: 0.2 }}
            className="text-trimly-gold text-[10px] font-bold uppercase tracking-[0.6em] mt-10"
          >
            Verified Network Transformations
          </motion.p>
        </div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-32 text-center"
        >
          {[
            { val: "120%", label: "Revenue Delta", sub: "Avg shop increase" },
            { val: "4.98", label: "Client Sentiment", sub: "Across 4,000+ Reviews" },
            { val: "1.4k", label: "Operational Hours", sub: "Saved per year / shop" }
          ].map((stat, i) => (
            <motion.div key={stat.label} variants={revealVariants} className="group cursor-default">
              <div 
                className="text-8xl lg:text-9xl font-display text-white mb-10 tracking-tighter group-hover:text-trimly-gold transition-colors duration-1000"
              >
                {stat.val}
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-trimly-gold mb-4">{stat.label}</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 italic">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PricingSection({ onCTA }: { onCTA: () => void }) {
  const tiers = [
    { name: "Atmosphere", price: "$42", desc: "For solo artisans establishing their presence.", features: ["AI Receptionist (Basic)", "Smart SMS Bookings", "Review Guard", "Standard CRM"] },
    { name: "Operational", price: "$169", desc: "For growing shops scaling their culture.", features: ["Retention Engine", "Financial Metrics", "Team Indexing", "Neural Marketing Suite"], popular: true },
    { name: "Empire", price: "$299", desc: "For elite groups commanding multi-locations.", features: ["Concierge Hardware Setup", "Custom AI Voice Clone", "Enterprise Alpha Reports", "24/7 Priority Support"] },
  ];

  return (
    <section id="pricing" className="py-60 bg-trimly-black relative px-6 border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,157,95,0.03)_0%,transparent_40%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-40">
          <motion.span 
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            className="text-[10px] font-bold text-trimly-gold uppercase tracking-[0.8em] mb-10 block"
          >
            The Investment
          </motion.span>
          <motion.h2 variants={revealVariants} initial="hidden" whileInView="visible" className="text-6xl md:text-8xl font-display leading-tight tracking-tighter uppercase">SCALE THE <br /> <span className="text-white/20">CRAFT.</span></motion.h2>
          <motion.p variants={revealVariants} initial="hidden" whileInView="visible" className="text-white/30 font-bold uppercase tracking-[0.5em] text-[10px] mt-8">Transparent Pricing. Zero Friction. Maximum Leverage.</motion.p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          className="grid lg:grid-cols-3 gap-10"
        >
          {tiers.map((tier, i) => (
            <TiltCard key={tier.name} className="h-full">
              <motion.div
                variants={revealVariants}
                className={`p-16 border bg-trimly-dark/40 flex flex-col justify-between h-full transition-all duration-1000 group ${
                  tier.popular ? "border-trimly-gold/40 shadow-[0_0_80px_rgba(197,157,95,0.08)]" : "border-white/5"
                }`}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.5em] text-trimly-gold mb-12">{tier.name}</div>
                  <div className="text-8xl font-display mb-12 tracking-tighter group-hover:text-trimly-gold transition-colors">{tier.price}<span className="text-sm text-white/20 font-sans tracking-normal font-light">/mo</span></div>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] mb-16 leading-relaxed">{tier.desc}</p>
                  <div className="w-full h-px bg-white/5 mb-16" />
                  <ul className="space-y-8 mb-20">
                    {tier.features.map(f => (
                      <li key={f} className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-trimly-gold/20" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={onCTA}
                  className={`w-full py-8 text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-700 ${
                    tier.popular ? "bg-trimly-gold text-trimly-black shadow-xl shadow-trimly-gold/20 hover:scale-[1.02]" : "border border-white/10 hover:bg-white hover:text-trimly-black"
                  }`}
                >
                  Initialize {tier.name}
                </button>
              </motion.div>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTASection({ onCTA }: { onCTA: () => void }) {
  return (
    <section className="py-80 bg-trimly-black relative px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(197,157,95,0.1)_0%,transparent_70%)]" />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.span variants={revealVariants} className="text-[10px] font-bold text-trimly-gold uppercase tracking-[1em] mb-12 block">The Legacy Protocol</motion.span>
          <motion.h2 variants={revealVariants} className="text-6xl md:text-[10rem] font-display leading-[0.8] tracking-tighter mb-16 uppercase">
            YOUR ERA <br /> <span className="text-white/20">STARTS NOW.</span>
          </motion.h2>
          <motion.p variants={revealVariants} className="text-2xl text-white/40 mb-24 font-light max-w-xl mx-auto leading-relaxed italic border-x border-white/5 px-12">
            "Stop fighting the system. Become the system. Let Trimly handle the noise while you craft the signal."
          </motion.p>
          <motion.div variants={revealVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <input 
              type="email" 
              placeholder="YOUR STUDIO EMAIL"
              className="w-full sm:w-[400px] bg-trimly-dark border border-white/10 px-10 py-8 text-[11px] font-bold uppercase tracking-[0.5em] focus:border-trimly-gold outline-none transition-all duration-1000 shadow-2xl glass-card"
            />
            <GlowButton onClick={onCTA} className="w-full sm:w-auto px-16 py-8 bg-trimly-gold text-trimly-black font-black uppercase tracking-[0.4em] text-[11px] hover:scale-[1.05] transition-all duration-700 shadow-2xl shadow-trimly-gold/20">
              Join the Vanguard
            </GlowButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-trimly-black py-24 px-6 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-6 h-6 bg-trimly-gold flex items-center justify-center rounded-sm">
              <Scissors className="text-trimly-black w-3 h-3" />
            </div>
            <span className="font-display text-xl font-bold tracking-widest uppercase">Trimly</span>
          </div>
          <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.4em] max-w-xs">
            Designing the architecture <br /> of modern barbering.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-10 text-[9px] font-black uppercase tracking-[0.3em] text-white/40">
          <a href="#" className="hover:text-trimly-gold transition-colors">Experience</a>
          <a href="#" className="hover:text-trimly-gold transition-colors">Intelligence</a>
          <a href="#" className="hover:text-trimly-gold transition-colors">Infrastructure</a>
          <a href="#" className="hover:text-trimly-gold transition-colors">Press</a>
          <a href="#" className="hover:text-trimly-gold transition-colors">Legal</a>
        </div>

        <div className="flex flex-col gap-2 items-center md:items-end">
          <div className="text-white/10 text-[9px] font-mono tracking-widest">TRIM_OS v1.0.4_STABLE</div>
          <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest">© {new Date().getFullYear()} TRIMLY INC.</div>
        </div>
      </div>
    </footer>
  );
}

function MobileMenu({ onClose, onLogin }: { onClose: () => void, onLogin: () => void }) {
  return (
    <motion.div
      initial={{ clipPath: "circle(0% at 100% 0%)" }}
      animate={{ clipPath: "circle(150% at 100% 0%)" }}
      exit={{ clipPath: "circle(0% at 100% 0%)" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-trimly-black flex flex-col items-center justify-center p-6 lg:hidden"
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-2 text-white/60 hover:text-white"
      >
        <X size={28} strokeWidth={1.5} />
      </button>

      <div className="flex flex-col items-center gap-10 mt-10">
        {[
          { name: "Reality", href: "#reality" },
          { name: "Intelligence", href: "#dashboard" },
          { name: "Investment", href: "#pricing" }
        ].map((item) => (
          <motion.a
            key={item.name}
            href={item.href}
            onClick={onClose}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl font-display uppercase tracking-tighter hover:text-trimly-gold transition-colors"
          >
            {item.name}
          </motion.a>
        ))}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => {
            onClose();
            onLogin();
          }}
          className="mt-12 px-16 py-5 bg-trimly-gold text-trimly-black font-black uppercase tracking-[0.2em] text-[10px] rounded-sm shadow-2xl shadow-trimly-gold/20"
        >
          Initialize
        </motion.button>
      </div>
    </motion.div>
  );
}


