import { NextResponse } from "next/server";

import { validateSaveItineraryPayload } from "@/lib/validators/itinerary";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const validation = validateSaveItineraryPayload(body);

  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: validation.message }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    status: "validation-passed",
    message: "Persistence layer should write to saved_itineraries after Firebase Admin wiring is added."
  });
}
