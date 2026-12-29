import express from "express";
import {
  getAllCategories,
  getCategoryById,
  getCategoryWithProducts,
} from "../services/categoryService.js";

const router = express.Router();

// GET all categories
router.get("/", async (req, res) => {
  const categories = await getAllCategories();

  res.status(200).json(categories);
});

// GET one category by ID
router.get("/:id", async (req, res) => {
  const categoryId = Number(req.params.id);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return res.status(400).json({
      message: "Invalid category ID",
    });
  }

  const category = await getCategoryById(categoryId);

  if (!category) {
    return res.status(404).json({
      message: "Category not found",
    });
  }

  res.status(200).json(category);
});

// GET products belonging to a category
router.get("/:id/products", async (req, res) => {
  const categoryId = Number(req.params.id);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return res.status(400).json({
      message: "Invalid category ID",
    });
  }

  const category = await getCategoryWithProducts(categoryId);

  if (!category) {
    return res.status(404).json({
      message: "Category not found",
    });
  }

  res.status(200).json(category);
});

export default router;
