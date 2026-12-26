import ldoLayout from './ldo-layout.webp';
import laneOutput from './lane-edge-output.webp';
import axiResults from './axi-fir-results.png';
import squareToSineImage from './square-to-sine.jpg';

// ================================================================
//  KAUSTUBH PANDEY — PORTFOLIO CONTENT
//  Edit ONLY this file for all content changes.
// ================================================================

export const OWNER = {
  name: 'Kaustubh Pandey',
  initials: 'KP.',
  role: 'Hardware & VLSI Engineer',
  tagline: 'Building at the intersection of physics and logic — from transistors to autonomous systems.',
  shortBio: `Electronics & Communication student at MIT Manipal specializing in VLSI Design. I work across the full hardware stack — analog IC design in Cadence, digital RTL on FPGA, multi-layer PCBs in KiCad, and TCAD device simulation.`,
  longBio: `What started as curiosity about how chips work turned into a deep dive across the entire hardware design spectrum. Whether it's routing a differential pair, synthesizing RTL, or publishing research — I find the craft of making things exist in the physical world genuinely compelling.`,
  education: 'B.Tech ECE (VLSI) · Manipal Institute of Technology · CGPA 7.73',
  email: 'kaustubhofficial.kp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaustubh-pandey-b42082218/',
  github: 'https://github.com/KPkaustubhKP',
  instagram: 'https://instagram.com/kp._.kaustubh',
  website: 'https://kpkaustubhkp.github.io',
};

export const NEOFETCH = [
  { key: 'OS',     value: 'Fedora Linux (Zen Mode)' },
  { key: 'HOST',   value: 'KP_WORKSTATION' },
  { key: 'UPTIME', value: '22 Years' },
  { key: 'SHELL',  value: 'Zsh' },
  { key: 'STATUS', value: 'Building configurable FIR IP...' },
  { key: 'BINGE',  value: 'One Piece' },
  { key: 'EDU',    value: 'MIT Manipal · ECE VLSI' },
];

export const PROJECT_STATUSES = ['ONGOING', 'VERIFIED', 'PUBLISHED', 'BUILT', 'RESEARCH', 'AWARD WINNING'] as const;

