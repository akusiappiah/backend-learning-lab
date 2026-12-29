import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
} from "../services/productService.js";

const router = express.Router();

// GET all products with optional filters
router.get("/", async (req, res) => {
  const { categoryId, minPrice, maxPrice } = req.query;

  const filters = {};

  // Validate category ID
  if (categoryId !== undefined) {
    const parsedCategoryId = Number(categoryId);

    if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
      return res.status(400).json({
        message: "Invalid categoryId",
      });
    }

    filters.categoryId = parsedCategoryId;
  }

  // Validate minimum price
  if (minPrice !== undefined) {
    const parsedMinPrice = Number(minPrice);

    if (!Number.isFinite(parsedMinPrice) || parsedMinPrice < 0) {
      return res.status(400).json({
        message: "Invalid minPrice",
      });
    }

    filters.minPrice = parsedMinPrice;
  }

  // Validate maximum price
  if (maxPrice !== undefined) {
    const parsedMaxPrice = Number(maxPrice);

    if (!Number.isFinite(parsedMaxPrice) || parsedMaxPrice < 0) {
      return res.status(400).json({
        message: "Invalid maxPrice",
      });
    }

    filters.maxPrice = parsedMaxPrice;
  }

  // Validate the price range
  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    Number(minPrice) > Number(maxPrice)
  ) {
    return res.status(400).json({
      message: "minPrice cannot be greater than maxPrice",
    });
  }

  const products = await getAllProducts(filters);

  res.status(200).json(products);
});

// GET one product by ID
router.get("/:id", async (req, res) => {
  const productId = Number(req.params.id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  const product = await getProductById(productId);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(product);
});

// CREATE a product
router.post("/", async (req, res) => {
  const { product_name, category_id, price, stock_quantity, is_active } =
    req.body ?? {};

  // Validate required fields and basic data types
  if (
    typeof product_name !== "string" ||
    product_name.trim() === "" ||
    category_id === undefined ||
    price === undefined ||
    stock_quantity === undefined ||
    (is_active !== undefined && typeof is_active !== "boolean")
  ) {
    return res.status(400).json({
      message:
        "Product name, category ID, price and stock quantity are required",
    });
  }

  // Validate numeric values
  if (
    !Number.isInteger(category_id) ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isInteger(stock_quantity) ||
    stock_quantity < 0
  ) {
    return res.status(400).json({
      message: "Invalid category ID, price or stock quantity",
    });
  }

  const product = await createProduct({
    product_name,
    category_id,
    price,
    stock_quantity,
    is_active,
  });

  res.status(201).json({
    message: "Product created successfully",
    product,
  });
});

// UPDATE a product (full update)
router.put("/:id", async (req, res, next) => {
  const productId = Number(req.params.id);

  const { product_name, category_id, price, stock_quantity, is_active } =
    req.body ?? {};

  // Validate product ID
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  // Validate all required product fields
  if (
    typeof product_name !== "string" ||
    product_name.trim() === "" ||
    !Number.isInteger(category_id) ||
    category_id <= 0 ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isInteger(stock_quantity) ||
    stock_quantity < 0 ||
    typeof is_active !== "boolean"
  ) {
    return res.status(400).json({
      message: "Invalid product details",
    });
  }

  try {
    const product = await updateProduct(productId, {
      product_name,
      category_id,
      price,
      stock_quantity,
      is_active,
    });

    return res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    next(error);
  }
});

// PATCH a product (partial update)
router.patch("/:id", async (req, res, next) => {
  const productId = Number(req.params.id);

  const { product_name, category_id, price, stock_quantity, is_active } =
    req.body ?? {};

  // Validate product ID
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  // Validate product name only if supplied
  if (
    product_name !== undefined &&
    (typeof product_name !== "string" || product_name.trim() === "")
  ) {
    return res.status(400).json({
      message: "Product name must be a non-empty string",
    });
  }

  // Validate category ID only if supplied
  if (
    category_id !== undefined &&
    (!Number.isInteger(category_id) || category_id <= 0)
  ) {
    return res.status(400).json({
      message: "Invalid category ID",
    });
  }

  // Validate price only if supplied
  if (price !== undefined && (!Number.isFinite(price) || price <= 0)) {
    return res.status(400).json({
      message: "Price must be greater than zero",
    });
  }

  // Validate stock quantity only if supplied
  if (
    stock_quantity !== undefined &&
    (!Number.isInteger(stock_quantity) || stock_quantity < 0)
  ) {
    return res.status(400).json({
      message: "Stock quantity must be a non-negative integer",
    });
  }

  // Validate active status only if supplied
  if (is_active !== undefined && typeof is_active !== "boolean") {
    return res.status(400).json({
      message: "is_active must be a boolean",
    });
  }

  // Require at least one field to update
  if (
    product_name === undefined &&
    category_id === undefined &&
    price === undefined &&
    stock_quantity === undefined &&
    is_active === undefined
  ) {
    return res.status(400).json({
      message: "Provide at least one field to update",
    });
  }

  try {
    const product = await patchProduct(productId, {
      product_name,
      category_id,
      price,
      stock_quantity,
      is_active,
    });

    return res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    next(error);
  }
});

export default router;
