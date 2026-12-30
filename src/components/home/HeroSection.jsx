import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Activity, ChevronDown, Sparkles } from 'lucide-react';
import { smoothScrollTo } from '../../lib/utils';

export default function HeroSection() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  // High-performance Bioluminescent Particle Field (36 particles) with High-DPI support
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let dpr = window.devicePixelRatio || 1;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const setupCanvas = () => {
      if (!canvas) return;
      dpr = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    setupCanvas();
    window.addEventListener('resize', setupCanvas);

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.6,
      speedY: -(Math.random() * 0.4 + 0.15),
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.45 + 0.25,
      color: Math.random() > 0.5 ? '#2EE59D' : Math.random() > 0.5 ? '#60A5FA' : '#C4B5FD',
    }));

    let mouseX = -1000;
    let mouseY = -1000;
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        // Reset if drifted past top
        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        // Gentle cursor push effect
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          p.x += (dx / dist) * 1.2;
          p.y += (dy / dist) * 1.2;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', setupCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen -mt-[84px] pt-28 sm:pt-32 pb-16 flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* 8-second Looping DNA Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          className={`w-full h-full object-cover filter saturate-125 contrast-110 scale-105 transition-opacity duration-700 ease-out ${
            videoReady ? 'opacity-20' : 'opacity-0'
          }`}
        >
          <source src="/dna.mp4" type="video/mp4" />
        </video>

        {/* Ambient Bioluminescent Particle Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Central Logo Emblem with Soft Neo-Brutalist Card Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-6"
        >
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-2 bg-white border-2 border-[#141414] shadow-[4px_4px_0px_#141414] overflow-hidden flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Health-O-Tech Emblem"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[-0.02em] text-[#141414] mb-6 leading-[1.12]"
        >
          WHERE{' '}
          <span className="inline-block px-3 py-0.5 rounded-2xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414]">
            BIOLOGY
          </span>{' '}
          MEETS{' '}
          <span className="inline-block px-3 py-0.5 rounded-2xl bg-[var(--accent-sky)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414] mt-2 sm:mt-0">
            TECHNOLOGY
          </span>
        </motion.h1>

        {/* Subtitle / Mission Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed mb-8 px-4"
        >
          Pioneering the next era of digital therapeutics, AI-driven diagnostics, and biomedical systems at VIT Bhopal.
          We bridge computer science with medical informatics to solve real-world healthcare challenges.
        </motion.p>

        {/* Action Call-to-Actions (CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full"
        >
          {/* Explore Domains Button */}
          <button
            type="button"
            onClick={() => smoothScrollTo('domains')}
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 nb-pill bg-[var(--accent-mint)] text-[#141414] font-sans-body font-extrabold text-sm tracking-tight nb-interactive cursor-pointer"
          >
            <Activity className="w-4 h-4 text-[#141414] group-hover:rotate-12 transition-transform" />
            <span>Explore Domains</span>
            <ArrowRight className="w-4 h-4 text-[#141414] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* View Org Chart / Team */}
          <Link
            to="/team"
            className="inline-flex items-center gap-2 px-6 py-3.5 nb-pill bg-white text-[#141414] font-sans-body font-bold text-sm nb-interactive"
          >
            <Users className="w-4 h-4 text-[#141414]" />
            <span>Meet The Team</span>
          </Link>

          {/* Upcoming & Past Events Section Trigger */}
          <button
            type="button"
            onClick={() => smoothScrollTo('events')}
            className="inline-flex items-center gap-2 px-6 py-3.5 nb-pill bg-[var(--accent-lavender)] text-[#141414] font-sans-body font-bold text-sm nb-interactive cursor-pointer group"
          >
            <Sparkles className="w-4 h-4 text-[#141414] group-hover:rotate-12 transition-transform" />
            <span>Club Events</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => smoothScrollTo('about')}
        >
          <span className="font-sans-body text-[11px] font-bold tracking-[0.2em] text-[#141414] uppercase px-3 py-1 rounded-full bg-white border-2 border-[#141414] shadow-[2px_2px_0px_#141414] group-hover:translate-y-0.5 transition-transform">
            Scroll To Discover
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5 text-[#141414]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
