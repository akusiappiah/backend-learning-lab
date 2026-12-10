const express = require("express");
const productsRouter = require("./routes/products");
const categoriesRouter = require("./routes/categories");

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    const startTime = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - startTime;

        console.log(
            `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
        );
    });

    next();
});

// Mount product router
app.use("/products", productsRouter);

// Mount categories router
app.use("/categories", categoriesRouter);


app.get("/", (req, res) => {
    res.send("Welcome to my Express Products API!");
});


// Central error-handling middleware
app.use((err, req, res, next) => {
    console.error("Application error:", err);

    // Handle malformed JSON
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        error: "Something went wrong"
    });
});


app.listen(PORT, () => {
    console.log(`Express server running on port ${PORT}`);
});
