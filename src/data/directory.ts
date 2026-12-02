import type {
  CollegeProgram,
  InstitutionSector,
  ProgramOffering,
  Province,
  ShsStrand,
  UniversityDirectoryEntry,
} from '../types/directory';
import { INSTITUTIONS } from './institutions';

/**
 * CENTRALIZED RESEARCH PROJECT DATA
 * ---------------------------------------------------------------------------
 * Populated from the research group's collected dataset covering Senior High
 * School strands, program descriptions, and Bataan & Pampanga university
 * offerings, plus supplemental institutional leads for verification.
 */

export const RESEARCH_PROJECT_INFO = {
  projectName: 'SHS Exit',
  officialTitle:
    'SHS Exit: A College Pathways and University Directory for Grade 12 Students of MMDBCSI',
  schoolName: 'MMDBCSI',
  schoolAbbreviation: 'MMDBCSI',
  targetUsers: 'Grade 12 students of MMDBCSI',
  primaryPurpose:
    'To give MMDBCSI Grade 12 students an easy, organized guide to college courses aligned with their SHS track and nearby colleges in Bataan and Pampanga.',
  currentStageNote:
    'Bataan & Pampanga Directory — Always confirm active campus courses, entrance exams, and CHED recognition directly with each school.',
  preliminaryListDisclaimer:
    'Confirm current campus offerings, tuition/scholarship options, and CHED recognition directly with each institution before applying.',
} as const;

export const SHS_STRANDS: readonly ShsStrand[] = [
  {
    id: 'abm',
    code: 'ABM',
    name: 'Accountancy, Business, and Management',
    trackLabel: 'Business & Finance Track',
    summary:
      'For future accountants, entrepreneurs, managers, and hospitality leaders.',
  },
  {
    id: 'humss',
    code: 'HUMSS',
    name: 'Humanities and Social Sciences',
    trackLabel: 'Social Sciences & Education Track',
    summary:
      'For future teachers, lawyers, psychologists, writers, and public servants.',
  },
  {
    id: 'stem',
    code: 'STEM',
    name: 'Science, Technology, Engineering, and Mathematics',
    trackLabel: 'Science, Tech & Health Track',
    summary:
      'For future nurses, doctors, engineers, architects, scientists, and IT pros.',
  },
  {
    id: 'he',
    code: 'HE',
    name: 'Home Economics',
    trackLabel: 'Hospitality & Culinary Track',
    summary:
      'For future chefs, hotel and tourism managers, nutritionists, and cruise staff.',
  },
  {
    id: 'ict',
    code: 'ICT',
    name: 'Information and Communications Technology',
    trackLabel: 'Computing & Digital Media Track',
    summary:
      'For future software developers, data analysts, digital artists, and esports pros.',
  },
  {
    id: 'sports',
    code: 'SPORTS',
    name: 'Sports Track',
    trackLabel: 'Physical Education & Athletics Track',
    summary:
      'For future coaches, PE educators, physical therapists, and sports nutritionists.',
  },
] as const;

function o(
  institutionId: string,
  province: Province,
  sector: InstitutionSector = 'Unspecified',
  campusNote?: string,
): ProgramOffering {
  const inst = INSTITUTIONS[institutionId];
  return {
    institutionId,
    province,
    sector: sector === 'Unspecified' && inst ? inst.sector : sector,
    campusNote,
  };
}

