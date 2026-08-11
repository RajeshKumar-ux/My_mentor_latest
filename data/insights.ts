export type InsightCard = {
  title: string;
  value: number;
  unit: string;
  type: "line" | "circular" | "bar" | "counter";
  trend: { x: string; y: number }[];
};

export const INSIGHTS: InsightCard[] = [
  {
    title: "Career Score",
    value: 812,
    unit: "",
    type: "line",
    trend: [
      { x: "M1", y: 420 },
      { x: "M2", y: 510 },
      { x: "M3", y: 590 },
      { x: "M4", y: 660 },
      { x: "M5", y: 740 },
      { x: "M6", y: 812 },
    ],
  },
  {
    title: "Career Readiness",
    value: 72,
    unit: "%",
    type: "circular",
    trend: [],
  },
  {
    title: "Resume Strength",
    value: 84,
    unit: "%",
    type: "bar",
    trend: [],
  },
  {
    title: "Interview Readiness",
    value: 60,
    unit: "%",
    type: "bar",
    trend: [],
  },
  {
    title: "Skill Growth",
    value: 46,
    unit: "%",
    type: "line",
    trend: [
      { x: "M1", y: 12 },
      { x: "M2", y: 18 },
      { x: "M3", y: 24 },
      { x: "M4", y: 30 },
      { x: "M5", y: 38 },
      { x: "M6", y: 46 },
    ],
  },
  {
    title: "Placement Probability",
    value: 78,
    unit: "%",
    type: "circular",
    trend: [],
  },
  {
    title: "Industry Match",
    value: 91,
    unit: "%",
    type: "bar",
    trend: [],
  },
  {
    title: "Learning Progress",
    value: 67,
    unit: "%",
    type: "bar",
    trend: [],
  },
  {
    title: "Projects Completed",
    value: 6,
    unit: "",
    type: "counter",
    trend: [],
  },
  {
    title: "Career Momentum",
    value: 88,
    unit: "%",
    type: "line",
    trend: [
      { x: "M1", y: 40 },
      { x: "M2", y: 52 },
      { x: "M3", y: 58 },
      { x: "M4", y: 70 },
      { x: "M5", y: 79 },
      { x: "M6", y: 88 },
    ],
  },
];
