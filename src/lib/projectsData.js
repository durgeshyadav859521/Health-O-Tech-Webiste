import { Activity, BrainCircuit, Bot, Dna, Database, Glasses } from 'lucide-react';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Diagnostics' },
  { id: 'iot', label: 'IoT & Bio-Sensors' },
  { id: 'genomics', label: 'Genomics & Bionics' },
  { id: 'informatics', label: 'Health Informatics' },
];

export const CATEGORY_META = {
  ai: {
    label: 'AI & Diagnostics',
    icon: BrainCircuit,
    accentBg: 'bg-[var(--accent-sky)]',
    tagBg: 'bg-[var(--accent-sky)]/30',
  },
  iot: {
    label: 'IoT & Bio-Sensors',
    icon: Activity,
    accentBg: 'bg-[var(--accent-mint)]',
    tagBg: 'bg-[var(--accent-mint)]/30',
  },
  genomics: {
    label: 'Genomics & Bionics',
    icon: Dna,
    accentBg: 'bg-[var(--accent-lavender)]',
    tagBg: 'bg-[var(--accent-lavender)]/35',
  },
  informatics: {
    label: 'Health Informatics',
    icon: Database,
    accentBg: 'bg-[var(--accent-amber)]',
    tagBg: 'bg-[var(--accent-amber)]/35',
  },
  bionics: {
    label: 'Robotics & Prosthetics',
    icon: Bot,
    accentBg: 'bg-[var(--accent-rose)]',
    tagBg: 'bg-[var(--accent-rose)]/35',
  },
  xr: {
    label: 'AR/VR & Digital Therapy',
    icon: Glasses,
    accentBg: 'bg-[var(--accent-sky)]',
    tagBg: 'bg-[var(--accent-sky)]/30',
  },
};

/**
 * Technical Team Projects Registry
 * Add new projects by appending an object following this schema.
 */
