export type Role = "student" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  createdAt: string;
};

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type CourseStatus = "draft" | "published";

export type Course = {
  id: string;
  name: string;
  description: string;
  thumbnailEmoji: string;
  language: string;
  difficulty: Difficulty;
  estimatedDuration: string;
  status: CourseStatus;
  certificateTemplate: string;
  stageIds: string[];
  createdAt: string;
};

export type StageName = "Beginner" | "Intermediate" | "Expert";

export type Stage = {
  id: string;
  courseId: string;
  name: StageName;
  order: number;
  levelIds: string[];
};

export type Level = {
  id: string;
  courseId: string;
  stageId: string;
  number: number;
  title: string;
  description: string;
  objectives: string[];
  xpReward: number;
  passPercentage: number;
  estimatedDuration: string;
  videoId: string;
  theory: TheoryContent;
};

export type TheoryContent = {
  objectives: string[];
  explanation: string;
  codeExamples: { title: string; code: string; language: string }[];
  bestPractices: string[];
  commonMistakes: string[];
  notesUrl: string;
  referenceLinks: { label: string; url: string }[];
};

export type Video = {
  id: string;
  levelId: string;
  url: string;
  thumbnail: string;
  durationSeconds: number;
  transcript: string;
  notes: string;
  resources: { label: string; url: string }[];
  checkpointIds: string[];
};

export type CheckpointType = "concept" | "business" | "feature" | "project";

export type TestCase = {
  id: string;
  input: string;
  expectedOutput: string;
  description?: string;
  matchType?: "exact" | "contains" | "regex";
  hidden: boolean;
};

export type Checkpoint = {
  id: string;
  videoId: string;
  levelId: string;
  order: 1 | 2 | 3 | 4;
  timestampSeconds: number;
  type: CheckpointType;
  title: string;
  businessScenario: string;
  problemStatement: string;
  learningObjective: string;
  expectedSkills: string[];
  difficulty: Difficulty;
  programmingLanguage: string;
  starterCode: string;
  constraints: string[];
  testCases: TestCase[];
  hints: string[];
  solution: string;
  explanation: string;
  marks: number;
  xp: number;
  retryLimit: number;
};

export type Enrollment = {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
};

export type LevelProgress = {
  userId: string;
  levelId: string;
  courseId: string;
  stageId: string;
  videoWatched: boolean;
  checkpointsCompleted: string[];
  completed: boolean;
  completedAt: string | null;
  xpEarned: number;
};

export type SubmissionResult = {
  testCaseId: string;
  passed: boolean;
  actualOutput: string;
  expectedOutput: string;
  error: string | null;
  hidden: boolean;
};

export type Submission = {
  id: string;
  userId: string;
  checkpointId: string;
  levelId: string;
  code: string;
  language: string;
  passed: boolean;
  results: SubmissionResult[];
  executionTimeMs: number;
  submittedAt: string;
};

export type Certificate = {
  id: string;
  userId: string;
  courseId: string;
  issuedAt: string;
};

export type SkillHubDB = {
  users: User[];
  courses: Course[];
  stages: Stage[];
  levels: Level[];
  videos: Video[];
  checkpoints: Checkpoint[];
  enrollments: Enrollment[];
  progress: LevelProgress[];
  submissions: Submission[];
  certificates: Certificate[];
};
