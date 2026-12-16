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
    select: {
      id: true,
      title: true,
      authorId: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  console.log("Books and their related authors:");

  console.table(
    books.map((book) => ({
      id: book.id,
      title: book.title,
      authorId: book.authorId,
      authorName: book.author.name,
    })),
  );
} catch (error) {
  console.error("Error:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