export type Project = {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  artifact?: { alt: string; caption: string; filename: string };
  tags: string[];
  fullDetails: string[];
  links: { label: string; url: string }[];
  span: number;
  status: typeof PROJECT_STATUSES[number];
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'ldo',
    category: 'Analog IC Design',
    title: 'LDO Regulator',
    subtitle: '180nm CMOS · 1.2 V · DRC/LVS',
    description: 'A 1.2 V low-dropout regulator with a full-custom 180nm CMOS layout and simulated closed-loop DC regulation.',
    image: ldoLayout,
    artifact: {
      alt: 'Cadence Virtuoso view of the full-custom 180 nm CMOS LDO layout',
      caption: 'Full-custom LDO layout in Cadence Virtuoso.',
      filename: 'LDO_Layout.webp',
    },
    tags: ['Cadence Virtuoso', 'Calibre', '180nm CMOS', 'Analog IC'],
    fullDetails: [
      'Designed a 1.2 V regulator in Cadence Virtuoso using an OTA-based error amplifier, resistive feedback, and a bandgap reference.',
      'The layout includes a PMOS pass device, a BJT array for the bandgap reference, poly resistors, and two mirrored OTAs for differential signal pairing.',
      'Completed the full-custom layout and ran DRC and LVS verification in Calibre.',
      'Verified closed-loop DC regulation in simulation.',
      'Design targets include sub-100 mV dropout, phase margin above 60°, and fast load-transient response.',
    ],
    links: [],
    span: 8,
    status: 'VERIFIED',
  },
  {
    id: 2,
    slug: 'pid',
    category: 'FPGA · RTL Design',
    title: 'PID Motor Controller',
    subtitle: 'Verilog · FPGA · AISTS 2025',
    description: 'Digital PID controller for DC motor speed regulation on FPGA. Pipelined architecture with encoder feedback. Published in IEEE Xplore.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    tags: ['Verilog', 'Vivado', 'Icarus Verilog', 'GTKWave', 'FPGA'],
    fullDetails: [
      'Verilog HDL digital PID controller for DC motor speed regulation with encoder feedback.',
      'Implemented a pipelined controller that adjusts PWM duty cycle from measured motor speed.',
      'The paper covers simulation, FPGA deployment, and power, area, and delay analysis.',
      'Co-authored “Design and Implementation of a Verilog Based PID Controller for DC Motor Speed Control” with Rajesh Mahadeva and Amit Kumar Goyal (AISTS 2025).',
    ],
    links: [{ label: 'IEEE Paper', url: 'https://doi.org/10.1109/AISTS66100.2025.11232594' }],
    span: 4,
    status: 'PUBLISHED',
  },
  {
    id: 3,
    slug: 'lane-detection',
    category: 'FPGA · Autonomous Navigation',
    title: 'Lane & Obstacle Detection',
    subtitle: 'SystemVerilog · Functional Simulation',
    description: 'A streaming lane-detection RTL pipeline with an experimental obstacle-density detector.',
    image: laneOutput,
    artifact: {
      alt: 'Black-and-white edge map showing lane markings and roadside edges',
      caption: 'Lane pipeline simulation · edge-detection output.',
      filename: 'Lane_Edge_Output.webp',
    },
    tags: ['SystemVerilog', 'Icarus Verilog', 'RTL Design', 'Computer Vision'],
    fullDetails: [
      'Processes RGB pixels through grayscale conversion, horizontal blur, edge detection, region-of-interest filtering, and Hough voting.',
      'Verified the lane pipeline in Icarus Verilog using a video-timed, self-checking testbench.',
      'The obstacle alert remains an internal prototype signal. FPGA synthesis and board validation are pending.',
    ],
    links: [
      { label: 'RTL and Testbench', url: 'https://github.com/KPkaustubhKP/FPGA-Based-Lane-and-Obstacle-Detection' },
      { label: 'Pipeline Architecture', url: 'https://github.com/KPkaustubhKP/FPGA-Based-Lane-and-Obstacle-Detection/blob/HEAD/docs/architecture/System%20Level%20Architecture.png' },
    ],
    span: 5,
    status: 'VERIFIED',
  },
  {
    id: 4,
    slug: 'project-manas',
    category: 'Autonomous UGV · PCB',
    title: 'Project MANAS Hardware',
    subtitle: 'Power Systems · Interfaces · CAN-bus',
    description: "Hardware engineering for MIT Manipal's AI robotics team — power distribution, motor interfaces, CAN-bus comms for the UGV.",
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1600',
    tags: ['KiCad', 'Power Electronics', 'CAN-bus', 'PCB Design', 'UGV'],
    fullDetails: [
      'Designed multi-rail power distribution boards with high-current switching and precision current sensing.',
      'Developed motor driver and microcontroller interface boards in KiCad.',
      'Integrated CAN-bus transceivers (MCP2542FD) for deterministic inter-subsystem communication.',
      'Project MANAS placed third globally in the IGVC 2025 AutoNav Challenge and first in Project Implementation and Management Assessment (PIMA) at ISDC 2025.',
    ],
    links: [
      { label: 'Team Website', url: 'https://projectmanas.in/' },
      { label: 'IGVC Design Report', url: 'https://igvc.secs.oakland.edu/design/2025/2.pdf' },
    ],
    span: 7,
    status: 'AWARD WINNING',
  },
  {
    id: 5,
    slug: 'vsd-squadron-ultra',
    category: 'PCB Design · RISC-V',
    title: 'VSD Squadron Ultra',
    subtitle: 'Thejas32 Evaluation Board · PCB Design Internship',
    description: 'Evaluation board for Thejas32 RISC-V (CDAC). KiCad layout, high-speed routing, impedance control, and Gerber coordination.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1600&h=600',
    tags: ['KiCad', 'PCB Layout', 'RISC-V', 'Thejas32 Vega', 'High-Speed'],
    fullDetails: [
      'Worked on the Thejas32 evaluation board from schematic capture through PCB layout during a Feb–Oct 2025 PCB design internship at VLSI System Design.',
      'Created FPGA shield board with interface components, ensuring signal integrity.',
      'Worked on high-speed routing and impedance control for critical signals.',
      'Generated Gerber files and coordinated prototype fabrication.',
    ],
    links: [{ label: 'VSD Squadron GitHub', url: 'https://github.com/VSDSquadron' }],
    span: 12,
    status: 'BUILT',
  },
  {
    id: 6,
    slug: 'sic-mosfet',
    category: 'TCAD · Device Physics',
    title: '4H-SiC Trench U-MOSFET',
    subtitle: '556 V Simulated Breakdown · 2D TCAD',
    description: 'Co-authored a 2D TCAD study of Breakdown Point Transfer in a 4H-SiC trench U-MOSFET.',
    image: 'https://images.unsplash.com/photo-1592659762303-90081d34b277?auto=format&fit=crop&q=80&w=800',
    tags: ['Synopsys Sentaurus', 'TCAD', 'Device Physics', '4H-SiC', 'Power Devices'],
    fullDetails: [
      'The simulated device reached a breakdown voltage of 556 V using Breakdown Point Transfer.',
      'Performed 2D TCAD device simulations in Synopsys Sentaurus.',
      'Optimized drift region doping and electric field profiles for high-voltage SiC performance.',
    ],
    links: [],
    span: 12,
    status: 'RESEARCH',
  },
  {
    id: 7,
    slug: 'axi-fir',
    category: 'FPGA · RTL Design',
    title: 'AXI4-Stream Configurable FIR Filter',
    subtitle: '32 Taps · SystemVerilog · AXI4-Lite',
    description: 'A reusable signed FIR filter with AXI4-Stream sample I/O and AXI4-Lite coefficient and control registers.',
    image: axiResults,
    artifact: {
      alt: 'AXI FIR low-pass verification plots with zero mismatches against the golden output',
      caption: '6 kHz low-pass simulation · 0 data mismatches · TLAST passed.',
      filename: 'AXI_FIR_Low_Pass_Verification.png',
    },
    tags: ['SystemVerilog', 'AXI4-Stream', 'AXI4-Lite', 'Vivado', 'DSP'],
    fullDetails: [
      'Implemented a signed 32-tap FIR filter with streaming sample input and filtered output.',
      'Used AXI4-Lite to load coefficients and switch to the new coefficient set in one operation.',
      'Added self-checking SystemVerilog regressions and a Python demo that compares RTL outputs against independent convolution.',
      'The demo exercises low-pass, high-pass, band-pass, and band-stop configurations and checks sample values and AXI4-Stream packet boundaries.',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/KPkaustubhKP/AXI-FIR-KP' },
      { label: 'Post-Synthesis Timing', url: 'https://github.com/KPkaustubhKP/AXI-FIR-KP/blob/HEAD/build/reports/AXI_FIR_TOP/post_synth_timing.rpt' },
    ],
    span: 8,
    status: 'ONGOING',
  },
  {
    id: 8,
    slug: 'square-to-sine',
    category: 'Analog Circuits · Signal Processing',
    title: 'Square-to-Sine Harmonic Synthesis',
    subtitle: 'LTspice · Active Band-Pass Filters',
    description: 'An analog simulation that extracts and recombines odd harmonics of a 40 Hz square wave.',
    image: squareToSineImage,
    artifact: {
      alt: 'LTspice schematic with four active filters for odd harmonics and a summing amplifier',
      caption: 'LTspice schematic · four band-pass stages feeding a summing amplifier.',
      filename: 'Square_To_Sine_Schematic.jpg',
    },
    tags: ['LTspice', 'Active Filters', 'Fourier Series'],
    fullDetails: [
      'Designed multiple-feedback band-pass filters for the first, third, fifth, and seventh harmonics of a 40 Hz square wave.',
      'Combined the filtered signals with an op-amp summing stage to approximate the input by its first four odd Fourier terms.',
      'The repository includes the LTspice schematic and simulation files.',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/KPkaustubhKP/Square-to-Sine-' },
      { label: 'Schematic PDF', url: 'https://github.com/KPkaustubhKP/Square-to-Sine-/blob/HEAD/Square_to_sine.pdf' },
    ],
    span: 6,
    status: 'VERIFIED',
  },
];

