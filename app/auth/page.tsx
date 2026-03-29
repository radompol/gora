import AuthMain from "@/auth/Auth/Auth_main";
import ConsentGateMain from "@/ConsentGate/ConsentGate_main";

export default function AuthPage() {
  return (
    <>
      <ConsentGateMain />
      <AuthMain />
    </>
  );
}
