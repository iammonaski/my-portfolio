import { NextResponse } from "next/server";

// Marker endpoint: the tracker POSTs here once per page view so that the
// httpOnly dashboard cookie is issued to real browsers without the analytics
// endpoints exposing the session to plain fetches.
export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") || "";
  if (!ua) return NextResponse.json({ ok: false }, { status: 400 });
  return NextResponse.json({ ok: true });
}
