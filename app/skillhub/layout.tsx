import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Digipin Academy — SkillHub",
    template: "%s | Digipin Academy",
  },
  description:
    "Digipin Academy's interactive developer learning platform — video lessons with real coding checkpoints, gamified progression, and hands-on projects.",
};

export default function SkillHubLayout({ children }: { children: React.ReactNode }) {
  return <div className="sh-root">{children}</div>;
}
