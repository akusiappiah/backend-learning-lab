import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const before = await prisma.book.findUnique({
    where: { id: 1 },
  });

  console.log("Before update:", before.updatedAt);

  await prisma.book.update({
    where: { id: 1 },
    data: { stock: 11 },
  });

  const after = await prisma.book.findUnique({
    where: { id: 1 },
  });

  console.log("After update:", after.updatedAt);

  await prisma.book.update({
    where: { id: 2 },
    data: { stock: 6 },
  });

  const secondBook = await prisma.book.findUnique({
    where: { id: 2 },
  });

  console.log("Book 2 updatedAt:", secondBook.updatedAt);
}

main()
  .catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