export function projectFromHash(hash: string) {
  return PROJECTS.find(project => `#${project.slug}` === hash) ?? null;
}

export type SkillItem = { name: string; def: string };
export type SkillGroup = { group: string; items: SkillItem[] };

export const SKILLS: SkillGroup[] = [
  {
    group: 'Languages',
    items: [
      { name: 'SystemVerilog', def: 'Advanced HDL for SoC design and UVM-based verification.' },
      { name: 'Verilog',       def: 'Standard RTL modeling for FPGA synthesis and simulation.' },
      { name: 'C / C++',       def: 'Embedded system programming and firmware.' },
      { name: 'Python',        def: 'Scripting and automation for hardware workflows.' },
      { name: 'Bash',          def: 'Shell scripting for EDA tool automation.' },
      { name: 'LaTeX',         def: 'Typesetting for IEEE-quality technical papers.' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'KiCad',               def: 'Schematic capture and multi-layer PCB layout.' },
      { name: 'Vivado',              def: 'Xilinx synthesis, implementation, and timing analysis.' },
      { name: 'Cadence Virtuoso',    def: 'Custom analog and mixed-signal IC design.' },
      { name: 'Synopsys Sentaurus',  def: 'TCAD semiconductor device modeling and simulation.' },
      { name: 'Icarus Verilog',      def: 'Open-source Verilog simulation.' },
      { name: 'GTKWave',             def: 'Waveform viewer for digital timing analysis.' },
      { name: 'LTSpice',             def: 'SPICE simulation for analog circuit analysis.' },
    ],
  },
  {
    group: 'Technologies',
    items: [
      { name: 'RTL Design',        def: 'Register-Transfer Level logic for FPGA and ASIC.' },
      { name: 'Analog Design',     def: 'Transistor-level design of amplifiers, regulators, and mixed-signal circuits.' },
      { name: 'PCB Layout',        def: 'Multi-layer boards with signal integrity and power delivery focus.' },
      { name: 'TCAD Simulation',   def: 'Device-level physics simulation for semiconductor R&D.' },
      { name: 'Physical Design',   def: 'RTL-to-GDS: floorplanning, placement, CTS, routing.' },
      { name: 'Power Electronics', def: 'High-current PDB design, protection, and thermal management.' },
    ],
  },
];

