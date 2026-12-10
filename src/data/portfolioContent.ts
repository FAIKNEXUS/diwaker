/**
 * DIWAKER — BEYOND LIMITS
 * Central Portfolio Content Configuration
 *
 * Edit this file directly to update Diwaker's personal details, photograph,
 * skills, projects, and social links.
 */

export type SkillCategory =
  | 'Electrical Fundamentals'
  | 'Electrical Machines'
  | 'Electronics'
  | 'Electrical Systems'
  | 'Practical & Technical Learning';

export interface IdentityProfile {
  brandName: string;
  tagline: string;
  roleTitle: string;
  heroSummary: string;
  aboutHeadline: string;
  aboutStory: string;
  aboutStoryIsPlaceholder: boolean;
  photoUrl: string | null;
  photoPlaceholderLabel: string;
  specs: Array<{
    label: string;
    value: string;
    isPlaceholder: boolean;
  }>;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  category: 'Education' | 'Learning Focus' | 'Growth';
  isPlaceholder: boolean;
}

export interface SkillDomain {
  id: string;
  domain: SkillCategory;
  title: string;
  focusNote: string;
  stage: 'Foundational Study' | 'Learning Area' | 'Editable Slot';
  isPlaceholder: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Electrical Experiments' | 'Wiring & Connections' | 'Machines & Measurements' | 'Electronic Circuits';
  year: string;
  summary: string;
  technicalScope: string[];
  outcome: string;
  diagramType: 'waveform' | 'circuit' | 'power';
  isPlaceholder: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'Academic' | 'Competition' | 'Certificate' | 'Workshop' | 'Future Milestone';
  summary: string;
  isPlaceholder: boolean;
}

export interface InterestItem {
  id: string;
  title: string;
  summary: string;
  note: string;
  isPlaceholder: boolean;
}

export interface SocialChannel {
  id: string;
  platform: 'Instagram' | 'LinkedIn';
  handle: string;
  url: string;
}

