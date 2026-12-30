import { Calendar, MapPin, ExternalLink, Sparkles, ChevronLeft, ChevronRight, Users } from 'lucide-react';

export default function EventCard({
  event,
  activePhotoIdx = 0,
  onSelectPhoto,
  onOpenLightbox,
  activeEventIdx = 0,
  totalEvents = 1,
  onPrev,
  onNext,
}) {
  const currentPhoto = event.photos[activePhotoIdx] || event.photos[0];
  const hasMultiplePhotos = event.photos.length > 1;
  const isScrollableStrip = event.photos.length > 4;

  return (
    <div className="relative nb-card bg-white p-6 sm:p-8 lg:p-10 overflow-hidden">
      {/* Top Bar across Card: Badges Left, Page & Arrow Navigation Top-Right */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-5">
        {/* Event Type & Meta Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-sans-body text-[10px] tracking-wider px-3 py-1 nb-badge font-extrabold uppercase ${event.badgeClass}`}
          >
            {event.type}
          </span>
          <span className="font-sans-body text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--bg)] text-[#141414] flex items-center gap-1.5 border-2 border-[#141414]">
            <Calendar className="w-3 h-3 text-[#141414]" />
            {event.date}
          </span>
          <span className="font-sans-body text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--bg)] text-[#141414] flex items-center gap-1.5 border-2 border-[#141414]">
            <MapPin className="w-3 h-3 text-[#141414]" />
            {event.location}
          </span>
        </div>

        {/* Page and Arrow Count (Top-Right of Event Card) */}
        <div className="flex items-center gap-1 bg-[var(--bg)] border-2 border-[#141414] rounded-full p-1 shadow-[2px_2px_0px_#141414] ml-auto shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onPrev) onPrev();
            }}
            aria-label="Previous Event"
            className="w-7 h-7 rounded-full hover:bg-[var(--accent-mint)] text-[#141414] flex items-center justify-center transition-colors cursor-pointer active:scale-90"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-sans-body tabular-nums text-xs px-2 font-extrabold tracking-wider text-[#141414] select-none">
            <span>{String(activeEventIdx + 1).padStart(2, '0')}</span>
            <span className="text-[var(--text-muted)] mx-1">/</span>
            <span>{String(totalEvents).padStart(2, '0')}</span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onNext) onNext();
            }}
            aria-label="Next Event"
            className="w-7 h-7 rounded-full hover:bg-[var(--accent-mint)] text-[#141414] flex items-center justify-center transition-colors cursor-pointer active:scale-90"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Event Details & Metrics */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full">
          <div>
            {/* Title & Edition */}
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#141414] mb-2 leading-tight">
              {event.title}{' '}
              <span
                className="inline-block px-2 py-0.5 rounded-xl border-2 border-[#141414] shadow-[2px_2px_0px_#141414]"
                style={{ backgroundColor: event.accentColor }}
              >
                {event.edition}
              </span>
            </h3>

            {/* Subtitle / Punchline */}
            <p className="font-sans-body text-xs sm:text-sm text-[#141414] font-bold uppercase tracking-wider mb-4">
              {event.subtitle}
            </p>

            {/* Description */}
            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
              {event.desc}
            </p>

            {/* Invited Guests / Partner Institutions (when official invitation poster exists) */}
            {event.invitedGuests && event.invitedGuests.length > 0 && (
              <div className="mb-5 p-3.5 rounded-2xl bg-[var(--bg)] border-2 border-[#141414]">
                <div className="flex items-center gap-1.5 font-display font-extrabold text-[10px] uppercase tracking-wider text-[#141414] mb-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Invited Guests &amp; Partner Institutions</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {event.invitedGuests.map((guest) => (
                    <span
                      key={guest}
                      className="font-sans-body text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#141414] text-[#141414]"
                    >
                      {guest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* High-Contrast Metric Cards Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {event.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 nb-card-sm ${
                    idx % 2 === 1 ? 'bg-[var(--bg)]' : 'bg-white'
                  }`}
                >
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#141414] tabular-nums">
                    {m.value}
                  </div>
                  <div className="font-sans-body text-[11px] font-semibold text-[var(--text-muted)] truncate">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Footnote Hint */}
          <div className="pt-3 border-t-2 border-[#141414]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-sans-body">
            <span className="font-medium">Click image to open full-resolution view</span>
            <div className="flex items-center gap-2 shrink-0">
              {event.website && (
                <a
                  href={event.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-bold text-[10px] text-[#141414] uppercase px-2.5 py-0.5 rounded-full bg-white border border-[#141414] hover:bg-[var(--accent-sky)] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Event Site</span>
                </a>
              )}
              <span
                className={`flex items-center gap-1 font-bold text-[10px] text-[#141414] uppercase px-2.5 py-0.5 rounded-full border border-[#141414] shrink-0 ${
                  event.status === 'Media Pending' ? 'bg-[var(--accent-amber)]' : 'bg-[var(--accent-mint)]'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                {event.status}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Photo / Poster Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Main Featured Photo / Poster Display */}
          <div
            className="relative aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden border-2 border-[#141414] bg-[var(--bg)] shadow-[4px_4px_0px_#141414] cursor-pointer group select-none"
            onClick={() => onOpenLightbox(currentPhoto.src)}
          >
            <img
              src={currentPhoto.src}
              alt={currentPhoto.caption}
              loading="lazy"
              decoding="async"
              className={`w-full h-full transition-transform duration-500 ${
                currentPhoto.isPoster
                  ? 'object-contain p-2 group-hover:scale-[1.03]'
                  : 'object-cover group-hover:scale-105'
              }`}
            />

            {/* Expand Hover Badge */}
            <div className="absolute top-3 right-3 p-2 rounded-full bg-white text-[#141414] opacity-0 group-hover:opacity-100 transition-opacity border-2 border-[#141414] shadow-[2px_2px_0px_#141414]">
              <ExternalLink className="w-4 h-4 text-[#141414]" />
            </div>
          </div>

          {/* Thumbnails Row (adaptive layout for 2–4 or scrollable strip for >4) */}
          {hasMultiplePhotos && (
            <div
              className={
                isScrollableStrip
                  ? 'flex gap-2.5 overflow-x-auto pb-1.5'
                  : `grid gap-2.5 ${
                      event.photos.length === 2
                        ? 'grid-cols-2'
                        : event.photos.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-4'
                    }`
              }
            >
              {event.photos.map((photo, pIdx) => {
                const isActive = activePhotoIdx === pIdx;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onSelectPhoto(pIdx)}
                    className={`relative aspect-video rounded-xl overflow-hidden border-2 border-[#141414] bg-[var(--bg)] cursor-pointer transition-transform duration-150 ${
                      isScrollableStrip ? 'w-24 shrink-0' : ''
                    } ${
                      isActive
                        ? 'shadow-[3px_3px_0px_#141414] -translate-y-0.5 ring-2 ring-[#141414]'
                        : 'opacity-65 hover:opacity-100 shadow-[2px_2px_0px_#141414]'
                    }`}
                    title={photo.caption}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${photo.isPoster ? 'object-contain p-0.5' : 'object-cover'}`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
