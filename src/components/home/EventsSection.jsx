import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import EventCard from './EventCard';
import { EVENTS_DATA } from '../../lib/eventsData';

export default function EventsSection() {
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const [activePhotoByEvent, setActivePhotoByEvent] = useState({});
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const totalEvents = EVENTS_DATA.length;

  const paginate = useCallback(
    (newDirection) => {
      setDirection(newDirection);
      setActiveEventIdx((prev) => (prev + newDirection + totalEvents) % totalEvents);
    },
    [totalEvents]
  );

  // 7-Second Automatic Progression Timer (resets when user switches event or opens lightbox)
  useEffect(() => {
    if (previewPhoto) return undefined;
    const timer = setInterval(() => {
      paginate(1);
    }, 7000);
    return () => clearInterval(timer);
  }, [activeEventIdx, previewPhoto, paginate]);

  // Close fullscreen lightbox on Escape key
  useEffect(() => {
    if (!previewPhoto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewPhoto]);

  // Touch & Mouse Drag / Swipe Handler
  const handleDragEnd = (e, { offset, velocity }) => {
    if (offset.x < -60 || velocity.x < -400) {
      paginate(1);
    } else if (offset.x > 60 || velocity.x > 400) {
      paginate(-1);
    }
  };

  const currentEvent = EVENTS_DATA[activeEventIdx];
  const currentPhotoIdx = activePhotoByEvent[currentEvent.id] || 0;

  const handleSelectPhoto = (pIdx) => {
    setActivePhotoByEvent((prev) => ({
      ...prev,
      [currentEvent.id]: pIdx,
    }));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 320 : -320,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
        opacity: { duration: 0.45 },
        scale: { duration: 0.45 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 320 : -320,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 },
      },
    }),
  };

  return (
    <section id="events" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          Featured{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Events
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Ordered from latest to earliest — explore our marathons, awareness seminars, hackathons, and flagship sessions at VIT Bhopal.
        </motion.p>
      </div>

      {/* Quick Jump Pills (Newest → Oldest) */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {EVENTS_DATA.map((ev, idx) => {
          const isActive = idx === activeEventIdx;
          return (
            <button
              key={ev.id}
              type="button"
              onClick={() => {
                setDirection(idx > activeEventIdx ? 1 : -1);
                setActiveEventIdx(idx);
              }}
              className={`font-sans-body text-[11px] font-bold px-3 py-1 rounded-full border-2 border-[#141414] cursor-pointer transition-[background-color,box-shadow,transform] duration-150 ${
                isActive
                  ? 'shadow-[2px_2px_0px_#141414] -translate-y-0.5 text-[#141414]'
                  : 'bg-white text-[var(--text-muted)] hover:text-[#141414]'
              }`}
              style={isActive ? { backgroundColor: ev.accentColor } : undefined}
            >
              {ev.title} {ev.edition}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* SINGLE-EVENT CAROUSEL CONTAINER (SWIPE + ARROW CONTROLS)                  */}
      {/* ========================================================================= */}
      <div className="relative w-full cursor-grab active:cursor-grabbing select-none">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentEvent.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="w-full"
          >
            <EventCard
              event={currentEvent}
              activePhotoIdx={currentPhotoIdx}
              onSelectPhoto={handleSelectPhoto}
              onOpenLightbox={setPreviewPhoto}
              activeEventIdx={activeEventIdx}
              totalEvents={totalEvents}
              onPrev={() => paginate(-1)}
              onNext={() => paginate(1)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      <AnimatePresence>
        {previewPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setPreviewPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-white border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewPhoto}
                alt="Enlarged Event Preview"
                className="w-full h-auto max-h-[82vh] object-contain rounded-2xl border-2 border-[#141414] shadow-[6px_6px_0px_#141414] bg-white"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
