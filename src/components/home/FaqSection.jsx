import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, UserCheck, Cpu, Calendar, Award, Plus, Minus, MessageCircleQuestion } from 'lucide-react';
import { smoothScrollTo } from '../../lib/utils';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(-1);

  const faqs = [
    {
      idx: '01',
      category: 'ABOUT THE CLUB',
      icon: Compass,
      iconBg: 'bg-[var(--accent-sky)]',
      q: 'What does Health-O-Tech actually do during the semester?',
      a: "We're a student-run club at VIT Bhopal working at the intersection of tech and healthcare. Depending on the team you join, you might help build club web projects, design event posters, manage content and reels, anchor sessions, handle PR/outreach, or organize campus events like Run Riot, awareness seminars, and hackathons.",
      tag: 'Student-Led Community',
    },
    {
      idx: '02',
      category: 'JOINING & ELIGIBILITY',
      icon: UserCheck,
      iconBg: 'bg-[var(--accent-mint)]',
      q: "I'm from a non-CS or non-biology branch — can I still apply?",
      a: "Yes. Our club has 7 teams — Technical, Design, Content, Social Media, Anchoring, Event Management, and PR & Outreach — so we welcome students from any branch or year. You don't need prior medical knowledge; basic interest in your chosen team and a willingness to show up and contribute is enough.",
      tag: 'Open to All Branches',
    },
    {
      idx: '03',
      category: 'RECRUITMENT',
      icon: Cpu,
      iconBg: 'bg-[var(--accent-lavender)]',
      q: 'How and when does recruitment happen?',
      a: 'Recruitments usually open once or twice a year, announced on our official Instagram (@healthtech_vitb) and LinkedIn. The process is simple: fill out the registration form, pick your preferred team(s), and go through a short task or casual interview with the team leads.',
      tag: 'Form + Short Interview',
    },
    {
      idx: '04',
      category: 'TIME & COMMITMENT',
      icon: Calendar,
      iconBg: 'bg-[var(--accent-amber)]',
      q: 'How much time does it take, and will it clash with classes or exams?',
      a: 'Most weeks only require a couple of hours for team tasks or short meetings, usually scheduled outside class hours. Activity picks up briefly before major events like AdVITya or Run Riot, and we keep things light around CATs and FATs so academics always come first.',
      tag: 'Flexible Schedule',
    },
    {
      idx: '05',
      category: 'EVENTS & ACTIVITIES',
      icon: Award,
      iconBg: 'bg-[var(--accent-rose)]',
      q: 'Can non-members join your events, marathons, and Strava club?',
      a: 'Definitely. Our events — like Run Riot, awareness seminars, quizzes, and hackathons — are open to all VIT Bhopal students, and anyone can join our Strava club to track runs and fitness activities with the community. Participation certificates are provided for eligible events.',
      tag: 'Open Campus Events',
    },
  ];

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-12 lg:gap-y-6 items-start">
        {/* Header (First on Mobile & Desktop Left Col) */}
        <div className="order-1 lg:col-span-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 bg-[var(--accent-lavender)] nb-badge font-sans-body text-xs font-extrabold uppercase tracking-wider text-[#141414]">
            <MessageCircleQuestion className="w-4 h-4" />
            <span>Quick Answers</span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4 leading-tight">
            Frequently Asked{' '}
            <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
              Questions
            </span>
          </h2>

          <p className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed">
            Everything you need to know about joining Health-O-Tech, collaborating on biomedical projects, and competing in hackathons.
          </p>
        </div>

        {/* Clean Interactive Accordion (After Header on Mobile, Right Col on Desktop) */}
        <div className="order-2 lg:col-span-7 lg:row-span-2 flex flex-col gap-3.5">
          {faqs.map((faq, idx) => {
            const IconComponent = faq.icon;
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.q}
                className={`nb-card-sm transition-colors duration-150 overflow-hidden ${
                  isOpen ? 'bg-white' : 'bg-white/95 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 nb-icon-circle ${faq.iconBg} text-[#141414] flex items-center justify-center shrink-0`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-sm sm:text-base text-[#141414] tracking-[-0.01em] leading-snug">
                        {faq.q}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 nb-icon-circle flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-[var(--accent-mint)]' : 'bg-[var(--bg)]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#141414]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#141414]" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.25, 1, 0.5, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                        <div className="pt-4 border-t-2 border-[#141414]/15">
                          <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                            {faq.a}
                          </p>
                          <span className="inline-block font-sans-body font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[#141414] text-[#141414]">
                            {faq.tag}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick Help Card (After Questions on Mobile, Under Header in Left Col on Desktop) */}
        <div className="order-3 lg:col-span-5">
          <div className="nb-card-sm bg-white p-5">
            <p className="font-display font-extrabold text-sm text-[#141414] mb-1">
              Still have a question?
            </p>
            <p className="font-sans-body text-xs text-[var(--text-muted)] leading-relaxed mb-4">
              Reach out directly through our Health & Wellness Inquiry Desk below and our coordinators will get back to you.
            </p>
            <button
              type="button"
              onClick={() => smoothScrollTo('join')}
              className="px-4 py-2.5 nb-pill bg-[var(--accent-sky)] text-[#141414] font-sans-body font-extrabold text-xs nb-interactive cursor-pointer"
            >
              Ask the Coordinators
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
