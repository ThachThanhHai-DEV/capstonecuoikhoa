import { AuthForm } from "@/components/auth/AuthForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <AuthForm mode="register" />
    </main>
  );
}