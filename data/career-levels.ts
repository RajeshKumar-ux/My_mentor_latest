export type CareerLevel = {
  level: number;
  title: string;
  icon: string;
  xp: number;
  description: string;
  status: "completed" | "current" | "locked";
};

export const CAREER_LEVELS: CareerLevel[] = [
  { level: 1, title: "Dream", icon: "✨", xp: 100, description: "Discover your dream career.", status: "completed" },
  { level: 2, title: "Discover", icon: "🧭", xp: 200, description: "Unlock careers.", status: "completed" },
  { level: 3, title: "Plan", icon: "🗺️", xp: 350, description: "Generate Career Roadmap.", status: "completed" },
  { level: 4, title: "Learn", icon: "📚", xp: 500, description: "Complete SkillHub courses.", status: "current" },
  { level: 5, title: "Projects", icon: "🛠️", xp: 700, description: "Build portfolio.", status: "locked" },
  { level: 6, title: "Career Graph", icon: "📊", xp: 900, description: "Track achievements.", status: "locked" },
  { level: 7, title: "Career Readiness", icon: "🎯", xp: 1200, description: "Measure employability.", status: "locked" },
  { level: 8, title: "Placement", icon: "💼", xp: 1600, description: "Prepare interviews.", status: "locked" },
  { level: 9, title: "Career Growth", icon: "📈", xp: 2200, description: "Upskill continuously.", status: "locked" },
  { level: 10, title: "Leadership", icon: "👑", xp: 3000, description: "Lead teams.", status: "locked" },
  { level: 11, title: "Mentor", icon: "🤝", xp: 5000, description: "Guide others.", status: "locked" },
];
