import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. SELECT: Retrieve only selected fields from all books.
  const selectedBooks = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      price: true,
    },
  });

  console.log("\nBooks with selected fields:");
  console.log(selectedBooks);

  // 2. INCLUDE: Retrieve books together with their related author.
  const booksWithAuthors = await prisma.book.findMany({
    include: {
      author: true,
    },
  });

  console.log("\nBooks with their authors:");
  console.log(booksWithAuthors);

  // 3. FILTERING: Find books with a price greater than 30.
  const expensiveBooks = await prisma.book.findMany({
    where: {
      price: {
        gt: 30,
      },
    },
  });

  console.log("\nBooks with a price greater than 30:");
  console.log(expensiveBooks);

  // 4. AND: Find books priced above 30 AND with stock greater than 5.
  const availableExpensiveBooks = await prisma.book.findMany({
    where: {
      AND: [
        {
          price: {
            gt: 30,
          },
        },
        {
          stock: {
            gt: 5,
          },
        },
      ],
    },
  });

  console.log("\nBooks priced above 30 with stock greater than 5:");
  console.log(availableExpensiveBooks);

  // 5. OR: Find books priced below 40 OR with stock greater than 10.
  const booksMatchingEitherCondition = await prisma.book.findMany({
    where: {
      OR: [
        {
          price: {
            lt: 40,
          },
        },
        {
          stock: {
            gt: 10,
          },
        },
      ],
    },
  });

  console.log("\nBooks priced below 40 or with stock greater than 10:");
  console.log(booksMatchingEitherCondition);

  // 6. NOT: Find books that do not have a price greater than 40.
  const booksNotAboveForty = await prisma.book.findMany({
    where: {
      NOT: {
        price: {
          gt: 40,
        },
      },
    },
  });

  console.log("\nBooks with a price not greater than 40:");
  console.log(booksNotAboveForty);

  // 7. GTE AND LTE: Find books priced between 30 and 40, inclusive.
  const booksInPriceRange = await prisma.book.findMany({
    where: {
      price: {
        gte: 30,
        lte: 40,
      },
    },
  });

  console.log("\nBooks priced between 30 and 40, inclusive:");
  console.log(booksInPriceRange);

  // 8. CONTAINS: Find books whose titles contain the word "Code".
  const booksContainingCode = await prisma.book.findMany({
    where: {
      title: {
        contains: "Code",
      },
    },
  });

  console.log("\nBooks with 'Code' in their titles:");
  console.log(booksContainingCode);

  // 9. CASE-INSENSITIVE: Find books containing "code", regardless of letter case.
  const booksContainingCodeInsensitive = await prisma.book.findMany({
    where: {
      title: {
        contains: "code",
        mode: "insensitive",
      },
    },
  });

  console.log("\nBooks containing 'code' (case-insensitive):");
  console.log(booksContainingCodeInsensitive);

  // 10. STARTSWITH: Find books whose titles begin with "The".
  const booksStartingWithThe = await prisma.book.findMany({
    where: {
      title: {
        startsWith: "The",
      },
    },
  });

  console.log("\nBooks whose titles start with 'The':");
  console.log(booksStartingWithThe);

  // 11. ENDSWITH: Find books whose titles end with "Code".
  const booksEndingWithCode = await prisma.book.findMany({
    where: {
      title: {
        endsWith: "Code",
      },
    },
  });

  console.log("\nBooks whose titles end with 'Code':");
  console.log(booksEndingWithCode);

  // 12. ORDERBY: Sort books by price, from lowest to highest.
  const booksByPriceAscending = await prisma.book.findMany({
    orderBy: {
      price: "asc",
    },
  });

  console.log("\nBooks sorted by price (ascending):");
  console.log(booksByPriceAscending);

  // 13. ORDERBY: Sort books by price, from highest to lowest.
  const booksByPriceDescending = await prisma.book.findMany({
    orderBy: {
      price: "desc",
    },
  });

  console.log("\nBooks sorted by price (descending):");
  console.log(booksByPriceDescending);

  // 14. ORDERBY: Sort books by stock (descending) and then by price (ascending).
  const booksSortedByStockAndPrice = await prisma.book.findMany({
    orderBy: [{ stock: "desc" }, { price: "asc" }],
  });

  console.log("\nBooks sorted by stock (descending) and price (ascending):");
  console.log(booksSortedByStockAndPrice);

  // 15. PAGINATION: Retrieve the first book.
  const firstPage = await prisma.book.findMany({
    skip: 0,
    take: 1,
    orderBy: {
      id: "asc",
    },
  });

  console.log("\nFirst page (one book):");
  console.log(firstPage);

  // 16. PAGINATION: Retrieve the second book.
  const secondPage = await prisma.book.findMany({
    skip: 1,
    take: 1,
    orderBy: {
      id: "asc",
    },
  });

  console.log("\nSecond page (one book):");
  console.log(secondPage);

  // 17. COUNT: Count all books in the database.
  const totalBooks = await prisma.book.count();

  console.log("\nTotal number of books:");
  console.log(totalBooks);

  // 18. COUNT: Count books with stock greater than 5.
  const booksWithStock = await prisma.book.count({
    where: {
      stock: {
        gt: 5,
      },
    },
  });

  console.log("\nNumber of books with stock greater than 5:");
  console.log(booksWithStock);

  // 19. AGGREGATE: Calculate summary statistics for book prices and stock.
  const bookSummary = await prisma.book.aggregate({
    _count: {
      id: true,
    },
    _avg: {
      price: true,
      stock: true,
    },
    _sum: {
      stock: true,
    },
    _min: {
      price: true,
    },
    _max: {
      price: true,
    },
  });

  console.log("\nBook aggregate summary:");
  console.log(bookSummary);

  // 20. GROUPBY: Group books by author and count books per author.
  const booksGroupedByAuthor = await prisma.book.groupBy({
    by: ["authorId"],
    _count: {
      id: true,
    },
    _avg: {
      price: true,
    },
    _sum: {
      stock: true,
    },
    orderBy: {
      authorId: "asc",
    },
  });

  console.log("\nBooks grouped by author:");
  console.log(booksGroupedByAuthor);
}

main()
  .catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
