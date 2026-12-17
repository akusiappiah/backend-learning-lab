import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function buyBooks(items) {
  return prisma.$transaction(async (tx) => {
    for (const item of items) {
      const book = await tx.book.findUnique({
        where: {
          id: item.bookId,
        },
      });

      if (!book) {
        throw new Error(`Book with ID ${item.bookId} was not found.`);
      }

      if (book.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for "${book.title}". Available: ${book.stock}, requested: ${item.quantity}.`,
        );
      }
    }

    for (const item of items) {
      await tx.book.update({
        where: {
          id: item.bookId,
        },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    return {
      message: "Purchase completed successfully.",
      items,
    };
  });
}

async function main() {
  // 1. Display stock before any purchase.
  const initialStock = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      stock: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  console.log("\nInitial book stock:");
  console.log(initialStock);

  // 2. Test a successful purchase.
  console.log("\n--- Successful purchase test ---");

  const successfulPurchase = await buyBooks([
    { bookId: 1, quantity: 2 },
    { bookId: 2, quantity: 1 },
  ]);

  console.log(successfulPurchase);

  const stockAfterSuccess = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      stock: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  console.log("\nStock after successful purchase:");
  console.log(stockAfterSuccess);

  // 3. Test a failed purchase.
  console.log("\n--- Failed purchase test ---");

  try {
    await buyBooks([
      { bookId: 1, quantity: 2 },
      { bookId: 2, quantity: 100 },
    ]);
  } catch (error) {
    console.log("Purchase failed as expected:");
    console.log(error.message);
  }

  // 4. Verify stock after the failed purchase.
  const stockAfterFailure = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      stock: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  console.log("\nStock after failed purchase:");
  console.log(stockAfterFailure);
}

main()
  .catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
