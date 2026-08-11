import { redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { ShTopbar } from "@/components/skillhub/layout/sh-topbar";
import { ShSidebar } from "@/components/skillhub/layout/sh-sidebar";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  return (
    <div className="min-h-screen">
      <ShTopbar name={user.name} xp={user.xp} streak={user.streak} />
      <div className="mx-auto flex max-w-[1600px]">
        <ShSidebar variant="student" />
        <main className="min-w-0 flex-1 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
