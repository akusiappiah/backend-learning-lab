import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting database seed...");

  // 1. Create or update the author.
  const author = await prisma.author.upsert({
    where: {
      email: "ada.lovelace@example.com",
    },
    update: {
      name: "Ada Lovelace",
    },
    create: {
      name: "Ada Lovelace",
      email: "ada.lovelace@example.com",
    },
  });

  // 2. Create or update genres.
  const programming = await prisma.genre.upsert({
    where: { name: "Programming" },
    update: {},
    create: { name: "Programming" },
  });

  const softwareEngineering = await prisma.genre.upsert({
    where: { name: "Software Engineering" },
    update: {},
    create: { name: "Software Engineering" },
  });

  const personalDevelopment = await prisma.genre.upsert({
    where: { name: "Personal Development" },
    update: {},
    create: { name: "Personal Development" },
  });

  // 3. Create or update Clean Code and its genre relationships.
  await prisma.book.upsert({
    where: { isbn: "9780132350884" },
    update: {
      title: "Clean Code",
      price: "35.99",
      stock: 11,
      publishedAt: new Date("2008-08-01"),
      authorId: author.id,
      genres: {
        set: [{ id: programming.id }, { id: softwareEngineering.id }],
      },
    },
    create: {
      title: "Clean Code",
      isbn: "9780132350884",
      price: "35.99",
      stock: 11,
      publishedAt: new Date("2008-08-01"),
      author: { connect: { id: author.id } },
      genres: {
        connect: [{ id: programming.id }, { id: softwareEngineering.id }],
      },
    },
  });

  // 4. Create or update The Pragmatic Programmer and its genre relationships.
  await prisma.book.upsert({
    where: { isbn: "9780135957059" },
    update: {
      title: "The Pragmatic Programmer",
      price: "42.50",
      stock: 6,
      publishedAt: null,
      authorId: author.id,
      genres: {
        set: [{ id: programming.id }, { id: personalDevelopment.id }],
      },
    },
    create: {
      title: "The Pragmatic Programmer",
      isbn: "9780135957059",
      price: "42.50",
      stock: 6,
      publishedAt: null,
      author: { connect: { id: author.id } },
      genres: {
        connect: [{ id: programming.id }, { id: personalDevelopment.id }],
      },
    },
  });

  console.log("Database seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
