import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});

try {
  const books = await prisma.book.findMany({
    include: {
      author: true,
      genres: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  console.dir(books, { depth: null });
} finally {
  await prisma.$disconnect();
}