export type TimelineEvent = {
  year: string;
  title: string;
  org: string;
  description: string;
  badge: string | null;
  link?: { label: string; url: string };
};

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2023',
    title: 'B.Tech at MIT Manipal',
    org: 'Manipal Institute of Technology',
    description: 'Commenced B.Tech in Electronics & Communication Engineering with VLSI specialization. Began coursework spanning VLSI Design, Semiconductor Physics, Analog Circuits, and FPGA Systems.',
    badge: 'VLSI Specialization',
    link: { label: 'MIT Manipal', url: 'https://manipal.edu/mit.html' },
  },
  {
    year: '2024',
    title: 'Hardware Engineer — Project MANAS',
    org: 'Autonomous UGV Team · MIT Manipal',
    description: 'Inducted into Project MANAS as Hardware Engineer. Designed power distribution boards, motor interface PCBs, and CAN-bus communication circuitry for the autonomous ground vehicle platform.',
    badge: 'Hardware Design',
    link: { label: 'projectmanas.in', url: 'https://projectmanas.in/' },
  },
  {
    year: '2025',
    title: "ISDC'25 PIMA Winners",
    org: 'BITS Pilani, Goa Campus · ISDC 2025',
    description: 'Project MANAS earned first place in Project Implementation and Management Assessment (PIMA), which evaluated project planning and execution.',
    badge: '🏆 1st Place — PIMA',
  },
  {
    year: '2025',
    title: 'Global Podium at IGVC USA',
    org: 'Oakland University · Michigan, USA',
    description: 'Project MANAS placed third globally in the AutoNav Challenge at the Intelligent Ground Vehicle Competition.',
    badge: '🥉 3rd Place — AutoNav',
  },
  {
    year: '2025',
    title: 'PCB Design Intern — Thejas32 Evaluation Board',
    org: 'VLSI System Design · Feb–Oct 2025',
    description: 'Developed the VSD Squadron Ultra — an evaluation board supporting the RISC-V Thejas32 Vega Processor by CDAC. Handled KiCad layout, high-speed routing, impedance control, and Gerber fabrication.',
    badge: 'SoC Eval Board',
    link: { label: 'GitHub', url: 'https://github.com/VSDSquadron' },
  },
  {
    year: '2025',
    title: 'IEEE Publication: PID Control',
    org: 'AISTS 2025 · IEEE Xplore',
    description: 'Co-authored an IEEE conference paper on the design and implementation of a Verilog-based PID controller for DC motor speed control.',
    badge: 'IEEE Conference Paper',
    link: { label: 'IEEE Paper', url: 'https://doi.org/10.1109/AISTS66100.2025.11232594' },
  },
  {
    year: '2026',
    title: 'Core Committee — SPROS WEEK',
    org: 'MIT Manipal · Jan–Feb 2026',
    description: 'Served on the SPROS WEEK core committee and helped organize IRC and ISDC 2026 at MIT Manipal.',
    badge: 'Leadership',
  },
];

export const PHILOSOPHY =
  '"Engineering is the art of organizing the physical world into logical systems — one transistor at a time."';

// ── TERMINAL DATA ──────────────────────────────────────────────
export const TERMINAL_DATA = {
  education: {
    institution: 'Manipal Institute of Technology',
    degree: 'B.Tech Electronics & Communication (VLSI)',
    duration: '2023 – Present',
    cgpa: '7.73 / 10 (6th Semester)',
    coursework: [
      'VLSI Design', 'Digital IC Design', 'Analog IC Design', 'Physical Design',
      'Analog Circuits', 'FPGA System Design', 'Semiconductor Physics', 'Verilog HDL',
    ],
  },
  experience: [
    {
      role: 'PCB Design Intern',
      org: 'VLSI System Design (VSD)',
      period: 'Feb 2025 – Oct 2025',
      points: [
        'Evaluation board for Thejas32 RISC-V (CDAC) in KiCad',
        'High-speed routing and impedance control',
        'FPGA shield board with interface components',
        'Gerber generation and fab coordination',
      ],
    },
    {
      role: 'Hardware Engineer',
      org: 'Project MANAS — Autonomous UGV',
      period: 'June 2024 – Present',
      points: [
        'Power distribution boards (high-current, current sensing)',
        'Motor + microcontroller interface PCBs in KiCad',
        'CAN-bus integration (MCP2542FD transceivers)',
        '3rd place in IGVC 2025 AutoNav, PIMA Winner at ISDC 2025',
      ],
    },
  ],
};
