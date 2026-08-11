import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/skillhub/auth";

export default async function SkillHubIndex() {
  const user = await getCurrentUser();
  if (!user) redirect("/skillhub/login");
  redirect(user.role === "admin" ? "/skillhub/admin" : "/skillhub/dashboard");
}
