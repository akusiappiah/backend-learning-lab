const express = require("express");

const router = express.Router();

const pool = require("../db");

// GET all products with optional filters
router.get("/", async (req, res, next) => {
  try {
    const { categoryId, minPrice, maxPrice } = req.query;

    const conditions = [];
    const values = [];

    // Filter by category ID
    if (categoryId !== undefined) {
      const parsedCategoryId = Number(categoryId);

      if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
        return res.status(400).json({
          message: "Invalid categoryId",
        });
      }

      values.push(parsedCategoryId);
      conditions.push(`category_id = $${values.length}`);
    }

    // Filter by minimum price
    if (minPrice !== undefined) {
      const parsedMinPrice = Number(minPrice);

      if (!Number.isFinite(parsedMinPrice) || parsedMinPrice < 0) {
        return res.status(400).json({
          message: "Invalid minPrice",
        });
      }

      values.push(parsedMinPrice);
      conditions.push(`price >= $${values.length}`);
    }

    // Filter by max price
    if (maxPrice !== undefined) {
      const parsedMaxPrice = Number(maxPrice);

      if (!Number.isFinite(parsedMaxPrice) || parsedMaxPrice < 0) {
        return res.status(400).json({
          message: "Invalid maxPrice",
        });
      }

      values.push(parsedMaxPrice);
      conditions.push(`price <= $${values.length}`);
    }

    //Additional Business Rule
    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      Number(minPrice) > Number(maxPrice)
    ) {
      return res.status(400).json({
        message: "minPrice cannot be greater than maxPrice",
      });
    }

    // Build the SQL query
    let query = "SELECT * FROM products";

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY product_id";

    const result = await pool.query(query, values);

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// GET product by ID
router.get("/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await pool.query(
      "SELECT * FROM products WHERE product_id = $1",
      [productId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// CREATE a product
router.post("/", async (req, res, next) => {
  try {
    const { product_name, category_id, price, stock_quantity, is_active } =
      req.body ?? {};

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

    const result = await pool.query(
      `INSERT INTO products
                (product_name, category_id, price, stock_quantity, is_active)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
      [
        product_name.trim(),
        category_id,
        price,
        stock_quantity,
        is_active === undefined ? true : is_active,
      ],
    );

    res.status(201).json({
      message: "Product created successfully",
      product: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(400).json({
        message: "The selected category does not exist",
      });
    }

    next(error);
  }
});

// UPDATE a product
router.put("/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    const { product_name, category_id, price, stock_quantity, is_active } =
      req.body ?? {};

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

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
      return res.status(400).json({ message: "Invalid product details" });
    }

    const result = await pool.query(
      `UPDATE products
             SET product_name = $1,
                 category_id = $2,
                 price = $3,
                 stock_quantity = $4,
                 is_active = $5
             WHERE product_id = $6
             RETURNING *`,
      [
        product_name.trim(),
        category_id,
        price,
        stock_quantity,
        is_active,
        productId,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(400).json({
        message: "The selected category does not exist",
      });
    }

    next(error);
  }
});

// PATCH a product (partial update)
router.patch("/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    const { product_name, category_id, price, stock_quantity, is_active } =
      req.body ?? {};

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const updates = [];
    const values = [];

    // Validate and update product name
    if (product_name !== undefined) {
      if (typeof product_name !== "string" || product_name.trim() === "") {
        return res.status(400).json({
          message: "Product name must be a non-empty string",
        });
      }

      values.push(product_name.trim());
      updates.push(`product_name = $${values.length}`);
    }

    // Validate and update category ID
    if (category_id !== undefined) {
      if (!Number.isInteger(category_id) || category_id <= 0) {
        return res.status(400).json({
          message: "Invalid category ID",
        });
      }

      values.push(category_id);
      updates.push(`category_id = $${values.length}`);
    }

    // Validate and update price
    if (price !== undefined) {
      if (!Number.isFinite(price) || price <= 0) {
        return res.status(400).json({
          message: "Price must be greater than zero",
        });
      }

      values.push(price);
      updates.push(`price = $${values.length}`);
    }

    // Validate and update stock quantity
    if (stock_quantity !== undefined) {
      if (!Number.isInteger(stock_quantity) || stock_quantity < 0) {
        return res.status(400).json({
          message: "Stock quantity must be a non-negative integer",
        });
      }

      values.push(stock_quantity);
      updates.push(`stock_quantity = $${values.length}`);
    }

    // Validate and update active status
    if (is_active !== undefined) {
      if (typeof is_active !== "boolean") {
        return res.status(400).json({
          message: "is_active must be a boolean",
        });
      }

      values.push(is_active);
      updates.push(`is_active = $${values.length}`);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        message: "Provide at least one field to update",
      });
    }

    values.push(productId);

    const query = `
            UPDATE products
            SET ${updates.join(", ")}
            WHERE product_id = $${values.length}
            RETURNING *
        `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product updated successfully",
      product: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(400).json({
        message: "The selected category does not exist",
      });
    }

    next(error);
  }
});

//DELETE a product
router.delete("/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await pool.query(
      `DELETE FROM products
             WHERE product_id = $1
             RETURNING *`,
      [productId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(204).send();
  } catch (error) {
    if (error.code === "23503") {
      return res.status(409).json({
        message:
          "Product cannot be deleted because it is referenced by other records",
      });
    }

    next(error);
  }
});

module.exports = router;
