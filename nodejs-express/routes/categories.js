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
        const result = await pool.query(
            `SELECT
                c.category_id,
                c.category_name,
                p.product_id,
                p.product_name,
                p.price,
                p.stock_quantity,
                p.is_active
            FROM categories c
            LEFT JOIN products p
                ON c.category_id = p.category_id
            WHERE c.category_id = $1
            ORDER BY p.product_id`,
            [categoryId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        // Retrieve products belonging to the category
	const category = {
            category_id: result.rows[0].category_id,
            category_name: result.rows[0].category_name,
            products: result.rows
                .filter(row => row.product_id !== null)
                .map(row => ({
                    product_id: row.product_id,
                    product_name: row.product_name,
                    price: row.price,
                    stock_quantity: row.stock_quantity,
                    is_active: row.is_active
                }))
        };

        res.json(category);

    } catch (error) {
        next(error);
    }
});

module.exports = router;