import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Remove previous Day 4 test records so the script can be rerun.
  await prisma.book.deleteMany({
    where: {
      isbn: {
        startsWith: "DAY4-",
      },
    },
  });

  console.log("Previous Day 4 test records cleaned up.");

  // 2. CREATE: Create one test book.
  const newBook = await prisma.book.create({
    data: {
      title: "Day 4 Create Test Book",
      isbn: "DAY4-CREATE-001",
      price: 29.99,
      stock: 10,
      authorId: 1,
    },
  });

  console.log("\nCreated book:");
  console.log(newBook);

  // 3. CREATEMANY: Create two test books.
  const multipleBooks = await prisma.book.createMany({
    data: [
      {
        title: "Day 4 CreateMany Test Book A",
        isbn: "DAY4-MANY-001",
        price: 19.99,
        stock: 5,
        authorId: 1,
      },
      {
        title: "Day 4 CreateMany Test Book B",
        isbn: "DAY4-MANY-002",
        price: 24.99,
        stock: 8,
        authorId: 1,
      },
    ],
  });

  console.log("\nCreateMany result:");
  console.log(multipleBooks);

  // 4. FINDUNIQUE: Find the book created above using its unique ISBN.
  const book = await prisma.book.findUnique({
    where: {
      isbn: "DAY4-CREATE-001",
    },
  });

  console.log("\nBook found using findUnique:");
  console.log(book);

  // 5. FINDFIRST: Find the first book with stock greater than 5.
  const firstBook = await prisma.book.findFirst({
    where: {
      stock: {
        gt: 5,
      },
    },
  });

  console.log("\nFirst book with stock greater than 5:");
  console.log(firstBook);

  // 6. FINDMANY: Find all Day 4 books with stock greater than 5.
  const booksInStock = await prisma.book.findMany({
    where: {
      isbn: {
        startsWith: "DAY4-",
      },
      stock: {
        gt: 5,
      },
    },
  });

  console.log("\nDay 4 books with stock greater than 5:");
  console.log(booksInStock);

  // 7. UPDATE: Update the book created with create().
  const updatedBook = await prisma.book.update({
    where: {
      isbn: "DAY4-CREATE-001",
    },
    data: {
      price: 34.99,
      stock: 15,
    },
  });

  console.log("\nUpdated book:");
  console.log(updatedBook);

  // 8. UPDATEMANY: Update both createMany test books.
  const updateResult = await prisma.book.updateMany({
    where: {
      isbn: {
        startsWith: "DAY4-MANY-",
      },
    },
    data: {
      stock: 20,
    },
  });

  console.log("\nUpdateMany result:");
  console.log(updateResult);

  // 9. UPSERT: Update an existing book or create it if it does not exist.
  const upsertedBook = await prisma.book.upsert({
    where: {
      isbn: "DAY4-CREATE-001",
    },
    update: {
      price: 39.99,
      stock: 25,
    },
    create: {
      title: "Day 4 Upsert Test Book",
      isbn: "DAY4-CREATE-001",
      price: 39.99,
      stock: 25,
      authorId: 1,
    },
  });

  console.log("\nUpsert result:");
  console.log(upsertedBook);

  // 10. DELETE: Delete the individual test book.
  const deletedBook = await prisma.book.delete({
    where: {
      isbn: "DAY4-CREATE-001",
    },
  });

  console.log("\nDeleted book:");
  console.log(deletedBook);

  // 11. DELETEMANY: Delete the remaining Day 4 test books.
  const deleteResult = await prisma.book.deleteMany({
    where: {
      isbn: {
        startsWith: "DAY4-",
      },
    },
  });

  console.log("\nDeleteMany result:");
  console.log(deleteResult);

  // 12. Assignment exercise: Attempt to update a missing book.
  try {
    await prisma.book.update({
      where: {
        id: 9999,
      },
      data: {
        stock: 10,
      },
    });
  } catch (error) {
    if (error.code === "P2025") {
      console.log("\nExpected missing-record error:");
      console.log("Error code:", error.code);
      console.log("Message:", error.message);
    } else {
      throw error;
    }
  }

  // 13. Verify that the original books remain.
  const remainingBooks = await prisma.book.findMany();

  console.log("\nBooks remaining after Day 4 exercises:");
  console.log(remainingBooks);
}

main()
  .catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
