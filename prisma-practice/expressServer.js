import express from "express";
import { prisma } from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests.
app.use(express.json());

// Basic welcome route.
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to my Prisma Books API!",
  });
});

// GET /books - Retrieve all books.
app.get("/books", async (req, res, next) => {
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

    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});

// GET /books/:id - Retrieve one book by ID.
app.get("/books/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Book ID must be a positive integer.",
      });
    }

    const book = await prisma.book.findUnique({
      where: { id },
      include: {
        author: true,
        genres: true,
      },
    });

    if (!book) {
      return res.status(404).json({
        error: "Book not found.",
      });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

// POST /books - Create a new book.
app.post("/books", async (req, res, next) => {
  try {
    const { title, isbn, price, stock, publishedAt, authorId } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof isbn !== "string" ||
      !isbn.trim() ||
      price === undefined ||
      price === null ||
      typeof price === "boolean" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      typeof authorId === "boolean" ||
      !Number.isInteger(Number(authorId)) ||
      Number(authorId) <= 0
    ) {
      return res.status(400).json({
        error:
          "Valid title, ISBN, non-negative price and positive authorId are required.",
      });
    }

    if (
      stock !== undefined &&
      (typeof stock === "boolean" ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0)
    ) {
      return res.status(400).json({
        error: "Stock must be a non-negative integer.",
      });
    }

    if (
      publishedAt !== undefined &&
      publishedAt !== null &&
      (typeof publishedAt !== "string" ||
        !Number.isFinite(Date.parse(publishedAt)))
    ) {
      return res.status(400).json({
        error: "Published date must be a valid date.",
      });
    }

    const book = await prisma.book.create({
      data: {
        title,
        isbn,
        price,
        stock: stock ?? 0,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
        authorId: Number(authorId),
      },
      include: {
        author: true,
        genres: true,
      },
    });

    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
});

// DELETE /books/:id - Delete a book by ID.
app.delete("/books/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Book ID must be a positive integer.",
      });
    }

    const deletedBook = await prisma.book.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Book deleted successfully.",
      book: deletedBook,
    });
  } catch (error) {
    next(error);
  }
});

// Centralized error-handling middleware.
app.use((error, req, res, next) => {
  console.error(error);

  if (error.code === "P2002") {
    return res.status(409).json({
      error: "A record with this unique value already exists.",
    });
  }

  if (error.code === "P2003") {
    return res.status(400).json({
      error: "Invalid foreign key reference.",
    });
  }

  if (error.code === "P2025") {
    return res.status(404).json({
      error: "The requested record was not found.",
    });
  }

  res.status(500).json({
    error: "Internal server error.",
  });
});

app.listen(PORT, () => {
  console.log(`Prisma Books API running at http://localhost:${PORT}`);
});
