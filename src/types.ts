export interface AtsBreakdown {
  keywordMatch: number;
  formattingScore: number;
  impactMetricsScore: number;
  roleAlignmentScore: number;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  keyAchievements: string[];
  matchedKeywords: string[];
}

export interface SkillCategory {
  technical: string[];
  soft: string[];
  missingOrRecommended: string[];
}

export interface KeywordMatchItem {
  keyword: string;
  status: 'matched' | 'missing' | 'recommended';
  category: string;
  relevance: string;
}

export interface StarFramework {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface TechnicalQuestion {
  question: string;
  rationale: string;
  hint: string;
  starFramework: StarFramework;
}

export interface PortfolioHighlight {
  projectName: string;
  description: string;
  keyMetrics: string;
  relevanceToJD: string;
}

export interface RedFlagTalkingPoint {
  point: string;
  strategy: string;
  responseTemplate: string;
}

export interface InterviewPrepData {
  technicalQuestions: TechnicalQuestion[];
  portfolioHighlights: PortfolioHighlight[];
  redFlagsAndTalkingPoints: RedFlagTalkingPoint[];
}

export interface TailoredResponseData {
  atsScore: number;
  atsBreakdown: AtsBreakdown;
  tailoredSummary: string;
  experience: ExperienceItem[];
  skills: SkillCategory;
  coverLetter: string;
  keywordMatches: KeywordMatchItem[];
  interviewPrep: InterviewPrepData;
}

export interface SamplePreset {
  id: string;
  title: string;
  role: string;
  company: string;
  badge: string;
  resumeText: string;
  jobDescriptionText: string;
}
