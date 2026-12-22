import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});

async function main() {
  const authorCount = await prisma.author.count();
  const bookCount = await prisma.book.count();
  const genreCount = await prisma.genre.count();

  console.log("Database record counts:");
  console.table([
    { model: "Author", count: authorCount },
    { model: "Book", count: bookCount },
    { model: "Genre", count: genreCount },
  ]);
}

main()
  .catch((error) => {
    console.error("Count verification failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
