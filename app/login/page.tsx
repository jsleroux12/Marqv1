import { SigninForm } from "../auth/signin/signin-form";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight">Se connecter</h1>
          <p className="mb-10 text-muted-foreground">
            Connectez-vous avec votre nom d'utilisateur et votre mot de passe.
          </p>
          <div className="rounded-lg border bg-card p-6">
            <SigninForm />
          </div>
        </div>
      </div>
    </main>
  );
}

