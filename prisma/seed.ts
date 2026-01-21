import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create a test user
  const password = await hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin User",
      password,
    },
  });

  console.log("✅ Created user:", user.email);

  // Create a demo organization
  const org = await prisma.organization.upsert({
    where: { slug: "ville-demo" },
    update: {},
    create: {
      name: "Ville de Demo",
      slug: "ville-demo",
      description: "Organisation de démonstration pour tester la plateforme",
      primaryColor: "#3b82f6",
      secondaryColor: "#8b5cf6",
    },
  });

  console.log("✅ Created organization:", org.name);

  // Add user as owner
  await prisma.member.upsert({
    where: {
      userId_organizationId: {
        userId: user.id,
        organizationId: org.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      organizationId: org.id,
      role: "OWNER",
    },
  });

  console.log("✅ Added user as OWNER of organization");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: {
        organizationId_slug: {
          organizationId: org.id,
          slug: "actualites",
        },
      },
      update: {},
      create: {
        name: "Actualités",
        slug: "actualites",
        organizationId: org.id,
        color: "#3b82f6",
        icon: "Newspaper",
      },
    }),
    prisma.category.upsert({
      where: {
        organizationId_slug: {
          organizationId: org.id,
          slug: "culture",
        },
      },
      update: {},
      create: {
        name: "Culture",
        slug: "culture",
        organizationId: org.id,
        color: "#8b5cf6",
        icon: "Palette",
      },
    }),
    prisma.category.upsert({
      where: {
        organizationId_slug: {
          organizationId: org.id,
          slug: "sport",
        },
      },
      update: {},
      create: {
        name: "Sport",
        slug: "sport",
        organizationId: org.id,
        color: "#10b981",
        icon: "Dumbbell",
      },
    }),
  ]);

  console.log("✅ Created categories");

  // Create sample posts
  await prisma.post.create({
    data: {
      title: "Bienvenue sur la plateforme",
      slug: "bienvenue-sur-la-plateforme",
      content: "Ceci est un article de démonstration pour tester la plateforme.",
      excerpt: "Article de bienvenue",
      status: "PUBLISHED",
      publishedAt: new Date(),
      organizationId: org.id,
      authorId: user.id,
      categories: {
        connect: [{ id: categories[0].id }],
      },
    },
  });

  // Create sample event
  await prisma.event.create({
    data: {
      title: "Fête de la ville",
      slug: "fete-de-la-ville",
      description: "Grande fête annuelle de la ville avec animations et concerts.",
      startDate: new Date("2026-07-14T14:00:00"),
      endDate: new Date("2026-07-14T23:00:00"),
      location: "Place de la Mairie",
      address: "1 Place de la Mairie, 75001 Paris",
      organizationId: org.id,
      authorId: user.id,
      categories: {
        connect: [{ id: categories[1].id }],
      },
    },
  });

  // Create sample alert
  await prisma.alert.create({
    data: {
      title: "Travaux en cours",
      message: "Attention, travaux rue principale jusqu'au 30 janvier.",
      level: "WARNING",
      isActive: true,
      organizationId: org.id,
      authorId: user.id,
    },
  });

  // Create sample place
  await prisma.place.create({
    data: {
      name: "Mairie",
      slug: "mairie",
      description: "Hôtel de ville",
      email: "contact@ville-demo.fr",
      phone: "01 23 45 67 89",
      address: "1 Place de la Mairie",
      city: "Paris",
      postalCode: "75001",
      organizationId: org.id,
      authorId: user.id,
    },
  });

  console.log("✅ Created sample content");
  console.log("🎉 Seed completed!");
  console.log("\n📋 Login credentials:");
  console.log("   Email: admin@example.com");
  console.log("   Password: password123");
  console.log("   Organization: /o/ville-demo\n");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
