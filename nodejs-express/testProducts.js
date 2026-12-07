
const pool = require("./db");

async function getProducts() {
    try {
        const result = await pool.query(
            `SELECT
                product_id,
                product_name,
                category_id,
                price,
                stock_quantity,
                is_active
             FROM products
             ORDER BY product_id`
        );

        console.log("Products retrieved from PostgreSQL:");
        console.table(result.rows);

    } catch (error) {
        console.error("Error retrieving products:");
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

getProducts();
