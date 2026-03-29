import { TransportPartner } from "@/lib/types";

export function rankTransportPartners(partners: TransportPartner[], transportMode: "RENT" | "HIRE") {
  return [...partners].sort((a, b) => {
    const aScore = transportMode === "RENT" ? Number(a.type === "rental") : Number(a.type !== "rental");
    const bScore = transportMode === "RENT" ? Number(b.type === "rental") : Number(b.type !== "rental");
    return bScore - aScore;
  });
}
