const express = require("express");

const pool = require("./db");
const app = express();

app.use(express.json());


app.get("/", (req, res) => {
    res.send("Welcome to my Express Products API!");
});

app.get("/products",  async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products ORDER BY product_id"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Error retrieving products"
        });
    }

});

app.get("/products/:id",  async (req, res) => {

    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const result = await pool.query(
            "SELECT * FROM products WHERE product_id = $1",
            [productId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Error retrieving product"
        });
    }
});


app.post("/products", async (req, res) => {
    try {
        const {
            product_name,
            category_id,
            price,
            stock_quantity,
            is_active
        } = req.body;

        // Validate required fields
        if (
            typeof product_name !== "string" ||
            product_name.trim() === "" ||
            category_id === undefined ||
            price === undefined ||
            stock_quantity === undefined
        ) {
            return res.status(400).json({
                message: "Product name, category ID, price and stock quantity are required"
            });
        }

        // Validate numeric fields
        if (
            !Number.isInteger(category_id) ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock_quantity) ||
            stock_quantity < 0
        ) {
            return res.status(400).json({
                message: "Invalid category ID, price or stock quantity"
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
                is_active === undefined ? true : is_active
            ]
        );

        res.status(201).json({
            message: "Product created successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        if (error.code === "23503") {
            return res.status(400).json({
                message: "The selected category does not exist"
            });
        }

        res.status(500).json({
            message: "Error creating product"
        });
    }
});



app.put("/products/:id", async (req, res) => {
    try {
        const productId = Number(req.params.id);

        const {
            product_name,
            category_id,
            price,
            stock_quantity,
            is_active
        } = req.body;

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (
            typeof product_name !== "string" ||
            product_name.trim() === "" ||
            !Number.isInteger(category_id) ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock_quantity) ||
            stock_quantity < 0 ||
            typeof is_active !== "boolean"
        ) {
            return res.status(400).json({
                message: "Invalid product details"
            });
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
                productId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        if (error.code === "23503") {
            return res.status(400).json({
                message: "The selected category does not exist"
            });
        }

        res.status(500).json({
            message: "Error updating product"
        });
    }
});




app.delete("/products/:id", async (req, res) => {
    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const result = await pool.query(
            `DELETE FROM products
             WHERE product_id = $1
             RETURNING *`,
            [productId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Error deleting product"
        });
    }
});



app.listen(3000, () => {
    console.log("Express server running on port 3000");
});
