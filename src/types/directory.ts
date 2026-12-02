export type StrandId = 'abm' | 'humss' | 'stem' | 'he' | 'ict' | 'sports';

export type Province = 'Bataan' | 'Pampanga';

export type InstitutionSector = 'Public' | 'Private' | 'Unspecified';

export type VerificationStatus =
  | 'Collected Program Listing'
  | 'Supplemental Lead (Verify Before Publishing)'
  | 'Reported Closed / Unverified';

export interface ShsStrand {
  id: StrandId;
  code: string;
  name: string;
  trackLabel: string;
  summary: string;
}

export interface InstitutionProfile {
  id: string;
  name: string;
  province: Province;
  sector: InstitutionSector;
  location: string;
  websiteUrl: string | null;
  websiteLabel: string;
  verificationStatus: VerificationStatus;
  summary?: string;
}

export interface ProgramOffering {
  institutionId: string;
  province: Province;
  sector: InstitutionSector;
  campusNote?: string;
}

export interface CollegeProgram {
  id: string;
  strandId: StrandId;
  order: number;
  category: string;
  name: string;
  isPlaceholderEntry: boolean;
  shortDescription: string;
  generalOverview: string;
  isDescriptionPending: boolean;
  preliminaryNote: string;
  offerings: ProgramOffering[];
  availabilitySummary: string;
}

export interface UniversityDirectoryEntry {
  id: string;
  programId: string;
  institutionId: string;
  universityName: string;
  province: Province;
  sector: InstitutionSector;
  location: string;
  programOfferedLabel: string;
  universityInfo: string;
  officialWebsiteLabel: string;
  officialWebsiteUrl: string | null;
  isPendingVerification: boolean;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'strands' }
  | { view: 'strand-programs'; strandId: StrandId }
  | { view: 'program-detail'; programId: string }
  | {
      view: 'universities';
      programId?: string;
      strandId?: StrandId;
      institutionId?: string;
      tab?: 'offerings' | 'institutions';
    }
  | { view: 'tesda'; strandId?: StrandId }
  | { view: 'about' };
