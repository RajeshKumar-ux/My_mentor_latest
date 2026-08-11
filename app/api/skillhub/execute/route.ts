import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { executeCode, type SupportedLanguage } from "@/lib/skillhub/execute";

const SUPPORTED: SupportedLanguage[] = ["python", "javascript", "java", "cpp"];

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const language = body?.language as SupportedLanguage;
  const code = typeof body?.code === "string" ? body.code : "";
  const stdin = typeof body?.stdin === "string" ? body.stdin : "";

  if (!SUPPORTED.includes(language)) {
    return NextResponse.json({ error: "Unsupported language." }, { status: 400 });
  }
  if (code.length > 20_000) {
    return NextResponse.json({ error: "Code is too long." }, { status: 400 });
  }

  const result = await executeCode(language, code, stdin);
  return NextResponse.json(result);
}
