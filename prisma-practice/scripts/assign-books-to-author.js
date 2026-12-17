import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const author = await prisma.author.findUnique({
    where: { id: 1 },
  });

  if (!author) {
    throw new Error("Author with ID 1 was not found.");
  }

  const result = await prisma.book.updateMany({
    where: { authorId: null },
    data: { authorId: author.id },
  });

  console.log(`Assigned ${result.count} book(s) to ${author.name}.`);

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

  console.log("Books and their authors:");
  console.table(
    books.map((book) => ({
      id: book.id,
      title: book.title,
      authorId: book.authorId,
      author: book.author.name,
    })),
  );
}

try {
  await main();
} catch (error) {
  console.error("Error:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
