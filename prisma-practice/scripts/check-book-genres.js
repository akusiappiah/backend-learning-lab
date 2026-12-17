import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

try {
  const books = await prisma.book.findMany({
    orderBy: { id: "asc" },
    include: {
      genres: true,
    },
  });

  console.log("Books and their related genres:");

  console.table(
    books.map((book) => ({
      id: book.id,
      title: book.title,
      genres: book.genres.map((genre) => genre.name).join(", "),
    })),
  );
} catch (error) {
  console.error("Error:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
