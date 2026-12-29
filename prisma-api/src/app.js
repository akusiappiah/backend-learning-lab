import express from "express";
import categoriesRouter from "./routes/categories.js";
import productsRouter from "./routes/products.js";

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Log incoming requests and their response status.
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`,
    );
  });

  next();
});

// Mount API routes.
app.use("/categories", categoriesRouter);
app.use("/products", productsRouter);

// API welcome route.
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to my Prisma Products API!",
  });
});

// Centralized error-handling middleware.
app.use((error, req, res, next) => {
  console.error(error);

  let statusCode = 500;
  let message = "Internal server error";

  if (error.code === "P2002") {
    statusCode = 409;
    message = "A record with this value already exists";
  } else if (error.code === "P2003") {
    statusCode = 400;
    message = "The selected category does not exist";
  } else if (error.code === "P2025") {
    statusCode = 404;
    message = "Record not found";
  }

  res.status(statusCode).json({ message });
});

export default app;
