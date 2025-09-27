import { NextResponse } from "next/server";
import { getUser } from "@/lib/github";
export async function GET(_: Request, { params }: { params: { username: string }}) {
  try { return NextResponse.json(await getUser(params.username)); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); }
}
