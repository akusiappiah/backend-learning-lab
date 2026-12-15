import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Find the first two books, ordered by their IDs.
  const books = await prisma.book.findMany({
    orderBy: { id: "asc" },
    take: 2,
    select: {
      id: true,
      title: true,
      stock: true,
      updatedAt: true,
    },
  });

  // Stop with a clear message if fewer than two books exist.
  if (books.length < 2) {
    throw new Error(
      `This diagnostic requires at least two books. Found ${books.length}. Create more books in Prisma Studio and try again.`,
    );
  }

  // Update both books concurrently and retrieve their new timestamps.
  const updatedBooks = await Promise.all(
    books.map((book) =>
      prisma.book.update({
        where: { id: book.id },
        data: {
          stock: book.stock,
        },
        select: {
          updatedAt: true,
        },
      }),
    ),
  );

  // Display the timestamps before and after each update.
  books.forEach((book, index) => {
    console.log(`\nBook: ${book.title} (ID: ${book.id})`);
    console.log("Before update:", book.updatedAt);
    console.log("After update:", updatedBooks[index].updatedAt);
  });
}

try {
  await main();
} catch (error) {
  console.error("Error:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
