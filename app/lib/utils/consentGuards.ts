export function canProceedWithAuth(input?: { privacyAccepted: boolean; termsAccepted: boolean }): boolean {
  return Boolean(input?.privacyAccepted && input?.termsAccepted);
}
