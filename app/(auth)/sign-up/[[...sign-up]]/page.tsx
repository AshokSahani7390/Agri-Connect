import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/ui/container";

export default function SignUpPage() {
  return (
    <Container className="min-h-screen flex items-center justify-center py-20">
      <SignUp 
        appearance={{
          elements: {
            formButtonPrimary: "bg-green-700 hover:bg-green-800 text-sm",
          }
        }}
      />
    </Container>
  );
}
