import { LoopRoute, TransportPartner } from "@/lib/types";

export function buildItineraryChecklist(input: { loop: LoopRoute; selectedDays: number; transportPartner?: TransportPartner; accommodationCount: number }) {
  const list = [
    `Save travel dates for ${input.loop.title}.`,
    "Prepare ID, payment method, and personal travel essentials."
  ];

  if (input.transportPartner) {
    list.push(`Call ${input.transportPartner.name} to confirm transport schedule and availability.`);
  }

  if (input.selectedDays > 1 && input.accommodationCount > 0) {
    list.push("Contact selected accommodation providers for room confirmation.");
  }

  list.push("Optionally add the itinerary to Google Calendar.");
  return list;
}
