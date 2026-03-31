import { SignIn } from "@clerk/nextjs";
import { Container } from "@/components/ui/container";

export default function SignInPage() {
  return (
    <Container className="min-h-screen flex items-center justify-center py-20">
      <SignIn 
        appearance={{
          elements: {
            formButtonPrimary: "bg-green-700 hover:bg-green-800 text-sm",
          }
        }}
      />
    </Container>
  );
}
