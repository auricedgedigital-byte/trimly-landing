import React, { useState } from "react";
import { motion } from "motion/react";
import { Scissors, Mail, Lock, ArrowRight, Facebook, Chrome, ShieldCheck } from "lucide-react";
import { GlowButton, TiltCard, Magnetic } from "./PolishInteractions";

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

interface LoginPageProps {
  onBack: () => void;
}

export function LoginPage({ onBack }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleSendVerification = () => {
    if (!email) return;
    setIsEmailSent(true);
    // Simulate sending email
    setTimeout(() => {
      console.log("Verification email sent to:", email);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmailSent && !isVerifying) {
      setIsVerifying(true);
      return;
    }
    // Simulated login logic
    console.log("Session initialization sequence active for:", email);
  };

  return (
    <div className="min-h-screen bg-trimly-black flex flex-col relative overflow-hidden selection:bg-trimly-gold selection:text-trimly-black">
      <div className="noise opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(197,157,95,0.05)_0%,transparent_50%)]" />
      
      {/* Header Overlay */}
      <nav className="relative z-50 px-6 py-10 md:px-12 flex justify-between items-center w-full max-w-7xl mx-auto">
        <Magnetic>
          <div 
            onClick={onBack}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-trimly-gold flex items-center justify-center rounded-sm transition-transform duration-500 group-hover:rotate-[360deg]">
              <Scissors className="text-trimly-black w-4 h-4 translate-x-[1px]" />
            </div>
            <span className="font-display text-xl font-bold tracking-widest uppercase text-white">Trimly</span>
          </div>
        </Magnetic>
        
        <Magnetic>
          <button 
            onClick={onBack}
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 hover:text-white transition-colors"
          >
            Return to Protocol
          </button>
        </Magnetic>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-[480px]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <div className="text-center space-y-4">
              <motion.span 
                variants={revealVariants}
                className="text-[10px] font-bold text-trimly-gold uppercase tracking-[1em] block"
              >
                Access Portal
              </motion.span>
              <motion.h1 
                variants={revealVariants}
                className="text-4xl md:text-5xl font-display uppercase tracking-tight leading-[0.9]"
              >
                WELCOME TO <br /> <span className="text-white/20">THE VANGUARD.</span>
              </motion.h1>
            </div>

            <TiltCard className="perspective-1000">
              <motion.div 
                variants={revealVariants}
                className="glass-card border border-white/5 p-10 md:p-14 relative group overflow-hidden glow-gold"
              >
                <div className="absolute inset-0 bg-trimly-gold/[0.01] pointer-events-none" />
                
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="space-y-6">
                    <div className="space-y-2 group/input">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-[0.3em] block transition-colors group-focus-within/input:text-trimly-gold">
                          Auth Identifier (Email)
                        </label>
                        {email && !isEmailSent && (
                          <button 
                            type="button"
                            onClick={handleSendVerification}
                            className="text-[8px] font-bold text-trimly-gold uppercase tracking-widest hover:text-white transition-colors animate-pulse"
                          >
                            Verify Identity
                          </button>
                        )}
                        {isEmailSent && (
                          <div className="flex items-center gap-1.5 bg-trimly-gold/10 px-2 py-0.5 rounded-full border border-trimly-gold/20">
                            <ShieldCheck size={8} className="text-trimly-gold" />
                            <span className="text-[7px] font-bold text-trimly-gold uppercase tracking-widest">Verification Sent</span>
                          </div>
                        )}
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ARTISAN@TRIMLY.OS"
                          className="w-full bg-trimly-dark border border-white/10 px-12 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-white focus:border-trimly-gold outline-none transition-all duration-700 glass-card"
                        />
                      </div>
                    </div>

                    {isVerifying ? (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-2 group/input"
                      >
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-[0.3em] block ml-1 transition-colors group-focus-within/input:text-trimly-gold">
                          Verification Code
                        </label>
                        <div className="relative">
                          <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                          <input 
                            type="text" 
                            required
                            maxLength={6}
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}
                            placeholder="6-DIGIT CODE"
                            className="w-full bg-trimly-dark border border-white/10 px-12 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-white focus:border-trimly-gold outline-none transition-all duration-700 glass-card"
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <div className="space-y-2 group/input">
                        <div className="flex justify-between items-center px-1">
                          <label className="text-[9px] font-bold text-white/30 uppercase tracking-[0.3em] block transition-colors group-focus-within/input:text-trimly-gold">
                            Security Cipher
                          </label>
                          <button type="button" className="text-[8px] font-bold text-white/20 uppercase tracking-widest hover:text-trimly-gold transition-colors">
                            Forgot?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                          <input 
                            type="password" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••••••"
                            className="w-full bg-trimly-dark border border-white/10 px-12 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-white focus:border-trimly-gold outline-none transition-all duration-700 glass-card"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <GlowButton className="w-full py-6 bg-trimly-gold text-trimly-black font-black uppercase tracking-[0.4em] text-[11px] rounded-sm transition-all duration-700 hover:scale-[1.02] shadow-2xl shadow-trimly-gold/20 flex items-center justify-center gap-4">
                    {isVerifying ? "Confirm Identity" : isEmailSent ? "Proceed to Verification" : "Initialize Session"} <ArrowRight size={14} />
                  </GlowButton>
                </form>

                <div className="mt-12 space-y-8 relative z-10">
                  <div className="flex items-center gap-6 text-white/10">
                    <div className="flex-1 h-px bg-current" />
                    <span className="text-[8px] font-bold uppercase tracking-[0.4em] shrink-0">External Core Connection</span>
                    <div className="flex-1 h-px bg-current" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-3 px-6 py-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group">
                      <Chrome className="w-4 h-4 text-white/30 group-hover:text-trimly-gold transition-colors" />
                      <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-3 px-6 py-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group">
                      <Facebook className="w-4 h-4 text-white/30 group-hover:text-trimly-gold transition-colors" />
                      <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Facebook</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </TiltCard>

            <motion.p 
              variants={revealVariants}
              className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/20"
            >
              Don't have context? <span className="text-trimly-gold cursor-pointer hover:underline underline-offset-4">Apply for Access</span>
            </motion.p>
          </motion.div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 py-10 px-6 text-center">
        <span className="text-[8px] font-mono text-white/10 uppercase tracking-[0.4em]">Trimly Secure Environment // AES-256 E2EE ACTIVE</span>
      </footer>
    </div>
  );
}
