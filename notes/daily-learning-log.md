# Daily Learning Log

## Node.js and Express.js Training

### JavaScript and Node.js Fundamentals

- Practised variables, functions, arrays and objects.
- Used `find()` and `filter()` to retrieve matching products.
- Learned how to split application logic into reusable modules using `require()` and `module.exports`.
- Practised asynchronous programming using Promises, `async/await`, `resolve`, `reject` and `try/catch`.
- Initialised an npm project and installed external dependencies.

### HTTP and Express.js

- Created a basic HTTP server using Node.js.
- Implemented routes using Express.
- Practised GET, POST, PUT and DELETE operations.
- Used route parameters to retrieve individual products.
- Tested API endpoints using Postman.
- Practised request-body handling with `express.json()`.

### PostgreSQL Integration

- Installed and configured the PostgreSQL Node.js driver (`pg`).
- Used `dotenv` to load database connection settings.
- Connected the Express application to the existing PostgreSQL `shop_practice` database.
- Retrieved product records from PostgreSQL.
- Implemented database-backed GET, POST, PUT and DELETE endpoints.
- Used parameterized SQL queries to pass values safely.
- Tested successful operations, invalid inputs and missing records.

### Day 6 – Express Middleware, Router and Centralized Error Handling

- Implemented request-logging middleware to record the HTTP method, request URL, response status code and request-processing time.
- Used `Date.now()` to measure request duration.
- Used the response `finish` event to log completed requests, including requests that returned 404 or 500.
- Created a dedicated `routes/products.js` file and configured an Express Router with GET-all, GET-by-ID, POST, PUT and DELETE routes.
- Mounted the Products Router in the main application using `app.use("/products", productsRouter)`.
- Kept the root route and application startup in `expressServer.js`.
- Added centralized error-handling middleware with the four-parameter signature `(err, req, res, next)`.
- Forwarded unexpected route errors to the central handler using `next(error)`.
- Retained route-level 400 validation and 404 not-found responses, and preserved special handling for PostgreSQL foreign-key violation code `23503` in POST and PUT.
- Tested the central handler using a controlled invalid SQL column reference. PostgreSQL returned error code `42703`; the full error was logged on the server while the API client received the generic 500 response `{ "error": "Something went wrong" }`.
- Restored the original SQL query and confirmed that GET `/products` worked again.

### Day 7 – Categories API and PostgreSQL Relationships

- Reviewed the existing `categories` and `products` tables and their one-to-many relationship: one category can have many products, while each product references a category through `category_id`.
- Used a `LEFT JOIN` with `COUNT(p.product_id)` to count products in each category while retaining categories with no matching products.
- Confirmed that the current category counts were Electronics: 9, Books: 2, Sports: 6, Consumables: 1 and Test Category: 0.
- Created a dedicated `routes/categories.js` file using `express.Router()`.
- Implemented `GET /categories` to retrieve all categories.
- Implemented `GET /categories/:id` to retrieve one category, returning the first row as an object with `result.rows[0]`.
- Implemented `GET /categories/:id/products` to retrieve all products belonging to a category.
- Used `req.params.id`, numeric validation, parameterized SQL queries and `next(error)` for unexpected errors.
- Checked that a category exists before querying its products, so an existing category with no products returns `200` and an empty array, while an unknown category returns `404`.
- Mounted the Categories Router in `expressServer.js` using `app.use("/categories", categoriesRouter)`.
- Tested the category endpoints in Postman, including successful requests, a category that has no products, an unknown category and a non-numeric ID.

### Day 8 – Dynamic Product Filtering and Query Parameters

- Distinguished route parameters (`req.params`) from query parameters (`req.query`): route parameters identify a resource in the URL path, while query parameters provide optional filters.
- Extended `GET /products` to accept optional `categoryId`, `minPrice` and `maxPrice` query parameters.
- Used `Number()`, `Number.isInteger()` and `Number.isFinite()` to validate numeric filter inputs.
- Built SQL conditions dynamically using a `conditions` array and stored parameter values separately in a `values` array.
- Used placeholder positions generated from `values.length` so filters can be combined safely without inserting user-provided values directly into SQL.
- Joined optional conditions with `AND` and preserved the original GET-all behaviour when no filters are supplied.
- Added cross-field validation to reject a minimum price greater than the maximum price.
- Tested all-products retrieval, individual filters, combined filters, invalid category input, invalid price input and an invalid price range in Postman. Valid requests returned 200 and invalid filters returned 400.
- Confirmed that a combined category and price filter produces conditions such as `category_id = $1`, `price >= $2` and `price <= $3`, with the values passed separately as `[1, 200, 500]`.

### Current Milestone

Completed the database-backed product CRUD routes, Day 6 Express middleware, router separation and centralized error handling, Day 7 category routes and one-to-many relationship queries, and Day 8 optional product filtering with parameterized dynamic SQL. Verified the implemented endpoints and validation behaviour using Postman and the server terminal.
