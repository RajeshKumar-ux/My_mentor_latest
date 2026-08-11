export const COMPARISON_COLUMNS = [
  "ChatGPT",
  "YouTube",
  "Coursera",
  "LinkedIn Learning",
  "College Career Cell",
  "MyMentor",
] as const;

// true = available, false = not available
export const COMPARISON_ROWS: { feature: string; support: boolean[] }[] = [
  { feature: "Career Discovery", support: [true, false, false, false, true, true] },
  { feature: "Career Roadmaps", support: [true, false, false, false, false, true] },
  { feature: "Skill Learning", support: [false, true, true, true, false, true] },
  { feature: "Career Graph", support: [false, false, false, false, false, true] },
  { feature: "Career Readiness Index", support: [false, false, false, false, false, true] },
  { feature: "Projects", support: [false, true, true, false, false, true] },
  { feature: "Internships", support: [false, false, false, false, true, true] },
  { feature: "Mentorship", support: [false, false, false, false, false, true] },
  { feature: "Career Analytics", support: [false, false, false, true, false, true] },
  { feature: "Placement Preparation", support: [true, true, false, true, true, true] },
  { feature: "Career Growth", support: [false, false, false, true, false, true] },
  { feature: "Progress Tracking", support: [false, false, true, true, false, true] },
  { feature: "Industry Readiness", support: [false, false, false, false, false, true] },
];
