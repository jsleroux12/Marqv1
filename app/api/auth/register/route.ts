import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, name } = body;

    // Validation
    if (!username || !email || !password) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Le mot de passe doit contenir au moins 6 caractères" },
        { status: 400 }
      );
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await db.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Un utilisateur avec cet email ou nom d'utilisateur existe déjà" },
        { status: 400 }
      );
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const user = await db.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        name: name || username,
      },
    });

    // Créer un tenant par défaut pour l'utilisateur
    const defaultTenant = await db.tenant.create({
      data: {
        slug: username.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        name: name || username,
        theme: {
          colors: {
            primary: "220 90% 56%",
            secondary: "280 70% 60%",
            neutral: "220 13% 46%",
            accent: "38 92% 50%",
          },
          fonts: {
            heading: "Inter, sans-serif",
            body: "Inter, sans-serif",
          },
          radius: "0.5rem",
          spacing: {
            section: "6rem",
          },
        },
        settings: {
          siteName: name || username,
          tagline: "Bienvenue sur votre site",
        },
      },
    });

    // Associer l'utilisateur au tenant avec le rôle OWNER
    await db.userTenant.create({
      data: {
        userId: user.id,
        tenantId: defaultTenant.id,
        role: "OWNER",
      },
    });

    return NextResponse.json(
      {
        message: "Compte créé avec succès",
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
        },
        tenant: {
          id: defaultTenant.id,
          slug: defaultTenant.slug,
          name: defaultTenant.name,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Erreur lors de l'inscription:", error);

    // Gérer les erreurs Prisma spécifiques
    if (error?.code === "P2002") {
      return NextResponse.json(
        { error: "Un utilisateur avec cet email ou nom d'utilisateur existe déjà" },
        { status: 400 }
      );
    }

    if (error?.code === "P2025" || error?.message?.includes("Unknown arg")) {
      return NextResponse.json(
        {
          error:
            "Erreur de base de données. Veuillez exécuter la migration: npm run db:push -- --accept-data-loss",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de l'inscription",
        details: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
