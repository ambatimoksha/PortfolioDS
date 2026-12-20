export type SkillStatus =
  | 'Core Foundation'
  | 'Practically Used'
  | 'Currently Learning'
  | 'Planned in Projects'
  | 'Additional Knowledge';

export type ProjectStatus = 'Proposed' | 'In Progress' | 'Completed';

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  mainHeading: string;
  professionalTitle: string;
  supportingTagline: string;
  secondaryTagline: string;
  heroIntro: string;
  rotatingRoles: string[];
  identityHeadline: string;
  location: string;
  email: string;
  phone: string;
  photoUrl: string | null; // Place your portrait in public/profile.jpg and set '/profile.jpg'
  resumeUrl: string;
  resumeFileName: string;
  portfolioUrl: string;
  contactFormEndpoint: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
  };
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: 'BarChart3' | 'BrainCircuit' | 'Sparkles';
}

export interface AboutInfo {
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface JourneyMilestone {
  id: string;
  timestampLabel: string;
  type: 'education' | 'programming' | 'training' | 'projects' | 'ai' | 'growth';
  status: 'completed' | 'pursuing' | 'learning' | 'planned';
  statusLabel: string;
  period?: string;
  title: string;
  subtitle: string;
  institution?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  jumpToSectionId: string;
  jumpLabel: string;
}

export interface SkillItem {
  name: string;
  status: SkillStatus;
  description: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  subtitle: string;
  icon:
    | 'Code2'
    | 'LineChart'
    | 'BrainCircuit'
    | 'Sparkles'
    | 'Database'
    | 'BarChart3'
    | 'Wrench'
    | 'Layers';
  skills: SkillItem[];
  note?: string;
}

export interface ProjectPhase {
  phase: string;
  title: string;
  environment?: string;
  summary: string;
  steps: string[];
}

export interface ProjectFolderTree {
  rootName: string;
  lines: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  thumbnailType: 'heart-disease' | 'customer-churn' | 'connectify';
  accent: 'rose' | 'violet' | 'cyan';
  screenshotUrl: string | null;
  problemStatement: string;
  objective: string;
  description: string;
  datasetInfo: string;
  techStack: string[];
  methodology: string[];
  keyFeatures: string[];
  techniques: string[];
  resultsNote: string;
  disclaimer?: string;
  additionalNotes?: {
    heading: string;
    items: { label: string; detail: string }[];
  };
  phases?: ProjectPhase[];
  folderStructure?: ProjectFolderTree;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface EducationItem {
  degree: string;
  branch?: string;
  institution: string;
  location: string;
  primary: boolean;
  notes?: string[];
}

export interface LearningItem {
  id: string;
  title: string;
  institute?: string;
  status: 'Currently Pursuing' | 'Learning' | 'Practically Implemented' | 'Completed';
  description: string;
  topics: string[];
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  projectTitle: string;
  date?: string;
  description: string;
  type: 'Hackathon Achievement' | 'Project Expo Participation';
  icon: 'Award' | 'Trophy';
  link: string;
  linkLabel: string;
}

export interface CertificationItem {
  id: string;
  order: number;
  title: string;
  issuer: string;
  status: 'Currently Pursuing' | 'Completed';
  dateRange?: string;
  description: string;
  certificateUrl: string | null;
  note?: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  description: string;
  icon: 'Music' | 'BookOpen';
}

export interface CodingProfileItem {
  platform: 'GitHub' | 'LinkedIn' | 'LeetCode' | 'HackerRank' | 'GeeksforGeeks';
  username: string | null;
  url: string | null;
  focus: string;
  description: string;
  statusNote: string;
}
