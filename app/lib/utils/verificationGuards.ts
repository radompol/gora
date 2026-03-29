import { VerificationStatus } from "@/lib/types";

export function canSaveVerifiedActions(status: VerificationStatus): boolean {
  return status === "approved";
}