export const TECHNICAL_PROJECTS = [
  {
    id: 'pulseguard-iot',
    title: 'PulseGuard IoT Telemetry Node',
    tagline: 'Real-Time Single-Lead ECG & SpO2 Wearable Patch',
    category: 'iot',
    status: 'Live Prototype',
    statusBg: 'bg-[var(--accent-mint)]',
    year: '2026',
    lead: 'Technical IoT Wing',
    contributors: ['Embedded Systems Squad', 'Cloud Telemetry Team'],
    summary:
      'Wearable chest-patch biosensor streaming real-time single-lead ECG and photoplethysmogram waveforms over MQTT to a live clinical alert dashboard.',
    problem:
      'Conventional clinical ECG monitors are bulky, tethered, and prohibitively expensive for continuous outpatient or campus-level cardiac screening.',
    solution:
      'Engineered an ESP32-S3 node paired with an AD8232 analog front-end and digital bandpass filtering, transmitting encrypted telemetry packets over MQTT/WebSockets with automated tachycardia threshold alerts.',
    techStack: ['ESP32-S3', 'AD8232 ECG', 'FreeRTOS', 'MQTT', 'React', 'Tailwind CSS'],
    metrics: [
      { label: 'Sampling Rate', value: '250 Hz' },
      { label: 'Battery Life', value: '18 Hrs' },
      { label: 'Latency', value: '< 80 ms' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
  {
    id: 'neuroscan-glioma',
    title: 'NeuroScan Glioma Segmenter',
    tagline: '3D Multi-Modal Brain MRI Lesion Contouring',
    category: 'ai',
    status: 'Research Model',
    statusBg: 'bg-[var(--accent-sky)]',
    year: '2025',
    lead: 'Clinical AI Vertical',
    contributors: ['Medical Imaging Group', 'MLOps Sub-Team'],
    summary:
      'Hybrid Vision Transformer and 3D U-Net pipeline trained on BraTS MRI datasets for accurate sub-millimeter brain tumor segmentation.',
    problem:
      'Manual volumetric delineation of glioma sub-regions across T1, T1ce, T2, and FLAIR MRI slices is time-consuming and prone to inter-observer variability.',
    solution:
      'Built an end-to-end MONAI + PyTorch volumetric inference pipeline with FastAPI serving and interactive slice visualization for rapid radiological review.',
    techStack: ['PyTorch', 'MONAI', '3D U-Net', 'CUDA', 'FastAPI', 'Docker'],
    metrics: [
      { label: 'Dice Score', value: '0.89' },
      { label: 'Inference', value: '1.4 s/vol' },
      { label: 'Modalities', value: '4 MRI' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
  {
    id: 'prosthetix-myoelectric',
    title: 'ProsthetiX Myoelectric Hand',
    tagline: 'EMG-Controlled Low-Cost Assistive Forearm',
    category: 'genomics',
    status: 'Patent Pending',
    statusBg: 'bg-[var(--accent-amber)]',
    year: '2025',
    lead: 'Bionics & Hardware Pod',
    contributors: ['Mechatronics Team', 'Signal Processing Unit'],
    summary:
      'Sub-$50 3D-printed prosthetic forearm powered by surface EMG muscle signal classification, enabling adaptive grip poses for amputees.',
    problem:
      'Commercial myoelectric prosthetics cost thousands of dollars, making them inaccessible to the majority of patients in developing regions.',
    solution:
      'Designed modular PLA/PETG finger linkages driven by high-torque micro-servos and a lightweight gesture classifier running on an Arduino Nano + surface EMG electrodes.',
    techStack: ['Arduino Nano', 'Surface EMG', 'C++', 'Servo Actuators', 'SolidWorks CAD'],
    metrics: [
      { label: 'BOM Cost', value: '< $50' },
      { label: 'Grip Poses', value: '5 Modes' },
      { label: 'Response', value: '120 ms' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
  {
    id: 'genoalign-pipeline',
    title: 'GenoAlign DNA Pipeline',
    tagline: 'GPU-Accelerated Sequence Alignment CLI',
    category: 'genomics',
    status: 'Open Source',
    statusBg: 'bg-[var(--accent-lavender)]',
    year: '2025',
    lead: 'Bioinformatics Squad',
    contributors: ['Computational Biology Team'],
    summary:
      'High-throughput biological sequence aligner implementing vectorized Smith-Waterman and Needleman-Wunsch algorithms for genomic variant calling.',
    problem:
      'Standard CPU-bound alignment scripts bottleneck when screening large FASTQ read batches during student bioinformatics workshops.',
    solution:
      'Implemented parallelized Rust + OpenCL kernels with a Biopython wrapper and clean CLI reporting for rapid alignment scoring and FASTA export.',
    techStack: ['Rust', 'Biopython', 'OpenCL', 'FASTA/FASTQ', 'CLI'],
    metrics: [
      { label: 'Speedup', value: '14x' },
      { label: 'Throughput', value: '1.2M bp/s' },
      { label: 'License', value: 'MIT' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
  {
    id: 'medtriage-fhir',
    title: 'MedTriage FHIR Hub',
    tagline: 'Interoperable Campus Clinic Triage & EHR Portal',
    category: 'informatics',
    status: 'Live Prototype',
    statusBg: 'bg-[var(--accent-mint)]',
    year: '2026',
    lead: 'Health Informatics Team',
    contributors: ['Full-Stack Web Squad', 'Database Architecture'],
    summary:
      'FHIR R4-compliant electronic health record and smart triage intake system built for rapid student health checkups and event medical desks.',
    problem:
      'Campus health camps and marathons rely on paper intake forms, causing slow triage queues and fragmented follow-up records.',
    solution:
      'Created a structured HL7/FHIR patient resource schema backed by PostgreSQL with instant QR check-in, vitals logging, and role-based clinician views.',
    techStack: ['React', 'FHIR R4', 'PostgreSQL', 'Supabase', 'Node.js', 'Tailwind CSS'],
    metrics: [
      { label: 'Check-In', value: '< 15 sec' },
      { label: 'Standard', value: 'HL7 FHIR' },
      { label: 'Uptime', value: '99.9%' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
  {
    id: 'arrhythmia-edge',
    title: 'CardioEdge Arrhythmia Detector',
    tagline: '1st Place National MedTech Hack Winning System',
    category: 'ai',
    status: 'Award Winner',
    statusBg: 'bg-[var(--accent-amber)]',
    year: '2025',
    lead: 'MedHack Winning Squad',
    contributors: ['Edge-AI Team', 'Embedded Firmware'],
    summary:
      'Quantized 1D-CNN deployed on microcontroller hardware for real-time atrial fibrillation and premature ventricular contraction screening.',
    problem:
      'Cloud-dependent cardiac classifiers fail in low-connectivity rural clinics where immediate on-device screening is critical.',
    solution:
      'Trained on MIT-BIH Arrhythmia recordings and quantized to INT8 via TensorFlow Lite Micro for offline, battery-powered beat classification.',
    techStack: ['TensorFlow Lite', '1D-CNN', 'MIT-BIH', 'C++', 'ESP32'],
    metrics: [
      { label: 'Accuracy', value: '97.4%' },
      { label: 'Model Size', value: '68 KB' },
      { label: 'Placement', value: '1st / 60+' },
    ],
    githubUrl: 'https://github.com',
    demoUrl: '',
  },
];