export interface PortfolioContent {
  identity: IdentityProfile;
  journey: JourneyMilestone[];
  skills: SkillDomain[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  beyondEngineering: InterestItem[];
  contact: {
    headline: string;
    prompt: string;
    socials: SocialChannel[];
  };
}

export const INITIAL_PORTFOLIO_CONTENT: PortfolioContent = {
  identity: {
    brandName: 'DIWAKER',
    tagline: 'BEYOND LIMITS',
    roleTitle: 'Diploma Student in Electrical & Electronics Engineering (EEE)',
    heroSummary:
      'Exploring electrical fundamentals, electronic circuits, and practical engineering step by step.',
    aboutHeadline: 'Curious about how electrical systems work, and eager to build on every concept.',
    aboutStory:
      'Hi, I am Diwaker, a Diploma student in Electrical and Electronics Engineering (EEE) at Audisankara College of Engineering and Technology in Gudur, Andhra Pradesh, India. I have always been curious about how electrical and electronic systems power the technology around us every day. Right now, I am focused on building a solid understanding of core engineering subjects—from basic circuits and electrical machines to foundational electronics—while looking for opportunities to explore practical applications in the lab and improve my technical knowledge one step at a time.',
    aboutStoryIsPlaceholder: false,
    photoUrl: `${import.meta.env.BASE_URL}diwaker-photo.jpg`,
    photoPlaceholderLabel: 'Diwaker',
    specs: [
      {
        label: 'Name',
        value: 'Diwaker',
        isPlaceholder: false,
      },
      {
        label: 'Branch',
        value: 'Diploma in Electrical and Electronics Engineering (EEE)',
        isPlaceholder: false,
      },
      {
        label: 'Institution',
        value: 'Audisankara College of Engineering and Technology',
        isPlaceholder: false,
      },
      {
        label: 'Location',
        value: 'Gudur, Andhra Pradesh, India',
        isPlaceholder: false,
      },
    ],
  },

  journey: [
    {
      id: 'journey-eee-diploma',
      period: 'Current',
      title: 'Diploma in Electrical and Electronics Engineering (EEE)',
      organization: 'Audisankara College of Engineering and Technology · Gudur, Andhra Pradesh, India',
      description:
        'Currently pursuing my diploma in Electrical and Electronics Engineering, focusing on understanding core theory, circuit principles, and safe laboratory habits.',
      category: 'Education',
      isPlaceholder: false,
    },
    {
      id: 'journey-fundamentals',
      period: 'Foundation',
      title: 'Academic Learning & Engineering Fundamentals',
      organization: 'Core Curriculum',
      description:
        'Developing a clear grasp of voltage, current, resistance, AC/DC behavior, circuit diagrams, and basic analog and digital electronics concepts.',
      category: 'Learning Focus',
      isPlaceholder: false,
    },
    {
      id: 'journey-exploration',
      period: 'Ongoing',
      title: 'Exploring Electrical & Electronic Systems',
      organization: 'Self-Study & Classroom Practice',
      description:
        'Connecting textbook topics—such as transformers, motors, rectifiers, and power distribution—with how everyday electrical equipment operates.',
      category: 'Learning Focus',
      isPlaceholder: false,
    },
    {
      id: 'journey-practical-growth',
      period: 'Direction',
      title: 'Practical Learning & Technical Development',
      organization: 'Hands-On Goal',
      description:
        'Looking forward to applying classroom fundamentals in real laboratory setups, circuit testing, measurement exercises, and future academic projects.',
      category: 'Growth',
      isPlaceholder: false,
    },
  ],

  skills: [
    // Electrical Fundamentals
    {
      id: 'ef-1',
      domain: 'Electrical Fundamentals',
      title: 'Basic Electrical Engineering',
      focusNote: 'Foundational laws, electrical quantities, and core engineering principles.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'ef-2',
      domain: 'Electrical Fundamentals',
      title: 'Electrical Circuits',
      focusNote: 'Series, parallel, and basic network behavior in foundational circuits.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'ef-3',
      domain: 'Electrical Fundamentals',
      title: 'Voltage, Current and Resistance',
      focusNote: 'Understanding Ohm’s law, power relationships, and basic circuit parameters.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'ef-4',
      domain: 'Electrical Fundamentals',
      title: 'AC and DC Fundamentals',
      focusNote: 'Direct and alternating current waveforms, frequency, and phase basics.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'ef-5',
      domain: 'Electrical Fundamentals',
      title: 'Electrical Measurements',
      focusNote: 'Foundational study of measuring voltage, current, and resistance accurately.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'ef-6',
      domain: 'Electrical Fundamentals',
      title: 'Basic Electrical Safety',
      focusNote: 'Essential lab safety practices, insulation awareness, and safe handling.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },

    // Electrical Machines
    {
      id: 'em-1',
      domain: 'Electrical Machines',
      title: 'Transformers — Basic Understanding',
      focusNote: 'Core principles of electromagnetic induction, turns ratio, and voltage transformation.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'em-2',
      domain: 'Electrical Machines',
      title: 'DC Machines — Fundamentals',
      focusNote: 'Introductory concepts of DC motors, generators, and armature construction.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'em-3',
      domain: 'Electrical Machines',
      title: 'AC Machines — Fundamentals',
      focusNote: 'Basic operating concepts of induction and synchronous AC machines.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'em-4',
      domain: 'Electrical Machines',
      title: 'Motors and Generators — Basic Concepts',
      focusNote: 'How electrical energy and mechanical motion convert between each other.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },

    // Electronics
    {
      id: 'el-1',
      domain: 'Electronics',
      title: 'Basic Electronics',
      focusNote: 'Semiconductor fundamentals, passive components, and basic circuit behavior.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'el-2',
      domain: 'Electronics',
      title: 'Diodes and Transistors',
      focusNote: 'PN junction behavior, switching, and basic amplification concepts.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'el-3',
      domain: 'Electronics',
      title: 'Rectifiers',
      focusNote: 'Half-wave and full-wave AC-to-DC conversion fundamentals.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'el-4',
      domain: 'Electronics',
      title: 'Analog and Digital Electronics — Fundamentals',
      focusNote: 'Continuous signals, basic logic gates, and binary representation.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },

    // Electrical Systems
    {
      id: 'es-1',
      domain: 'Electrical Systems',
      title: 'Electrical Wiring — Theoretical Knowledge',
      focusNote: 'Classroom study of domestic/lab wiring layouts, switches, and protective devices.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'es-2',
      domain: 'Electrical Systems',
      title: 'Circuit Diagrams',
      focusNote: 'Reading standard electrical symbols, schematic paths, and connection diagrams.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'es-3',
      domain: 'Electrical Systems',
      title: 'Electrical Components Identification',
      focusNote: 'Recognizing resistors, capacitors, inductors, relays, fuses, and switches.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'es-4',
      domain: 'Electrical Systems',
      title: 'Power Generation and Distribution — Fundamentals',
      focusNote: 'Overview of how electrical power is generated, stepped up, and distributed.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },

    // Practical & Technical Learning
    {
      id: 'pt-1',
      domain: 'Practical & Technical Learning',
      title: 'Basic Multimeter Concepts',
      focusNote: 'Learning continuity checks and DC/AC measurement ranges safely.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'pt-2',
      domain: 'Practical & Technical Learning',
      title: 'Circuit Analysis',
      focusNote: 'Applying fundamental equations to trace current and voltage in simple networks.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
    {
      id: 'pt-3',
      domain: 'Practical & Technical Learning',
      title: 'Electrical Troubleshooting — Basic Concepts',
      focusNote: 'Logical step-by-step thinking for identifying open or short circuit faults.',
      stage: 'Learning Area',
      isPlaceholder: false,
    },
    {
      id: 'pt-4',
      domain: 'Practical & Technical Learning',
      title: 'Laboratory Practices',
      focusNote: 'Developing careful observation, neat connections, and safety discipline in the lab.',
      stage: 'Foundational Study',
      isPlaceholder: false,
    },
  ],

  projects: [
    {
      id: 'proj-idea-1',
      title: '[Editable Project Idea: Basic Electrical Circuit Experiments]',
      category: 'Electrical Experiments',
      year: 'Editable Placeholder',
      summary:
        'Editable placeholder reserved for Diwaker’s foundational circuit experiments—such as series/parallel resistor networks, Ohm’s law verification, or basic switching setups.',
      technicalScope: [
        'Editable Topic: Series & Parallel Circuits',
        'DC / Low-Voltage Bench Setup',
        'To be updated once confirmed',
      ],
      outcome:
        'Placeholder slot — replace with actual experiment details, observations, and measurements once completed.',
      diagramType: 'circuit',
      isPlaceholder: true,
    },
    {
      id: 'proj-idea-2',
      title: '[Editable Project Idea: Electrical Wiring and Connections]',
      category: 'Wiring & Connections',
      year: 'Editable Placeholder',
      summary:
        'Editable placeholder for academic wiring board exercises, switch-lamp control layouts, or protective fuse/MCB connection practice.',
      technicalScope: [
        'Editable Topic: Wiring Layout & Symbols',
        'Safety & Earthing Concepts',
        'To be updated once confirmed',
      ],
      outcome:
        'Placeholder slot — add real wiring diagram photos or lab outcomes when ready.',
      diagramType: 'power',
      isPlaceholder: true,
    },
    {
      id: 'proj-idea-3',
      title: '[Editable Project Idea: Transformer Study]',
      category: 'Machines & Measurements',
      year: 'Editable Placeholder',
      summary:
        'Editable placeholder for single-phase transformer study—turns ratio observation, primary/secondary voltage checks, or no-load fundamentals.',
      technicalScope: [
        'Editable Topic: Step-Up / Step-Down Study',
        'Turns Ratio & Voltage Check',
        'To be updated once confirmed',
      ],
      outcome:
        'Placeholder slot — document transformer lab readings or study notes here later.',
      diagramType: 'power',
      isPlaceholder: true,
    },
    {
      id: 'proj-idea-4',
      title: '[Editable Project Idea: Electrical Measurement Experiments]',
      category: 'Machines & Measurements',
      year: 'Editable Placeholder',
      summary:
        'Editable placeholder for academic measurement exercises using multimeters, ammeters, voltmeters, or wattmeter fundamentals.',
      technicalScope: [
        'Editable Topic: Voltage & Current Readings',
        'Instrument Range Selection',
        'To be updated once confirmed',
      ],
      outcome:
        'Placeholder slot — update with verified lab readings and lessons learned.',
      diagramType: 'waveform',
      isPlaceholder: true,
    },
    {
      id: 'proj-idea-5',
      title: '[Editable Project Idea: Basic Electronic Circuit Projects]',
      category: 'Electronic Circuits',
      year: 'Editable Placeholder',
      summary:
        'Editable placeholder for introductory electronics builds—such as diode rectifiers, transistor switching circuits, or simple indicator builds.',
      technicalScope: [
        'Editable Topic: Diodes / Rectifiers / Transistors',
        'Breadboard Prototyping',
        'To be updated once confirmed',
      ],
      outcome:
        'Placeholder slot — update with Diwaker’s actual electronic circuit project once built.',
      diagramType: 'circuit',
      isPlaceholder: true,
    },
  ],

  achievements: [
    {
      id: 'ach-academic',
      title: '[Editable Placeholder: Academic Achievements]',
      issuer: 'Diploma Track · To Be Added',
      date: 'Editable Slot',
      type: 'Academic',
      summary:
        'Space reserved for verified semester highlights, academic recognitions, or subject milestones.',
      isPlaceholder: true,
    },
    {
      id: 'ach-competition',
      title: '[Editable Placeholder: Technical Competitions]',
      issuer: 'College / Tech Event · To Be Added',
      date: 'Editable Slot',
      type: 'Competition',
      summary:
        'Space reserved for circuit quizzes, technical events, or engineering competitions once participated in.',
      isPlaceholder: true,
    },
    {
      id: 'ach-certificate',
      title: '[Editable Placeholder: Certificates]',
      issuer: 'Verified Issuer · To Be Added',
      date: 'Editable Slot',
      type: 'Certificate',
      summary:
        'Space reserved for verified course or technical training certificates.',
      isPlaceholder: true,
    },
    {
      id: 'ach-workshop',
      title: '[Editable Placeholder: Workshop Participation]',
      issuer: 'Workshop / Seminar · To Be Added',
      date: 'Editable Slot',
      type: 'Workshop',
      summary:
        'Space reserved for hands-on electrical or electronics workshops attended during the diploma.',
      isPlaceholder: true,
    },
    {
      id: 'ach-future',
      title: '[Editable Placeholder: Future Milestones]',
      issuer: 'Upcoming Goals',
      date: 'Editable Slot',
      type: 'Future Milestone',
      summary:
        'Space reserved for upcoming diploma milestones, industrial training, and future engineering goals.',
      isPlaceholder: true,
    },
  ],

  beyondEngineering: [
    {
      id: 'beyond-interests',
      title: '[Editable Placeholder: Personal Interests]',
      summary:
        'Add the everyday topics, creative areas, or activities Diwaker genuinely enjoys outside his diploma coursework.',
      note: 'Personal Interests',
      isPlaceholder: true,
    },
    {
      id: 'beyond-hobbies',
      title: '[Editable Placeholder: Hobbies]',
      summary:
        'Add Diwaker’s favorite hobbies—whatever helps him unwind, recharge, or stay creative.',
      note: 'Hobbies',
      isPlaceholder: true,
    },
    {
      id: 'beyond-learning',
      title: '[Editable Placeholder: Things He Enjoys Learning]',
      summary:
        'Share new subjects, practical skills, or curiosities he likes exploring on his own time.',
      note: 'Continuous Learning',
      isPlaceholder: true,
    },
    {
      id: 'beyond-tech',
      title: '[Editable Placeholder: Technology Exploration]',
      summary:
        'Add emerging technologies, gadgets, or future energy concepts that inspire his curiosity.',
      note: 'Tech Exploration',
      isPlaceholder: true,
    },
    {
      id: 'beyond-aspirations',
      title: '[Editable Placeholder: Future Aspirations]',
      summary:
        'Share where Diwaker hopes his engineering journey will take him next.',
      note: 'Future Aspirations',
      isPlaceholder: true,
    },
  ],

  contact: {
    headline: 'Connect with Diwaker',
    prompt:
      'Follow Diwaker’s journey or connect directly through his official Instagram and LinkedIn profiles.',
    socials: [
      {
        id: 'social-instagram',
        platform: 'Instagram',
        handle: '@mr_diwakar_singh_4',
        url: 'https://www.instagram.com/mr_diwakar_singh_4/',
      },
      {
        id: 'social-linkedin',
        platform: 'LinkedIn',
        handle: 'Diwakar Kumar',
        url: 'https://www.linkedin.com/in/diwakar-kumar-82bb52430/',
      },
    ],
  },
};
