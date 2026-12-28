import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden px-4 py-16 selection:bg-[var(--accent-mint)] selection:text-[#141414]">
      <div className="relative z-10 max-w-lg w-full text-center flex flex-col items-center nb-card bg-white p-8 sm:p-12">
        <h1 className="font-display text-7xl sm:text-8xl font-extrabold tracking-[-0.02em] text-[#141414] tabular-nums mb-3 px-6 py-2 rounded-2xl bg-[var(--accent-lavender)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414]">
          404
        </h1>

        <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#141414] uppercase mt-2 mb-3">
          Page Not Found
        </h2>

        <p className="font-sans-body text-[var(--text-muted)] font-medium text-xs sm:text-sm leading-relaxed max-w-md mb-8">
          The neural coordinate or genomic sequence you are attempting to access does not exist in this system database.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 nb-pill bg-[var(--accent-mint)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm tracking-tight nb-interactive"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
