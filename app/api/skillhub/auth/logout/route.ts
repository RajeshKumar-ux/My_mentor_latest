import { NextResponse } from "next/server";
import { destroySession } from "@/lib/skillhub/auth";

export async function POST() {
  await destroySession();
  return NextResponse.json({ ok: true });
}
