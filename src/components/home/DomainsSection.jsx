import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  Activity, 
  Dna, 
  Database, 
  Bot, 
  Glasses 
} from 'lucide-react';

export default function DomainsSection() {
  const domains = [
    {
      icon: BrainCircuit,
      title: 'AI & Diagnostics',
      tagline: 'Deep Learning & Medical Imaging',
      desc: 'Developing CNN and Vision Transformer models for MRI/CT scans, dermatological lesion segmentation, and automated radiology reports.',
      tags: ['PyTorch', 'TensorFlow', 'MONAI', 'Computer Vision'],
      iconBg: 'bg-[var(--accent-sky)]',
      tagBg: 'bg-[var(--accent-sky)]/25',
    },
    {
      icon: Activity,
      title: 'IoT & Bio-Sensors',
      tagline: 'Real-time Telemetry & Wearables',
      desc: 'Engineering low-power embedded circuits, PPG heart rate trackers, ECG acquisition nodes, and MQTT-driven remote patient monitoring.',
      tags: ['ESP32', 'BLE / Zigbee', 'Bio-Sensors', 'FreeRTOS'],
      iconBg: 'bg-[var(--accent-mint)]',
      tagBg: 'bg-[var(--accent-mint)]/30',
    },
    {
      icon: Dna,
      title: 'Genomics & Bio-Info',
      tagline: 'Computational DNA Analysis',
      desc: 'Investigating genome sequence alignment, CRISPR off-target predictive scoring, structural protein folding, and transcriptomic pipelines.',
      tags: ['Biopython', 'AlphaFold', 'BLAST', 'Genomics'],
      iconBg: 'bg-[var(--accent-lavender)]',
      tagBg: 'bg-[var(--accent-lavender)]/35',
    },
    {
      icon: Database,
      title: 'Health Informatics & EHR',
      tagline: 'Clinical Data Interoperability',
      desc: 'Architecting secure FHIR/HL7 compliant healthcare databases, automated electronic health records, and privacy-preserving federated clinical data.',
      tags: ['FHIR / HL7', 'PostgreSQL', 'HIPAA Compliance', 'Supabase'],
      iconBg: 'bg-[var(--accent-amber)]',
      tagBg: 'bg-[var(--accent-amber)]/35',
    },
    {
      icon: Bot,
      title: 'Robotics & Prosthetics',
      tagline: 'Mechatronics for Healthcare',
      desc: 'Designing assistive robotic exoskeletons, EMG-controlled myoelectric prosthetic hands, and precision surgical calibration platforms.',
      tags: ['ROS 2', 'CAD / 3D Print', 'Actuators', 'Kinematics'],
      iconBg: 'bg-[var(--accent-rose)]',
      tagBg: 'bg-[var(--accent-rose)]/35',
    },
    {
      icon: Glasses,
      title: 'AR/VR & Digital Therapy',
      tagline: 'Immersive Medical Simulations',
      desc: 'Crafting interactive virtual anatomical simulations for medical student training, neuro-rehabilitation games, and surgical 3D spatial planning.',
      tags: ['Unity 3D', 'WebXR', 'Spatial Audio', 'Haptics'],
      iconBg: 'bg-[var(--accent-sky)]',
      tagBg: 'bg-[var(--accent-sky)]/25',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section id="domains" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          Core{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-lavender)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Domains
          </span>{' '}
          We Explore
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Specialized technological divisions where our core teams ideate, research, develop prototypes, and compete.
        </motion.p>
      </div>

      {/* 3x2 Grid with Staggered Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {domains.map((domain, idx) => {
          const Icon = domain.icon;
          return (
            <motion.div
              key={domain.title}
              variants={cardVariants}
              className="group relative p-6 sm:p-7 nb-card nb-interactive flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 nb-icon-circle flex items-center justify-center ${domain.iconBg} text-[#141414]`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display font-extrabold text-xs tabular-nums px-2.5 py-1 rounded-full bg-[var(--bg)] border-2 border-[#141414] text-[#141414]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414] mb-1">
                  {domain.title}
                </h3>
                <p className="font-sans-body text-xs font-bold uppercase tracking-wider mb-3 text-[var(--text-muted)]">
                  {domain.tagline}
                </p>

                {/* Description */}
                <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                  {domain.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-[#141414]/15">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-sans-body font-bold text-[10px] px-2.5 py-1 rounded-full border border-[#141414] text-[#141414] ${domain.tagBg}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
