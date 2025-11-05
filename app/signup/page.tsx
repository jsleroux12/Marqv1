import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight">Créer un compte</h1>
          <p className="mb-10 text-muted-foreground">
            Créez un compte avec votre nom d'utilisateur, email et mot de passe.
          </p>
          <div className="rounded-lg border bg-card p-6">
            <SignupForm />
          </div>
        </div>
      </div>
    </main>
  );
}


