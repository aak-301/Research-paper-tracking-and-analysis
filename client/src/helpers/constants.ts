// Research Domain constants
export const ResearchDomain = {
  COMPUTER_SCIENCE: 'Computer Science',
  BIOLOGY: 'Biology',
  PHYSICS: 'Physics',
  CHEMISTRY: 'Chemistry',
  MATHEMATICS: 'Mathematics',
  SOCIAL_SCIENCES: 'Social Sciences',
} as const;

// Reading Stage constants
export const ReadingStage = {
  ABSTRACT_READ: 'Abstract Read',
  INTRODUCTION_DONE: 'Introduction Done',
  METHODOLOGY_DONE: 'Methodology Done',
  RESULTS_ANALYZED: 'Results Analyzed',
  FULLY_READ: 'Fully Read',
  NOTES_COMPLETED: 'Notes Completed',
} as const;

// Impact Score constants
export const ImpactScore = {
  HIGH_IMPACT: 'High Impact',
  MEDIUM_IMPACT: 'Medium Impact',
  LOW_IMPACT: 'Low Impact',
  UNKNOWN: 'Unknown',
} as const;

// Date range filter options
export const DateRangeOptions = {
  THIS_WEEK: 'This Week',
  THIS_MONTH: 'This Month',
  LAST_3_MONTHS: 'Last 3 Months',
  ALL_TIME: 'All time',
} as const;

// Type exports for TypeScript
export type ResearchDomainType = typeof ResearchDomain[keyof typeof ResearchDomain];
export type ReadingStageType = typeof ReadingStage[keyof typeof ReadingStage];
export type ImpactScoreType = typeof ImpactScore[keyof typeof ImpactScore];
export type DateRangeType = typeof DateRangeOptions[keyof typeof DateRangeOptions];
