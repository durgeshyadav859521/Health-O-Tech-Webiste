import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  CheckCircle2, 
  HeartPulse,
  Check,
  ChevronDown,
  Mail
} from 'lucide-react';
import { InstagramIcon } from '../ui/Icons';

const SUBJECT_OPTIONS = [
  { value: 'club-info', label: 'Club Information & Membership' },
  { value: 'project-submission', label: 'Project Submission / Technical Showcase' },
  { value: 'project-query', label: 'Project Query & Technical Collaboration' },
  { value: 'events', label: 'Event Related Query' },
  { value: 'research', label: 'Research Related Query' },
  { value: 'faculty-mentorship', label: 'Faculty & Academic Mentorship' },
  { value: 'alumni-update', label: 'Alumni Status & Team Data Update' },
  { value: 'general', label: 'General Club Inquiry' },
  { value: 'recruitment', label: 'Recruitment & Team Expansion' },
];

function getSubjectFromSearch(search) {
  const param = new URLSearchParams(search).get('subject');
  return param && SUBJECT_OPTIONS.some((opt) => opt.value === param) ? param : 'club-info';
}

export default function JoinSection() {
  const location = useLocation();
  const [prevSearch, setPrevSearch] = useState(location.search);
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    subject: getSubjectFromSearch(location.search),
    graduationYear: '',
    currentStatus: '',
    message: '',
  }));
  const [submitted, setSubmitted] = useState(false);
  const [emailLinks, setEmailLinks] = useState({ gmail: '', mailto: '' });

  if (location.search !== prevSearch) {
    setPrevSearch(location.search);
    const nextSubject = getSubjectFromSearch(location.search);
    setFormData((prev) => ({ ...prev, subject: nextSubject }));
  }

  const benefits = [
    'Access to embedded bio-sensors & IoT development hardware',
    'Mentorship for IEEE research papers & national hackathons',
    'Hands-on organizing experience in flagship marathons like Run Riot',
    'Cross-disciplinary teamwork across engineering & health informatics',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const trimmedGradYear = formData.graduationYear.trim();
    const trimmedCurrentStatus = formData.currentStatus.trim();
    if (!trimmedName || !trimmedEmail) return;

    const selectedSubject =
      SUBJECT_OPTIONS.find((opt) => opt.value === formData.subject)?.label ||
      'General Club Inquiry';

    const alumniDetails =
      formData.subject === 'alumni-update'
        ? `\nGraduation Year / Batch: ${trimmedGradYear || 'Not specified'}\nCurrent Role / Organization: ${trimmedCurrentStatus || 'Not specified'}`
        : '';

    const mailSubject = encodeURIComponent(`[Health-O-Tech] ${selectedSubject} — ${trimmedName}`);
    const mailBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${selectedSubject}${alumniDetails}\n\nMessage:\n${trimmedMessage || '(No additional message provided)'}`
    );
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=healthotech@vitbhopal.ac.in&su=${mailSubject}&body=${mailBody}`;
    const gmailUrl = `https://accounts.google.com/AccountChooser?continue=${encodeURIComponent(gmailComposeUrl)}`;
    const mailtoUrl = `mailto:healthotech@vitbhopal.ac.in?subject=${mailSubject}&body=${mailBody}`;

    setFormData((prev) => ({
      ...prev,
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    }));
    setEmailLinks({ gmail: gmailUrl, mailto: mailtoUrl });
    setSubmitted(true);
  };

  return (
    <section id="join" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center flex flex-col items-center mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl md:text-5xl text-[#141414] tracking-[-0.02em] mb-6 leading-tight">
              READY TO REVOLUTIONIZE <br className="hidden sm:inline" />
              <span className="inline-block mt-1 px-3 py-0.5 rounded-2xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414]">
                HEALTHCARE WITH TECHNOLOGY?
              </span>
            </h2>

            <p className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Whether you develop AI diagnostic models, design embedded sensor circuits, conduct clinical data research, or orchestrate high-energy campus events — Health-O-Tech has a place for you.
            </p>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-4">
              <a
                href="https://www.instagram.com/healthtech_vitb/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 nb-pill bg-[var(--accent-lavender)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm tracking-tight nb-interactive"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow @healthtech_vitb</span>
              </a>

              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-5 py-3 nb-pill bg-[var(--accent-sky)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm nb-interactive"
              >
                <Users className="w-4 h-4 text-[#141414]" />
                <span>Team Hierarchy</span>
              </Link>
            </div>
          </div>

          {/* 2-Column: Benefits on Left, Health Inquiry Form on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Benefits */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <h3 className="font-display font-extrabold text-lg text-[#141414] mb-1">
                Why Join{' '}
                <span className="px-2 py-0.5 rounded-lg bg-[var(--accent-mint)] border-2 border-[#141414]">
                  HOT
                </span>
                ?
              </h3>
              {benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-3 p-3.5 nb-card-sm bg-[var(--bg)]"
                >
                  <div className="w-6 h-6 nb-icon-circle bg-[var(--accent-mint)] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#141414]" />
                  </div>
                  <span className="font-sans-body text-xs sm:text-sm font-medium text-[#141414] leading-relaxed">{b}</span>
                </div>
              ))}
            </div>

            {/* Right: Health Inquiry Form */}
            <div className="lg:col-span-7 p-6 sm:p-7 nb-card bg-[var(--bg)]">
              <div className="flex items-center justify-between pb-4 border-b-2 border-[#141414] mb-5">
                <div className="flex items-center gap-2.5 font-sans-body text-xs text-[#141414]">
                  <div className="w-7 h-7 nb-icon-circle bg-[var(--accent-mint)] flex items-center justify-center">
                    <HeartPulse className="w-4 h-4 text-[#141414]" />
                  </div>
                  <span className="uppercase tracking-wider font-extrabold">Health & Wellness Inquiry Desk</span>
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center flex flex-col items-center"
                >
                  <div className="w-14 h-14 nb-icon-circle bg-[var(--accent-mint)] text-[#141414] flex items-center justify-center mb-4">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-[#141414] mb-2">
                    Ready to Send Your Inquiry
                  </h4>
                  <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] max-w-sm mb-6 leading-relaxed">
                    Thank you, {formData.name}. Choose how you would like to send your pre-filled message to{' '}
                    <span className="font-bold text-[#141414]">healthotech@vitbhopal.ac.in</span>:
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md mb-5">
                    <a
                      href={emailLinks.gmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 font-sans-body font-extrabold text-xs sm:text-sm px-5 py-3 nb-pill bg-[var(--accent-mint)] text-[#141414] nb-interactive"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>Open Gmail (New Tab)</span>
                    </a>
                    <a
                      href={emailLinks.mailto}
                      className="flex-1 inline-flex items-center justify-center gap-2 font-sans-body font-extrabold text-xs sm:text-sm px-5 py-3 nb-pill bg-[var(--accent-sky)] text-[#141414] nb-interactive"
                    >
                      <HeartPulse className="w-4 h-4 shrink-0" />
                      <span>Open Email App</span>
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="font-sans-body font-bold text-xs text-[#141414] underline hover:opacity-75 cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          subject: 'club-info',
                          graduationYear: '',
                          currentStatus: '',
                          message: '',
                        });
                      }}
                      className="font-sans-body font-bold text-xs text-[var(--text-muted)] underline hover:text-[#141414] cursor-pointer"
                    >
                      Start New
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 flex items-center justify-between">
                        <span>Full Name</span>
                        <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-[var(--accent-lavender)] border border-[#141414]">Required</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 nb-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 flex items-center justify-between">
                        <span>Email Address</span>
                        <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-[var(--accent-lavender)] border border-[#141414]">Required</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@vitbhopal.ac.in"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 nb-input text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 block">
                      Subject / Inquiry Type
                    </label>
                    <div className="relative">
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 nb-input text-sm appearance-none cursor-pointer pr-10 font-medium"
                      >
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-white text-[#141414]">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#141414] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {formData.subject === 'alumni-update' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 rounded-xl bg-white border-2 border-[#141414]">
                      <div>
                        <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 block">
                          Graduation Year / Batch
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 2025 / 2021-25"
                          value={formData.graduationYear}
                          onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                          className="w-full px-3.5 py-2.5 nb-input text-sm tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 block">
                          Current Role / Organization
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. SDE at XYZ / MS at ABC"
                          value={formData.currentStatus}
                          onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value })}
                          className="w-full px-3.5 py-2.5 nb-input text-sm"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="font-sans-body text-xs font-bold text-[#141414] mb-1.5 block">
                      Message / Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder={
                        formData.subject === 'alumni-update'
                          ? 'Share your former club role, LinkedIn/GitHub updates, or anything else to update in the team spreadsheet...'
                          : 'Share details about your project submission, club query, or collaboration idea...'
                      }
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 nb-input text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 nb-pill bg-[var(--accent-mint)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm tracking-tight nb-interactive cursor-pointer flex items-center justify-center gap-2"
                  >
                    <HeartPulse className="w-4 h-4" />
                    <span>Submit Health Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}
