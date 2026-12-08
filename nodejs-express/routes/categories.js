const express = require("express");
const router = express.Router();

const pool = require("../db");

//GET all categories
router.get("/", async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT * FROM categories ORDER BY category_id"
        );

        res.json(result.rows);
    } catch (error) {
        next(error);
    }
});

// GET one category by ID
router.get("/:id", async (req, res, next) => {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        const result = await pool.query(
            "SELECT * FROM categories WHERE category_id = $1",
            [categoryId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        next(error);
    }
});


// GET products belonging to a category
router.get("/:id/products", async (req, res, next) => {
    try {
        const categoryId = Number(req.params.id);

        // Validate category ID
        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        // Check whether category exists
        const categoryResult = await pool.query(
            "SELECT * FROM categories WHERE category_id = $1",
            [categoryId]
        );

        if (categoryResult.rows.length === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        // Retrieve products belonging to the category
        const productResult = await pool.query(
            "SELECT * FROM products WHERE category_id = $1 ORDER BY product_id",
            [categoryId]
        );

        res.json(productResult.rows);

    } catch (error) {
        next(error);
    }
});

module.exports = router;