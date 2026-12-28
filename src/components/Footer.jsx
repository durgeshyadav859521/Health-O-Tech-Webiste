import { MapPin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="relative bg-white border-t-2 border-[#141414] text-[#141414] pt-14 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b-2 border-[#141414] items-start">
          
          {/* Col 1: Brand & Identity (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#141414] p-1 bg-[var(--accent-mint)] shadow-[2px_2px_0px_#141414]">
                <img src="/logo.png" alt="Health-O-Tech" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg text-[#141414] tracking-[-0.02em] block">
                  HEALTH<span className="text-[var(--accent-sky)]">-O-</span>TECH
                </span>
                <span className="font-sans-body text-[10px] text-[#141414] uppercase tracking-[0.18em] font-bold block -mt-0.5">
                  Health Informatics Club
                </span>
              </div>
            </div>

            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-sm">
              VIT Bhopal University's premier technical initiative pioneering biomedical engineering, clinical AI diagnostics, and bio-sensor IoT systems.
            </p>
          </div>

          {/* Col 2: Campus Headquarters (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#141414]">
              Campus Headquarters
            </h4>

            <div className="flex flex-col gap-3 font-sans-body text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 nb-icon-circle bg-[var(--accent-lavender)] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#141414]" />
                </div>
                <div className="text-[var(--text-muted)] leading-relaxed">
                  <span className="font-bold text-[#141414] block mb-0.5">VIT Bhopal University</span>
                  Bhopal-Indore Highway, Kothrikalan, Sehore, Madhya Pradesh – 466114
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs">
                <div className="w-7 h-7 nb-icon-circle bg-[var(--accent-mint)] flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#141414]" />
                </div>
                <a
                  href="mailto:healthotech@vitbhopal.ac.in"
                  className="text-[#141414] font-semibold hover:underline"
                >
                  healthotech@vitbhopal.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Copyright & Rights Reserved (3 cols, right-aligned on desktop) */}
          <div className="lg:col-span-3 flex flex-col lg:items-end justify-center gap-1 font-sans-body text-xs text-[var(--text-muted)] pt-2 lg:pt-0">
            <p className="text-[#141414] font-bold tabular-nums">© {new Date().getFullYear()} Health-O-Tech Club</p>
            <p className="font-medium">VIT Bhopal University</p>
            <p className="text-[11px] text-[var(--text-muted)]">All rights reserved.</p>
          </div>

        </div>

        {/* Bottom Centered Credits */}
        <div className="pt-8 flex items-center justify-center font-sans-body text-xs font-semibold text-[#141414]">
          <p className="flex items-center gap-1.5 nb-badge bg-[var(--bg)] px-4 py-1.5">
            <span>Engineered with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by HOT Technical Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;