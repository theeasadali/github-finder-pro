import { NextResponse } from "next/server";
import { getRepos } from "@/lib/github";
export async function GET(req: Request, { params }: { params: { username: string }}) {
  const url = new URL(req.url); 
  const page = Number(url.searchParams.get("page") ?? "1");
  try { return NextResponse.json(await getRepos(params.username, page)); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); }
}