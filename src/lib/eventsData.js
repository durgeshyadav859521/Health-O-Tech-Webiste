/**
 * Health-O-Tech Real Events Data
 * Sorted NEWEST → OLDEST for the Featured Events gallery.
 *
 * Privacy note: No emails, phone numbers, registration numbers, or
 * student personal names are included here. Only official event info
 * and invited chief guests / partner institutions from official posters.
 */
export const EVENTS_DATA = [
  {
    id: 'run-riot-26',
    title: 'RUN RIOT',
    edition: "'26",
    subtitle: 'The Annual Fitness Sprint & Health Awareness Marathon',
    date: '6–7 Apr 2026',
    sortDate: '2026-04-06',
    location: 'VIT Bhopal Campus',
    type: 'Flagship Event',
    status: 'Completed',
    website: 'https://health-o-tech-liart.vercel.app',
    accentColor: '#2EE59D',
    badgeClass: 'bg-[var(--accent-mint)] text-[#141414]',
    desc: 'Organized by Health-O-Tech on 6th and 7th April 2026, Run Riot brought together enthusiastic runners across certified 5K and 10K campus tracks, blending endurance sports with digital health awareness, hydration checkpoints, and wellness assessments.',
    metrics: [
      { value: '500+', label: 'Runners & Sprinters' },
      { value: '5K & 10K', label: 'Certified Tracks' },
      { value: 'Campus-Wide', label: 'Open Participation' },
      { value: 'Flagship', label: 'Annual Edition' },
    ],
    photos: [
      { src: '/events/run-riot-26/run1.jpg', caption: "Run Riot '26 Opening Ceremony & Flag-Off" },
      { src: '/events/run-riot-26/run2.jpg', caption: 'Students & Faculty Marathon Participants Sprinting' },
      { src: '/events/run-riot-26/run3.jpg', caption: 'Health Tech Wellness & Hydration Checkpoint' },
      { src: '/events/run-riot-26/run4.jpg', caption: 'Award Ceremony & Commemorative Finisher Medals' },
    ],
  },
  {
    id: 'world-cancer-day-26',
    title: 'THE WALL OF HOPE',
    edition: "'26",
    subtitle: 'World Cancer Day Awareness Seminar',
    date: '5 Feb 2026',
    sortDate: '2026-02-05',
    location: 'AB-02 Auditorium 2',
    type: 'Awareness Seminar',
    status: 'Media Pending',
    accentColor: '#C4B5FD',
    badgeClass: 'bg-[var(--accent-lavender)] text-[#141414]',
    desc: 'An institutional awareness seminar organized in observance of World Cancer Day in collaboration with Jawaharlal Nehru Cancer Hospital and Research Centre (JNCHRC). The session bridged medical statistics with real-life survivor experiences, cancer-care insights, and reflective student-led discussions.',
    invitedGuests: ['Jawaharlal Nehru Cancer Hospital & Research Centre (JNCHRC)'],
    metrics: [
      { value: '2–5 PM', label: 'Seminar Schedule' },
      { value: 'AB-02', label: 'Auditorium 2' },
      { value: 'JNCHRC', label: 'Partner Hospital' },
      { value: 'Feb 2026', label: 'World Cancer Day' },
    ],
    photos: [
      {
        src: '/events/world-cancer-day-2026/poster-placeholder.svg',
        caption: 'World Cancer Day 2026 — Official poster & photos coming soon',
        isPoster: true,
      },
    ],
  },
  {
    id: 'genesisx-24',
    title: 'GENESISX',
    edition: "'24",
    subtitle: "AdVITya '24 — Healthcare Data Analytics Hackathon",
    date: '22 Feb 2024',
    sortDate: '2024-02-22',
    location: 'AB-107',
    type: "AdVITya '24",
    status: 'Completed',
    accentColor: '#C4B5FD',
    badgeClass: 'bg-[var(--accent-lavender)] text-[#141414]',
    desc: "On the opening day of AdVITya '24, Health-O-Tech hosted GenesisX — a competitive healthcare data analytics hackathon unfolding across two stages: Inception & Orientation followed by the Insight Illumination & Code Mosaic Challenge using real datasets and Python visualizations.",
    metrics: [
      { value: '10 Teams', label: 'Competing Squads' },
      { value: '30', label: 'Total Participants' },
      { value: '2 Rounds', label: 'Analytics & Coding' },
      { value: 'AB-107', label: 'Offline Lab' },
    ],
    photos: [
      {
        src: '/events/genesisx-2024/poster.jpg',
        caption: "GenesisX Official Poster — AdVITya '24",
        isPoster: true,
      },
      {
        src: '/events/genesisx-2024/photo-01.jpg',
        caption: 'Competing Team Presenting Healthcare Analytics Approach',
      },
      {
        src: '/events/genesisx-2024/photo-02.jpg',
        caption: 'Faculty Jury Evaluating Round Presentations in AB-107',
      },
      {
        src: '/events/genesisx-2024/photo-03.jpg',
        caption: "GenesisX Participants & Club Organizers Group Photo",
      },
      {
        src: '/events/genesisx-2024/photo-04.jpg',
        caption: 'Round 2 Data Visualization & Code Optimization Demo',
      },
    ],
  },
  {
    id: 'pulse-1-0-23',
    title: 'PULSE 1.0',
    edition: "'23",
    subtitle: 'Flagship Keynote & Career Guidance Session',
    date: '28–29 Jul 2023',
    sortDate: '2023-07-28',
    location: 'VIT Bhopal Auditorium',
    type: 'Flagship Session',
    status: 'Completed',
    accentColor: '#C4B5FD',
    badgeClass: 'bg-[var(--accent-lavender)] text-[#141414]',
    desc: 'PULSE 1.0 brought a packed auditorium together for an inspiring two-day flagship session featuring Mr. Varun Singla (Gate Smashers) as esteemed Chief Guest. The event opened with traditional lamp lighting, followed by an interactive career-guidance keynote, live student Q&A, club leadership transition, and stage group portraits.',
    invitedGuests: ['Mr. Varun Singla — Gate Smashers (Chief Guest)'],
    metrics: [
      { value: '2 Days', label: '28–29 July 2023' },
      { value: 'Full House', label: 'VIT Auditorium' },
      { value: 'Keynote', label: 'Career & Tech Q&A' },
      { value: '28+ Pics', label: 'Archived Highlights' },
    ],
    photos: [
      {
        src: '/events/pulse-1-0-2023/poster.jpg',
        caption: 'PULSE 1.0 Official Event Poster ft. Mr. Varun Singla',
        isPoster: true,
      },
      {
        src: '/events/pulse-1-0-2023/photo-01-lamp-lighting.jpg',
        caption: 'Traditional Lamp Lighting Ceremony at the Inauguration',
      },
      {
        src: '/events/pulse-1-0-2023/photo-02-keynote.jpg',
        caption: 'Mr. Varun Singla Delivering the Keynote Address',
      },
      {
        src: '/events/pulse-1-0-2023/photo-03-stage.jpg',
        caption: 'Interactive Stage Session & Live Student Q&A',
      },
      {
        src: '/events/pulse-1-0-2023/photo-04-audience.jpg',
        caption: 'Packed VIT Bhopal Auditorium During PULSE 1.0',
      },
      {
        src: '/events/pulse-1-0-2023/photo-05-crowd-selfie.jpg',
        caption: 'Chief Guest Selfie Moment with the Audience',
      },
      {
        src: '/events/pulse-1-0-2023/photo-06-group-cheer.jpg',
        caption: 'Closing Celebration with Students & Organizers',
      },
      {
        src: '/events/pulse-1-0-2023/photo-07-club-stage.jpg',
        caption: 'Health-O-Tech Club Team on Stage at PULSE 1.0',
      },
    ],
  },
];