export const COLLEGE_PROGRAMS: readonly CollegeProgram[] = [
  // =========================================================================
  // STEM – Science, Technology, Engineering, and Mathematics
  // =========================================================================
  {
    id: 'stem-bs-biology',
    strandId: 'stem',
    order: 1,
    category: 'Science and Natural Sciences',
    name: 'BS Biology',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on the study of living organisms, including humans, animals, plants, and microorganisms.',
    generalOverview:
      'Covers cellular and molecular principles, botany, zoology, microbiology, ecology, and laboratory research methods.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary:
      'Offered in both Bataan (1 public) and Pampanga (6 institutions).',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Bagac Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-molecular-biology',
    strandId: 'stem',
    order: 2,
    category: 'Science and Natural Sciences',
    name: 'BS Molecular Biology',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies biological processes at the molecular level, including DNA, RNA, proteins, and genes.',
    generalOverview:
      'Examines genetic regulation, biochemistry, molecular diagnostics, and cellular mechanisms.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary:
      'None – No private college or university in Bataan or Pampanga was reported offering BS Molecular Biology.',
    offerings: [],
  },
  {
    id: 'stem-bs-chemistry',
    strandId: 'stem',
    order: 3,
    category: 'Science and Natural Sciences',
    name: 'BS Chemistry',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on the composition, properties, and reactions of substances and chemicals.',
    generalOverview:
      'Includes analytical, organic, inorganic, and physical chemistry along with laboratory instrumentation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: 1 institution · Bataan: None reported.',
    offerings: [o('hcc', 'Pampanga', 'Private')],
  },
  {
    id: 'stem-bs-physics',
    strandId: 'stem',
    order: 4,
    category: 'Science and Natural Sciences',
    name: 'BS Physics',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies matter, energy, motion, forces, and the fundamental laws of the universe.',
    generalOverview:
      'Explores classical mechanics, electromagnetism, thermodynamics, optics, and quantum concepts.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: None reported · Bataan: None reported.',
    offerings: [],
  },
  {
    id: 'stem-bs-applied-physics',
    strandId: 'stem',
    order: 5,
    category: 'Science and Natural Sciences',
    name: 'BS Applied Physics',
    isPlaceholderEntry: false,
    shortDescription:
      'Applies physics principles to develop technologies and solve practical scientific and engineering problems.',
    generalOverview:
      'Connects physical modeling, instrumentation, materials, and applied laboratory engineering.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: None reported · Bataan: None reported.',
    offerings: [],
  },
  {
    id: 'stem-bs-environmental-science',
    strandId: 'stem',
    order: 6,
    category: 'Science and Natural Sciences',
    name: 'BS Environmental Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies the environment and develops solutions to environmental problems such as pollution and climate change.',
    generalOverview:
      'Integrates ecology, earth systems, environmental monitoring, resource conservation, and sustainability policy.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: 3 institutions · Bataan: 1 public university.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-geology',
    strandId: 'stem',
    order: 7,
    category: 'Science and Natural Sciences',
    name: 'BS Geology',
    isPlaceholderEntry: false,
    shortDescription:
      "Focuses on the study of Earth's structure, rocks, minerals, natural resources, and geological processes.",
    generalOverview:
      'Examines mineralogy, petrology, stratigraphy, geologic mapping, and natural hazard assessment.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: None reported · Bataan: None reported.',
    offerings: [],
  },
  {
    id: 'stem-bs-food-technology',
    strandId: 'stem',
    order: 8,
    category: 'Science and Natural Sciences',
    name: 'BS Food Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies food processing, preservation, safety, quality control, and product development.',
    generalOverview:
      'Covers food microbiology, food chemistry, sanitation standards, packaging, and product formulation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Science and Natural Sciences.',
    availabilitySummary: 'Pampanga: 2 public universities · Bataan: 1 public university.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani & Main Campus'),
      o('psau', 'Pampanga', 'Public'),
      o('psu', 'Pampanga', 'Public'),
    ],
  },
  // Allied Health
  {
    id: 'stem-bs-nursing',
    strandId: 'stem',
    order: 9,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Nursing',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to provide healthcare, assist patients, and promote health and wellness.',
    generalOverview:
      'Combines anatomy, pharmacology, clinical nursing care, community health, and supervised hospital rotations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 5 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('trc', 'Bataan', 'Private'),
      o('pwu-bataan', 'Bataan', 'Private', 'Offers Diploma in Nursing Tech / Practical Nursing (confirm BSN)'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-medical-technology',
    strandId: 'stem',
    order: 10,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Medical Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on laboratory testing and analysis of blood, body fluids, and other samples to help diagnose diseases.',
    generalOverview:
      'Trains students in hematology, clinical chemistry, microbiology, blood banking, and clinical diagnostics.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Pampanga: 5 institutions · Bataan: None reported.',
    offerings: [
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('olmcc', 'Pampanga', 'Private'),
      o('pri', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-pharmacy',
    strandId: 'stem',
    order: 11,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Pharmacy',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies medicines, their preparation, proper use, effects, and distribution.',
    generalOverview:
      'Covers pharmaceutical chemistry, pharmacology, compounding, clinical pharmacy, and drug safety regulations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Pampanga: 3 institutions · Bataan: None reported.',
    offerings: [
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('olmcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-nutrition-dietetics',
    strandId: 'stem',
    order: 12,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Nutrition and Dietetics',
    isPlaceholderEntry: false,
    shortDescription:
      "Focuses on nutrition, food science, and planning healthy diets to improve people's health.",
    generalOverview:
      'Includes clinical dietetics, foodservice management, community nutrition, and metabolic health.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Pampanga: 2 institutions · Bataan: None reported in STEM list.',
    offerings: [
      o('olmcc', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-physical-therapy',
    strandId: 'stem',
    order: 13,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Physical Therapy',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on helping people recover movement, strength, and physical abilities through rehabilitation.',
    generalOverview:
      'Covers human anatomy, kinesiology, therapeutic exercise, orthopedic and neurologic rehabilitation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Pampanga: 2 institutions · Bataan: None reported in STEM list.',
    offerings: [
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-occupational-therapy',
    strandId: 'stem',
    order: 14,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Occupational Therapy',
    isPlaceholderEntry: false,
    shortDescription:
      'Helps individuals develop or regain skills needed to perform everyday activities independently.',
    generalOverview:
      'Focuses on functional assessment, adaptive strategies, pediatric and adult rehabilitation, and daily living skills.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Pampanga: 1 institution · Bataan: None reported.',
    offerings: [o('auf', 'Pampanga', 'Private')],
  },
  {
    id: 'stem-bs-radiologic-technology',
    strandId: 'stem',
    order: 15,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Radiologic Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Trains students to operate medical imaging equipment, such as X-ray and CT scan machines, for diagnostic purposes.',
    generalOverview:
      'Covers radiographic positioning, radiation safety, medical imaging physics, and diagnostic clinical practice.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 3 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olmcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-respiratory-therapy',
    strandId: 'stem',
    order: 16,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Respiratory Therapy',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on assessing and treating patients with breathing and lung-related conditions.',
    generalOverview:
      'Covers cardiopulmonary physiology, mechanical ventilation, pulmonary diagnostics, and critical care support.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('olmcc', 'Pampanga', 'Private'),
      o('pri', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-midwifery',
    strandId: 'stem',
    order: 17,
    category: 'Allied Health and Medical Sciences',
    name: 'BS Midwifery',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to provide maternal care and assist mothers during pregnancy, childbirth, and after delivery.',
    generalOverview:
      'Covers prenatal care, safe delivery, newborn care, reproductive health, and community maternal services.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Allied Health.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('olmcc', 'Pampanga', 'Private'),
      o('pri', 'Pampanga', 'Private'),
    ],
  },
  // Computing & Media
  {
    id: 'stem-bs-computer-science',
    strandId: 'stem',
    order: 18,
    category: 'Computing and Interactive Technology',
    name: 'BS Computer Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies computer systems, programming, algorithms, and software development.',
    generalOverview:
      'Focuses on data structures, algorithms, programming languages, operating systems, and software engineering.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 4 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('trc', 'Bataan', 'Private'),
      o('microcity', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-information-technology',
    strandId: 'stem',
    order: 19,
    category: 'Computing and Interactive Technology',
    name: 'BS Information Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on using, managing, and maintaining computer systems, networks, and technological solutions.',
    generalOverview:
      'Covers networking, database administration, web and mobile systems, cybersecurity fundamentals, and IT support.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing.',
    availabilitySummary: 'Bataan: 8 listed institutions (see ICT BSIT for Pampanga listings as well).',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('pup-bataan', 'Bataan', 'Public'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('bhmc', 'Bataan', 'Private'),
      o('trc', 'Bataan', 'Private', 'Primary computing degree on TRC catalog is BS Computer Science'),
      o('microcity', 'Bataan', 'Private'),
      o('pwu-bataan', 'Bataan', 'Private', 'Offers BSIS & Diploma in IT (confirm BSIT)'),
      o('ama-sti-bataan', 'Bataan', 'Private'),
    ],
  },
  {
    id: 'stem-bs-information-systems',
    strandId: 'stem',
    order: 20,
    category: 'Computing and Interactive Technology',
    name: 'BS Information Systems',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines business and technology to develop and manage information systems for organizations.',
    generalOverview:
      'Bridges enterprise workflows, systems analysis, databases, and IT project management.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Bagac Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-data-science',
    strandId: 'stem',
    order: 21,
    category: 'Computing and Interactive Technology',
    name: 'BS Data Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on collecting, analyzing, and interpreting data to support decision-making and solve problems.',
    generalOverview:
      'Combines statistical modeling, programming, data visualization, and machine learning foundations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 1 public university.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('psu', 'Pampanga', 'Public'),
    ],
  },
  {
    id: 'stem-bs-information-science',
    strandId: 'stem',
    order: 22,
    category: 'Computing and Interactive Technology',
    name: 'BS Information Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies how information is collected, organized, stored, managed, and shared using technology.',
    generalOverview:
      'Covers information architecture, knowledge management, digital archives, and data retrieval.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing.',
    availabilitySummary: 'Pampanga: 2 institutions.',
    offerings: [
      o('cca', 'Pampanga', 'Public'),
      o('hcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-entertainment-media-computing',
    strandId: 'stem',
    order: 23,
    category: 'Computing and Interactive Technology',
    name: 'BS Entertainment and Media Computing',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines computing and creativity to develop digital entertainment, multimedia applications, and interactive experiences.',
    generalOverview:
      'Covers game programming, 2D/3D graphics pipelines, interactive storytelling, and multimedia software.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing & Media.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 2 private institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('hau', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-animation-interactive-tech',
    strandId: 'stem',
    order: 24,
    category: 'Computing and Interactive Technology',
    name: 'BS Animation and Interactive Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on creating animations, digital graphics, visual effects, and interactive digital content.',
    generalOverview:
      'Explores motion design, character modeling, digital compositing, and interactive user experiences.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Computing & Media.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('aclc-balanga', 'Bataan', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  // Engineering, Maritime, and Architecture
  {
    id: 'stem-bs-civil-engineering',
    strandId: 'stem',
    order: 25,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Civil Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on designing, constructing, and maintaining buildings, roads, bridges, and other infrastructure.',
    generalOverview:
      'Covers structural analysis, geotechnical engineering, hydraulics, surveying, and construction management.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 9 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('apcas', 'Bataan', 'Private', 'APCAS - Balanga City'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-mechanical-engineering',
    strandId: 'stem',
    order: 26,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Mechanical Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies the design, development, and maintenance of machines, engines, and mechanical systems.',
    generalOverview:
      'Covers thermodynamics, fluid mechanics, machine design, HVAC systems, and manufacturing processes.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-electrical-engineering',
    strandId: 'stem',
    order: 27,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Electrical Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on electrical systems, power generation, distribution, and electrical equipment.',
    generalOverview:
      'Covers circuit analysis, power systems, electrical machines, illumination, and grid protection.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-ece',
    strandId: 'stem',
    order: 28,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Electronics and Communications Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies electronic devices, communication systems, circuits, and telecommunications technology.',
    generalOverview:
      'Covers analog and digital electronics, signal processing, wireless networks, and embedded systems.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 4 institutions · Pampanga: 3 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('pup-bataan', 'Bataan', 'Public'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-computer-engineering',
    strandId: 'stem',
    order: 29,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Computer Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines computer science and electronics to design and develop computer hardware and software systems.',
    generalOverview:
      'Covers digital logic, microprocessors, computer architecture, embedded systems, and software design.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 4 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('pup-bataan', 'Bataan', 'Public'),
      o('eastwoods', 'Bataan', 'Private', 'Dinalupihan & Balanga City'),
      o('microcity', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('sti-pampanga', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-chemical-engineering',
    strandId: 'stem',
    order: 30,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Chemical Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Applies chemistry, mathematics, and engineering to transform raw materials into useful products.',
    generalOverview:
      'Covers chemical reaction engineering, process plant design, separation processes, and industrial safety.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Pampanga: 1 institution · Bataan: None reported.',
    offerings: [o('hau', 'Pampanga', 'Private')],
  },
  {
    id: 'stem-bs-industrial-engineering',
    strandId: 'stem',
    order: 31,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Industrial Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on improving production systems, processes, efficiency, and resource management.',
    generalOverview:
      'Covers operations research, ergonomics, quality control, supply chain optimization, and work systems.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Bataan: 2 public institutions · Pampanga: 2 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('pup-bataan', 'Bataan', 'Public', 'PUP - Balanga / Mariveles'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'stem-bs-geodetic-engineering',
    strandId: 'stem',
    order: 32,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Geodetic Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies land surveying, mapping, geographic measurements, and determining land boundaries.',
    generalOverview:
      'Covers geodesy, photogrammetry, geographic information systems (GIS), and cadastral surveying.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Pampanga: 1 public university · Bataan: None reported.',
    offerings: [o('psau', 'Pampanga', 'Public')],
  },
  {
    id: 'stem-bs-materials-engineering',
    strandId: 'stem',
    order: 33,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Materials Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies the properties, development, and applications of materials such as metals, plastics, ceramics, and composites.',
    generalOverview:
      'Examines crystal structures, material testing, failure analysis, and specialized manufacturing applications.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Pampanga: None reported · Bataan: None reported.',
    offerings: [],
  },
  {
    id: 'stem-bs-aeronautical-engineering',
    strandId: 'stem',
    order: 34,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Aeronautical Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on the design, development, testing, and maintenance of aircraft.',
    generalOverview:
      'Covers aerodynamics, aircraft structures, propulsion systems, flight mechanics, and aviation regulations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Engineering.',
    availabilitySummary: 'Pampanga: 1 institution · Bataan: None reported.',
    offerings: [o('hau', 'Pampanga', 'Private')],
  },
  {
    id: 'stem-bs-marine-engineering',
    strandId: 'stem',
    order: 35,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Marine Engineering',
    isPlaceholderEntry: false,
    shortDescription:
      "Focuses on operating, maintaining, and repairing ships' engines and other onboard mechanical systems.",
    generalOverview:
      'Combines marine propulsion, shipboard machinery, electrical systems, and maritime safety training.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Maritime.',
    availabilitySummary: 'Bataan: 1 specialized maritime academy · Pampanga: None reported.',
    offerings: [o('maap', 'Bataan', 'Private')],
  },
  {
    id: 'stem-bs-marine-transportation',
    strandId: 'stem',
    order: 36,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Marine Transportation',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students for careers in ship navigation, vessel operations, and maritime transportation.',
    generalOverview:
      'Covers seamanship, celestial and electronic navigation, maritime law, cargo handling, and bridge watchkeeping.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Maritime.',
    availabilitySummary: 'Bataan: 1 specialized maritime academy · Pampanga: None reported.',
    offerings: [o('maap', 'Bataan', 'Private')],
  },
  {
    id: 'stem-bs-architecture',
    strandId: 'stem',
    order: 37,
    category: 'Engineering, Maritime, and Architecture',
    name: 'BS Architecture',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on planning, designing, and creating buildings and spaces that are functional, safe, and aesthetically pleasing.',
    generalOverview:
      'Covers architectural design studios, building technology, urban planning, structural principles, and CAD.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Architecture.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 3 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('ua', 'Pampanga', 'Private'),
      o('nu', 'Pampanga', 'Private'),
    ],
  },
  // Mathematics & Education
  {
    id: 'stem-bs-mathematics',
    strandId: 'stem',
    order: 38,
    category: 'Mathematics, Statistics, and Education',
    name: 'BS Mathematics',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies mathematical concepts, theories, and methods used to solve complex problems.',
    generalOverview:
      'Covers calculus, linear and abstract algebra, mathematical analysis, probability, and numerical methods.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Mathematics.',
    availabilitySummary: 'Bataan: 1 public university · Pampanga: 2 public universities.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Bagac Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
    ],
  },
  {
    id: 'stem-bs-applied-mathematics',
    strandId: 'stem',
    order: 39,
    category: 'Mathematics, Statistics, and Education',
    name: 'BS Applied Mathematics',
    isPlaceholderEntry: false,
    shortDescription:
      'Uses mathematical methods and models to solve practical problems in science, business, technology, and engineering.',
    generalOverview:
      'Focuses on differential equations, optimization, computational modeling, and quantitative finance.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Mathematics.',
    availabilitySummary: 'Bataan: None reported · Pampanga: None reported.',
    offerings: [],
  },
  {
    id: 'stem-bs-statistics',
    strandId: 'stem',
    order: 40,
    category: 'Mathematics, Statistics, and Education',
    name: 'BS Statistics',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on collecting, organizing, analyzing, and interpreting data to support research and decision-making.',
    generalOverview:
      'Covers probability theory, statistical inference, survey sampling, regression analysis, and experimental design.',
    isDescriptionPending: false,
    preliminaryNote:
      'Course description provided in collected data; Bataan and Pampanga university offerings pending confirmation.',
    availabilitySummary:
      'Bataan and Pampanga university offerings pending verification.',
    offerings: [],
  },
  {
    id: 'stem-bsed-math-science',
    strandId: 'stem',
    order: 41,
    category: 'Mathematics, Statistics, and Education',
    name: 'BS Secondary Education Major in Mathematics or Sciences',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to become high school teachers specializing in Mathematics or Science subjects.',
    generalOverview:
      'Combines pedagogy, curriculum planning, classroom assessment, and specialized math or science content.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected STEM entry · Education.',
    availabilitySummary: 'Bataan: 5 institutions listed.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Dinalupihan & Bagac Campus'),
      o('trc', 'Bataan', 'Private'),
      o('bhmc', 'Bataan', 'Private'),
      o('sjc-balanga', 'Bataan', 'Private'),
      o('eastwoods', 'Bataan', 'Private', 'Dinalupihan & Balanga'),
    ],
  },

  // =========================================================================
  // ABM – Accountancy, Business, and Management
  // =========================================================================
  {
    id: 'abm-bs-accountancy',
    strandId: 'abm',
    order: 1,
    category: 'Accountancy and Finance',
    name: 'BS in Accountancy (BSA)',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on financial reporting, auditing, taxation, and accounting principles to prepare students for professional accounting careers.',
    generalOverview:
      'Covers financial accounting, cost accounting, auditing standards, business law, and taxation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Accountancy and Finance.',
    availabilitySummary: 'Bataan: 7 institutions · Pampanga: 9 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('pup-bataan', 'Bataan', 'Public'),
      o('unc-bataan', 'Bataan', 'Private'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('trc', 'Bataan', 'Private'),
      o('sjc-balanga', 'Bataan', 'Private', 'Confirm active BSA degree openings directly'),
      o('apcas', 'Bataan', 'Private', 'Asia Pacific College of Balanga City'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
      o('rcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-management-accounting',
    strandId: 'abm',
    order: 2,
    category: 'Accountancy and Finance',
    name: 'BS in Management Accounting (BSMA)',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on using financial information, budgeting, and cost analysis to help businesses make decisions.',
    generalOverview:
      'Emphasizes managerial accounting, strategic planning, budgeting, risk analysis, and internal controls.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Accountancy and Finance.',
    availabilitySummary: '6 institutions listed in collected dataset.',
    offerings: [
      o('letran-bataan', 'Bataan', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('nu', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-accounting-info-systems',
    strandId: 'abm',
    order: 3,
    category: 'Accountancy and Finance',
    name: 'BS in Accounting Information Systems (BSAIS)',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines accounting and information technology to manage financial data and develop computerized accounting systems.',
    generalOverview:
      'Covers enterprise resource planning (ERP), accounting databases, IT auditing, and financial controls.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Accountancy and Finance.',
    availabilitySummary: 'Bataan: 4 institutions · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('unc-bataan', 'Bataan', 'Private'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('olfu', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('sti-pampanga', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-accounting-technology',
    strandId: 'abm',
    order: 4,
    category: 'Accountancy and Finance',
    name: 'BS in Accounting Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on practical accounting skills, bookkeeping, payroll, taxation, and financial record management.',
    generalOverview:
      'Develops applied skills in computerized bookkeeping, tax compliance, payroll processing, and financial reporting.',
    isDescriptionPending: false,
    preliminaryNote:
      'Course description provided in collected data; check BSAIS/BSMA equivalents when confirming campus offerings.',
    availabilitySummary:
      'Campus-level offerings pending separate confirmation (often aligned with BSAIS).',
    offerings: [],
  },
  {
    id: 'abm-bs-business-administration',
    strandId: 'abm',
    order: 5,
    category: 'Business, Trade, and Management',
    name: 'BS in Business Administration (BSBA)',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies business operations, management, marketing, finance, and organizational leadership.',
    generalOverview:
      'Offers core foundations in marketing management, human resources, financial management, and operations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Business & Management.',
    availabilitySummary: 'Bataan: 8 institutions · Pampanga: 15 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Bagac Campus'),
      o('pup-bataan', 'Bataan', 'Public'),
      o('unc-bataan', 'Bataan', 'Private'),
      o('trc', 'Bataan', 'Private'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('sjc-balanga', 'Bataan', 'Private', 'Confirm active BSBA degree openings directly'),
      o('apcas', 'Bataan', 'Private'),
      o('eastwoods', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('ccsfp', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
      o('rcc', 'Pampanga', 'Private'),
      o('sti-pampanga', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-entrepreneurship',
    strandId: 'abm',
    order: 6,
    category: 'Business, Trade, and Management',
    name: 'BS in Entrepreneurship',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to establish, manage, and develop their own businesses and entrepreneurial ventures.',
    generalOverview:
      'Covers business plan creation, opportunity spotting, venture financing, marketing, and small enterprise operations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Business & Management.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 11 institutions.',
    offerings: [
      o('pup-bataan', 'Bataan', 'Public'),
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('bhmc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('ccsfp', 'Pampanga', 'Public'),
      o('olfu', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('ua', 'Pampanga', 'Private'),
      o('srcp', 'Pampanga', 'Private', 'Primarily K–12 / SHS; confirm college BS Entrepreneurship directly'),
      o('hcc', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-economics',
    strandId: 'abm',
    order: 7,
    category: 'Business, Trade, and Management',
    name: 'BS in Economics',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies how individuals, businesses, and governments manage resources, markets, and economic activities.',
    generalOverview:
      'Covers microeconomics, macroeconomics, econometrics, monetary policy, and development economics.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Business & Economics.',
    availabilitySummary: 'Bataan: 1 public university (Bagac Campus).',
    offerings: [o('bpsu', 'Bataan', 'Public', 'Bagac Campus')],
  },
  {
    id: 'abm-bs-customs-administration',
    strandId: 'abm',
    order: 8,
    category: 'Business, Trade, and Management',
    name: 'BS in Customs Administration',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on customs laws, importation, exportation, tariff systems, and international trade regulations.',
    generalOverview:
      'Prepares students for customs brokerage, freight forwarding, tariff classification, and global trade compliance.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Trade & Customs.',
    availabilitySummary: 'Bataan: 1 institution · Pampanga: 2 institutions.',
    offerings: [
      o('apcas', 'Bataan', 'Private'),
      o('mcc', 'Pampanga', 'Public'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-real-estate-management',
    strandId: 'abm',
    order: 9,
    category: 'Business, Trade, and Management',
    name: 'BS in Real Estate Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies property management, real estate investment, property valuation, and real estate transactions.',
    generalOverview:
      'Covers real estate appraisal, brokerage, land laws, urban development, and property portfolio management.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Business & Management.',
    availabilitySummary: 'Pampanga: 3 institutions · Bataan: None reported.',
    offerings: [
      o('psu', 'Pampanga', 'Public'),
      o('spcf', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-legal-management',
    strandId: 'abm',
    order: 10,
    category: 'Business, Trade, and Management',
    name: 'BS in Legal Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines business management and legal studies, focusing on laws, regulations, and business-related legal matters.',
    generalOverview:
      'Covers corporate law, labor regulations, contracts, governance, and management principles.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Business & Legal Studies.',
    availabilitySummary: 'Pampanga: 4 institutions · Bataan: None reported.',
    offerings: [
      o('psu', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-office-administration',
    strandId: 'abm',
    order: 11,
    category: 'Business, Trade, and Management',
    name: 'BS in Office Administration',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to manage office operations, business documents, records, and administrative tasks.',
    generalOverview:
      'Covers executive office procedures, business communication, records systems, and workplace productivity tools.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Office & Operations.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 4 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Bagac Campus'),
      o('eastwoods', 'Bataan', 'Private'),
      o('pwu-bataan', 'Bataan', 'Private'),
      o('mcc', 'Pampanga', 'Public'),
      o('gnc', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('st-thomas', 'Pampanga', 'Private', 'Verify Pampanga location vs. STCAST Davao del Norte'),
    ],
  },
  {
    id: 'abm-bs-tourism-management',
    strandId: 'abm',
    order: 12,
    category: 'Hospitality and Tourism',
    name: 'BS in Tourism Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on travel services, tourism operations, tour planning, and destination management.',
    generalOverview:
      'Covers airline and travel operations, sustainable tourism, events planning, and cultural heritage tourism.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Tourism & Hospitality.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 8 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga & Main Campus'),
      o('apcas', 'Bataan', 'Private'),
      o('subic-montessori', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private', 'Far Eastern University'),
      o('spcf', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('rcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'abm-bs-hospitality-management',
    strandId: 'abm',
    order: 13,
    category: 'Hospitality and Tourism',
    name: 'BS in Hospitality Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies hotel and restaurant operations, food services, accommodation management, and customer service.',
    generalOverview:
      'Covers lodging operations, culinary fundamentals, food and beverage service, and hospitality leadership.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ABM entry · Tourism & Hospitality.',
    availabilitySummary: 'Bataan: 6 institutions · Pampanga: 13 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Main & Bagac Campus'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('pwu-bataan', 'Bataan', 'Private'),
      o('eastwoods', 'Bataan', 'Private'),
      o('bhmc', 'Bataan', 'Private'),
      o('apcas', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private', 'Far Eastern University'),
      o('ua', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('mtqc', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
      o('sti-pampanga', 'Pampanga', 'Private', 'STI San Fernando & STI Angeles'),
      o('rcc', 'Pampanga', 'Private'),
    ],
  },

  // =========================================================================
  // HUMSS – Humanities and Social Sciences
  // =========================================================================
  {
    id: 'humss-political-science',
    strandId: 'humss',
    order: 1,
    category: 'Political, Legal, and Public Service',
    name: 'AB / BS Political Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies government, political systems, public policies, international relations, and political theories.',
    generalOverview:
      'Examines constitutional law, comparative politics, Philippine governance, and policy research.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Political & Legal Studies.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: PSU, HAU, AUF.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-legal-management',
    strandId: 'humss',
    order: 2,
    category: 'Political, Legal, and Public Service',
    name: 'BS in Legal Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines business management and legal studies, focusing on laws, regulations, and legal matters related to organizations.',
    generalOverview:
      'Bridges organizational management, statutory compliance, contracts, and pre-law foundations.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Political & Legal Studies.',
    availabilitySummary: 'Bataan: None reported · Pampanga: PSU, MCC, HAU, AUF.',
    offerings: [
      o('psu', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-international-studies',
    strandId: 'humss',
    order: 3,
    category: 'Political, Legal, and Public Service',
    name: 'BA / BS International Studies or Diplomacy',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on international relations, global issues, diplomacy, foreign policies, and relationships between countries.',
    generalOverview:
      'Covers foreign affairs, international organizations, diplomatic history, and cross-cultural diplomacy.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Political & Legal Studies.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: PSU, HAU, AUF.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-public-administration',
    strandId: 'humss',
    order: 4,
    category: 'Political, Legal, and Public Service',
    name: 'BS Public Administration',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies government operations, public policies, leadership, and the management of public services.',
    generalOverview:
      'Focuses on local and national governance, public budgeting, administrative law, and civic leadership.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Political & Legal Studies.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: PSU, HAU, AUF.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-psychology',
    strandId: 'humss',
    order: 5,
    category: 'Behavioral and Social Sciences',
    name: 'AB / BS Psychology',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies human behavior, emotions, mental processes, and how people think, feel, and interact.',
    generalOverview:
      'Covers developmental, abnormal, industrial-organizational, and experimental psychology along with psychological testing.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-sociology',
    strandId: 'humss',
    order: 6,
    category: 'Behavioral and Social Sciences',
    name: 'AB / BA Sociology',
    isPlaceholderEntry: false,
    shortDescription:
      'Examines society, social relationships, cultures, institutions, and social issues affecting communities.',
    generalOverview:
      'Covers social theory, demographic research, community dynamics, and social institutions.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-social-work',
    strandId: 'humss',
    order: 7,
    category: 'Behavioral and Social Sciences',
    name: 'BS Social Work',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to help individuals, families, and communities address social problems and improve their quality of life.',
    generalOverview:
      'Covers social welfare policies, casework, community organizing, and supervised fieldwork.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-anthropology',
    strandId: 'humss',
    order: 8,
    category: 'Behavioral and Social Sciences',
    name: 'BA / AB Anthropology',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies human cultures, societies, traditions, origins, and development throughout history.',
    generalOverview:
      'Covers cultural anthropology, ethnography, archaeology, and human evolutionary studies.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-history',
    strandId: 'humss',
    order: 9,
    category: 'Behavioral and Social Sciences',
    name: 'BA / AB History',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on past events, historical documents, civilizations, and their influence on present-day society.',
    generalOverview:
      'Covers historiography, archival research, Philippine and world history, and heritage studies.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-economics',
    strandId: 'humss',
    order: 10,
    category: 'Behavioral and Social Sciences',
    name: 'BS Economics',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies how individuals, businesses, and governments manage resources, markets, and economic activities.',
    generalOverview:
      'Analyzes economic behavior, fiscal policy, markets, and quantitative economic reasoning.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Behavioral & Social Sciences.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-communication',
    strandId: 'humss',
    order: 11,
    category: 'Communication, Arts, and Humanities',
    name: 'AB / BA Communication',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on effective communication, media production, public relations, advertising, and communication strategies.',
    generalOverview:
      'Covers broadcasting, digital media, corporate communication, media ethics, and public speaking.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Communication & Media.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-journalism',
    strandId: 'humss',
    order: 12,
    category: 'Communication, Arts, and Humanities',
    name: 'AB / BA Journalism',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to research, write, report, and present news and information through different media platforms.',
    generalOverview:
      'Covers investigative reporting, news writing, editorial ethics, photojournalism, and digital publishing.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Communication & Media.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-creative-writing',
    strandId: 'humss',
    order: 13,
    category: 'Communication, Arts, and Humanities',
    name: 'BFA / BA Creative Writing',
    isPlaceholderEntry: false,
    shortDescription:
      'Develops writing skills in creating stories, poetry, essays, scripts, and other literary works (while BFA focuses on artistic skills and creativity through visual arts and design).',
    generalOverview:
      'Includes fiction, poetry, drama, creative nonfiction workshops, and visual or literary expression.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Arts & Writing.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-literature',
    strandId: 'humss',
    order: 14,
    category: 'Communication, Arts, and Humanities',
    name: 'AB / BA Literature, English, or Filipino',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies literary works, language, culture, and written expressions in English or Filipino.',
    generalOverview:
      'Examines literary criticism, Philippine and world literature, linguistics, and translation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Literature & Languages.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-philosophy',
    strandId: 'humss',
    order: 15,
    category: 'Communication, Arts, and Humanities',
    name: 'AB / BA Philosophy',
    isPlaceholderEntry: false,
    shortDescription:
      'Examines fundamental questions about human existence, knowledge, morality, logic, and reality.',
    generalOverview:
      'Covers logic, ethics, epistemology, metaphysics, and history of philosophical thought.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Philosophy.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-beed',
    strandId: 'humss',
    order: 16,
    category: 'Education and Criminology',
    name: 'Bachelor of Elementary Education (BEEd)',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to teach children in elementary school and develop their foundational knowledge and skills.',
    generalOverview:
      'Covers child development, elementary teaching strategies, curriculum design, and practice teaching.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Education.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga, Dinalupihan, and Bagac Campus'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-bsed',
    strandId: 'humss',
    order: 17,
    category: 'Education and Criminology',
    name: 'Bachelor of Secondary Education (BSEd)',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to teach junior and senior high school students in specialized subject areas.',
    generalOverview:
      'Covers adolescent learning, subject-area pedagogy, classroom assessment, and teaching internships.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HUMSS entry · Education.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga, Dinalupihan, and Bagac Campus'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'humss-bs-criminology',
    strandId: 'humss',
    order: 18,
    category: 'Education and Criminology',
    name: 'BS Criminology',
    isPlaceholderEntry: false,
    shortDescription:
      '[Course description will be added by the research group.]',
    generalOverview:
      '[General overview will be added once supplied by the research group.]',
    isDescriptionPending: true,
    preliminaryNote:
      'Collected HUMSS entry with verified university listings; description not yet included in the collected descriptions section.',
    availabilitySummary: 'Bataan: 2 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga, Dinalupihan, and Bagac Campus'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('neu', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
    ],
  },

  // =========================================================================
  // HE – Home Economics
  // =========================================================================
  {
    id: 'he-bs-hospitality-management',
    strandId: 'he',
    order: 1,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Hospitality Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on hotel and restaurant operations, accommodation services, food services, and customer relations.',
    generalOverview:
      'Covers front-office operations, housekeeping, culinary basics, event management, and hospitality service quality.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Hospitality.',
    availabilitySummary: 'Bataan: 6 institutions · Pampanga: 13 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Main and Bagac Campus'),
      o('letran-bataan', 'Bataan', 'Private'),
      o('pwu-bataan', 'Bataan', 'Private'),
      o('eastwoods', 'Bataan', 'Private'),
      o('bhmc', 'Bataan', 'Private'),
      o('apcas', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('psau', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private', 'Far Eastern University'),
      o('ua', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('mtqc', 'Pampanga', 'Private'),
      o('gnc', 'Pampanga', 'Private'),
      o('sti-pampanga', 'Pampanga', 'Private', 'STI San Fernando & STI Angeles'),
      o('rcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'he-bs-culinary-arts',
    strandId: 'he',
    order: 2,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Culinary Arts / Culinary Management',
    isPlaceholderEntry: false,
    shortDescription:
      "Develops students' skills in food preparation, cooking techniques, menu planning, baking, and food presentation.",
    generalOverview:
      'Covers kitchen operations, pastry and baking, international cuisines, food costing, and safety.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Culinary.',
    availabilitySummary: 'Bataan: BPSU (Balanga & Orani) · Pampanga: 5 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga and Orani Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'he-bs-food-technology',
    strandId: 'he',
    order: 3,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Food Technology',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies food processing, preservation, safety, quality control, and the development of new food products.',
    generalOverview:
      'Covers food chemistry, preservation techniques, quality assurance, and food innovation.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Food Science.',
    availabilitySummary: 'Bataan: BPSU (Balanga & Orani) · Pampanga: 5 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga and Orani Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'he-bs-nutrition-dietetics',
    strandId: 'he',
    order: 4,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Nutrition and Dietetics',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on nutrition, food science, meal planning, and promoting health through proper diet and nutrition.',
    generalOverview:
      'Covers therapeutic meal planning, institutional foodservice, public health nutrition, and dietetics.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Nutrition.',
    availabilitySummary: 'Bataan: BPSU (Balanga & Orani) · Pampanga: 5 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga and Orani Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'he-bs-tourism-management',
    strandId: 'he',
    order: 5,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Tourism Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students for careers in travel services, tour operations, tourism planning, and destination management.',
    generalOverview:
      'Covers airline reservations, tour guiding, destination marketing, and ecotourism.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Tourism.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 8 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga and Main Campus'),
      o('apcas', 'Bataan', 'Private'),
      o('subic-montessori', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('mcc', 'Pampanga', 'Public'),
      o('hau', 'Pampanga', 'Private'),
      o('auf', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private', 'Far Eastern University'),
      o('spcf', 'Pampanga', 'Private'),
      o('hcc', 'Pampanga', 'Private'),
      o('rcc', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'he-bs-cruise-management',
    strandId: 'he',
    order: 6,
    category: 'Hospitality, Culinary, and Tourism',
    name: 'BS in Cruise Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on cruise ship operations, passenger services, hospitality, and the management of onboard facilities and activities.',
    generalOverview:
      'Covers maritime hospitality, guest relations, onboard food and beverage operations, and cruise itineraries.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected HE entry · Cruise & Maritime Hospitality.',
    availabilitySummary: 'Bataan: BPSU (Balanga & Orani) · Pampanga: 6 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga and Orani Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('feu-pampanga', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },

  // =========================================================================
  // ICT – Information and Communications Technology
  // =========================================================================
  {
    id: 'ict-bsit',
    strandId: 'ict',
    order: 1,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in Information Technology (BSIT)',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on developing, managing, and maintaining computer systems, networks, software, and technological solutions.',
    generalOverview:
      'Covers systems administration, networking, web development, databases, and enterprise IT support.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Information Technology.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('pup-bataan', 'Bataan', 'Public', 'Mariveles Branch'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-angeles', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-bscs',
    strandId: 'ict',
    order: 2,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in Computer Science (BSCS)',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies programming, algorithms, software development, and the theoretical foundations of computing.',
    generalOverview:
      'Covers software architecture, algorithms, artificial intelligence basics, and computational theory.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Computer Science.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('pup-bataan', 'Bataan', 'Public', 'Mariveles Branch'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-angeles', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-bsis',
    strandId: 'ict',
    order: 3,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in Information Systems (BSIS)',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines business and technology to develop and manage information systems that improve organizational operations.',
    generalOverview:
      'Focuses on business process modeling, enterprise systems, analytics, and IT governance.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Information Systems.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('pup-bataan', 'Bataan', 'Public', 'Mariveles Branch'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-angeles', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-bsds',
    strandId: 'ict',
    order: 4,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in Data Science (BSDS)',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on collecting, analyzing, and interpreting large amounts of data to discover patterns and support decision-making.',
    generalOverview:
      'Covers statistical analysis, data pipelines, predictive modeling, and data visualization.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Data Science.',
    availabilitySummary: 'Bataan: 3 institutions · Pampanga: 7 institutions.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('pup-bataan', 'Bataan', 'Public', 'Mariveles Branch'),
      o('trc', 'Bataan', 'Private'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('hau', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
      o('sti-angeles', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
      o('spcf', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-bsemc',
    strandId: 'ict',
    order: 5,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in Entertainment and Multimedia Computing (BSEMC)',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines technology and creativity to develop computer games, digital entertainment, multimedia applications, and interactive content.',
    generalOverview:
      'Covers game design, interactive graphics, digital audio/video integration, and simulation development.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Entertainment & Media Computing.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: AUF, STI San Fernando.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('auf', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-ba-bfa-multimedia-arts',
    strandId: 'ict',
    order: 6,
    category: 'Computing, Data, and Interactive Media',
    name: 'BA / BFA in Multimedia Arts',
    isPlaceholderEntry: false,
    shortDescription:
      'Develops creative and technical skills in digital illustration, animation, photography, video production, graphic design, and multimedia content creation.',
    generalOverview:
      'Covers visual design, digital storytelling, motion graphics, photography, and multimedia production.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · Multimedia Arts.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: AUF, STI San Fernando.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('auf', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'ict-bs-esports',
    strandId: 'ict',
    order: 7,
    category: 'Computing, Data, and Interactive Media',
    name: 'BS in ESports',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on competitive gaming, eSports management, event organization, team management, and the gaming industry.',
    generalOverview:
      'Covers esports operations, tournament broadcasting, team coaching, gaming ecosystems, and event management.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected ICT entry · ESports.',
    availabilitySummary: 'Bataan: BPSU (Balanga) · Pampanga: AUF, STI San Fernando.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Balanga Campus'),
      o('auf', 'Pampanga', 'Private'),
      o('sti-san-fernando', 'Pampanga', 'Private'),
    ],
  },

  // =========================================================================
  // SPORTS – Sports Track
  // =========================================================================
  {
    id: 'sports-bachelor-physical-education',
    strandId: 'sports',
    order: 1,
    category: 'Physical Education, Sports, and Rehabilitation',
    name: 'Bachelor of Physical Education (BPE)',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to teach physical education and promote physical fitness, sports, and healthy lifestyles.',
    generalOverview:
      'Covers movement education, sports pedagogy, coaching fundamentals, and school wellness programming.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected SPORTS entry · Physical Education.',
    availabilitySummary: 'Bataan: BPSU (Orani & Balanga) · Pampanga: PSU, AUF, OLFU.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani and Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'sports-bs-sports-science',
    strandId: 'sports',
    order: 2,
    category: 'Physical Education, Sports, and Rehabilitation',
    name: 'BS in Sports Science / Exercise and Sports Science',
    isPlaceholderEntry: false,
    shortDescription:
      'Studies the science behind human movement, physical performance, exercise, and athletic development, focusing on fitness training to improve physical health and athletic abilities.',
    generalOverview:
      'Covers exercise physiology, biomechanics, strength and conditioning, and athletic performance testing.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected SPORTS entry · Sports & Exercise Science.',
    availabilitySummary: 'Bataan: BPSU (Orani & Balanga) · Pampanga: PSU, AUF, OLFU.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani and Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'sports-bs-fitness-sports-management',
    strandId: 'sports',
    order: 3,
    category: 'Physical Education, Sports, and Rehabilitation',
    name: 'BS in Fitness and Sports Management',
    isPlaceholderEntry: false,
    shortDescription:
      'Combines fitness training, sports development, and business management to prepare students for careers in fitness and sports organizations.',
    generalOverview:
      'Covers sports facility operations, fitness program design, athletic marketing, and sports event administration.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected SPORTS entry · Sports Management.',
    availabilitySummary: 'Bataan: BPSU (Orani & Balanga) · Pampanga: PSU, AUF, OLFU.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani and Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'sports-bs-physical-therapy',
    strandId: 'sports',
    order: 4,
    category: 'Physical Education, Sports, and Rehabilitation',
    name: 'BS in Physical Therapy',
    isPlaceholderEntry: false,
    shortDescription:
      'Prepares students to help individuals recover movement, strength, and physical abilities through rehabilitation and therapeutic exercises.',
    generalOverview:
      'Covers musculoskeletal anatomy, therapeutic modalities, injury rehabilitation, and clinical patient care.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected SPORTS entry · Rehabilitation.',
    availabilitySummary: 'Bataan: BPSU (Orani & Balanga) · Pampanga: PSU, AUF, OLFU.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani and Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
  {
    id: 'sports-bs-nutrition-dietetics',
    strandId: 'sports',
    order: 5,
    category: 'Physical Education, Sports, and Rehabilitation',
    name: 'BS in Nutrition and Dietetics',
    isPlaceholderEntry: false,
    shortDescription:
      'Focuses on food science, proper nutrition, meal planning, and dietary practices that support health and physical performance.',
    generalOverview:
      'Covers sports and clinical nutrition, dietary assessment, hydration, and metabolic wellness.',
    isDescriptionPending: false,
    preliminaryNote: 'Collected SPORTS entry · Sports Nutrition.',
    availabilitySummary: 'Bataan: BPSU (Orani & Balanga) · Pampanga: PSU, AUF, OLFU.',
    offerings: [
      o('bpsu', 'Bataan', 'Public', 'Orani and Balanga Campus'),
      o('psu', 'Pampanga', 'Public'),
      o('auf', 'Pampanga', 'Private'),
      o('olfu', 'Pampanga', 'Private'),
    ],
  },
] as const;

export const UNIVERSITY_DIRECTORY: readonly UniversityDirectoryEntry[] =
  COLLEGE_PROGRAMS.flatMap((program) =>
    program.offerings.map((offering, idx) => {
      const inst = INSTITUTIONS[offering.institutionId];
      return {
        id: `${program.id}--${offering.institutionId}--${idx}`,
        programId: program.id,
        institutionId: offering.institutionId,
        universityName: inst ? inst.name : offering.institutionId,
        province: offering.province,
        sector: offering.sector,
        location: offering.campusNote
          ? `${offering.province} · ${offering.campusNote}`
          : inst
            ? inst.location
            : offering.province,
        programOfferedLabel: program.name,
        universityInfo:
          inst?.summary ??
          'Collected from research group directory; confirm campus availability directly with the institution.',
        officialWebsiteLabel:
          inst?.websiteLabel ?? '[Official link pending verification]',
        officialWebsiteUrl: inst?.websiteUrl ?? null,
        isPendingVerification:
          inst?.verificationStatus !== 'Collected Program Listing',
      };
    }),
  );
