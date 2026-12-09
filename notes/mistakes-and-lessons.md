# Mistakes and Lessons Learned

## JavaScript and Node.js

### Arrays and Objects

- An object represents an individual item with properties.
- An array stores multiple items.
- `find()` returns the first matching item.
- `filter()` returns all matching items.
- `findIndex()` returns `-1` when no matching item exists.

### Modules

- `module.exports` makes functionality available to other files.
- `require()` imports exported functionality.
- Separating application logic into modules improves organisation and reuse.

### Asynchronous Programming

- Promises can resolve successfully or reject with an error.
- `async/await` makes asynchronous code easier to read.
- `try/catch` handles errors from awaited operations.

## Express.js

### Request and Response Handling

- `req.params` contains route parameters, which are received as strings.
- `req.query` contains query-string parameters, which are also received as strings by Express.
- Route parameters are useful for identifying a specific resource, such as `GET /products/31`.
- Query parameters are useful for optional filtering, sorting and pagination, such as `GET /products?categoryId=1&minPrice=200`.
- `express.json()` allows Express to read JSON request bodies.
- `res.json()` sends JSON responses.
- `return` prevents further route execution after sending an early response.
- A route such as `router.put("/:id", ...)` requires an ID segment; `PUT /products` does not match it, while `PUT /products/31` does.

### Middleware and Request Logging

- Middleware runs during the request-response cycle.
- Calling `next()` without an error passes control to the next middleware or matching route.
- Register request-logging middleware before the routes so it can observe their responses.
- `Date.now()` can be used before and after request processing to calculate elapsed time.
- Listening for the response `finish` event allows the logger to record the final status code and duration after the response has been sent.
- The logger can record successful responses as well as 404 and 500 responses.

### Express Router

- `express.Router()` creates a modular route handler.
- Mounting a router with `app.use("/products", productsRouter)` connects its routes to the `/products` path prefix.
- A router route declared as `router.get("/")` maps to `GET /products` when mounted at `/products`.
- A router route declared as `router.get("/:id")` maps to `GET /products/:id`.
- Moving related routes into `routes/products.js` keeps the main application file easier to maintain.
- A separate Categories Router can be mounted at `/categories`, keeping category endpoints separate from product endpoints.
- Route patterns represent different resources: `GET /categories/:id` retrieves one category, while `GET /categories/:id/products` retrieves products related to that category.
- The additional `/products` segment in a nested route identifies the related resource being requested; it is not interchangeable with the category-detail route.
- Dynamic filtering does not replace resource routes such as `GET /products/:id`; it reduces the need to create a separate route for every optional filter combination.

### Query Parameters and Dynamic Filtering

- Use `req.params` for values embedded in the route path and `req.query` for optional query-string values.
- Query parameter values arrive as strings, so validate and convert numeric inputs before using them in numerical conditions.
- Use a `conditions` array to collect SQL condition expressions and a separate `values` array to collect the corresponding parameter values.
- Generate placeholders such as `$1`, `$2` and `$3` based on the current length of the values array.
- Pass the values array separately to `pool.query(query, values)`; do not concatenate user-provided values into SQL.
- Join optional conditions with `AND` when all supplied filters must match.
- If no filters are supplied, omit the `WHERE` clause so the endpoint can continue returning all products.
- Validate individual filter values and also validate relationships between fields, such as requiring `minPrice` to be less than or equal to `maxPrice`.
- Dynamic SQL should be used where query conditions vary; it does not replace separate Express routes for different resource operations.
- Use a resource path such as `/products/:id` when the intention is to retrieve one identified product. Use collection query parameters when searching or filtering the products collection.

### Centralized Error Handling

- Express identifies error-handling middleware by its four-parameter signature: `(err, req, res, next)`.
- Calling `next(error)` forwards an error to Express error-handling middleware.
- A route must accept `next` as a callback parameter when explicitly forwarding errors with `next(error)`.
- The central error handler should be registered after the routes and router mounting so it can receive errors passed forward by them.
- Detailed errors should be logged on the server; API clients should receive a safe, generic message for unexpected server errors.
- Route-level validation errors (400) and missing-record responses (404) can remain handled in their routes.
- Special database errors can be mapped to appropriate client responses. PostgreSQL error code `23503` represents a foreign-key violation.
- A controlled invalid-column test produced PostgreSQL error code `42703` and confirmed that the central handler returned HTTP 500 with a generic client-facing message.

### HTTP Status Codes

- `200`: Successful request.
- `201`: Resource created successfully.
- `400`: Invalid request.
- `404`: Resource not found.
- `500`: Unexpected server-side error.

### PUT, PATCH and DELETE

- PUT is generally used to replace the complete editable representation of a resource; PATCH is used to update only selected fields.
- A PATCH request should not require every editable field to be supplied.
- Use `req.body` to identify which fields the client wants to update.
- An `updates` array can store SQL assignment expressions, while a separate `values` array stores the corresponding parameter values.
- Generate SQL placeholders dynamically using `values.length` so the query supports one or multiple fields.
- Append the resource ID to the values array after collecting the update values, then use its corresponding placeholder in the `WHERE` clause.
- Reject an empty PATCH request body because there is nothing to update.
- Validate each supplied field independently. For example, price must be greater than zero and stock quantity must be a non-negative integer.
- Use `UPDATE ... RETURNING *` to return the updated record.
- Check whether the update returned a row. If no row was returned, the requested product does not exist and the API should respond with 404.
- A successful DELETE request can return `204 No Content`. This response must not include a JSON response body.
- Use `DELETE ... RETURNING *` when the application needs to determine whether a record existed before deletion.
- Validate resource IDs before executing database queries.

### PostgreSQL Foreign-Key Error Handling

- PostgreSQL error code `23503` indicates a foreign-key constraint violation.
- When creating or updating a product with a category ID that does not exist, the database rejects the operation.
- Handle this known constraint violation separately and return HTTP 400 with a clear message.
- Forward unexpected database errors using `next(error)` so the centralized error handler can process them.
- Avoid exposing raw database errors to API clients.

## PostgreSQL Integration

### Database Connection

- The `pg` package provides PostgreSQL connectivity for Node.js.
- `dotenv` loads configuration from environment variables.
- Database credentials should not be committed to GitHub.

### SQL Queries

- Parameterized queries use placeholders such as `$1`, `$2` and `$3`.
- Query values are supplied separately from the SQL statement.
- PostgreSQL `RETURNING *` can return the affected record after INSERT, UPDATE or DELETE.
- Dynamic query construction can combine a variable number of optional conditions while keeping their values parameterized.

### Relationships and Joins

- A one-to-many relationship means one category can be associated with multiple products; the product table stores the category's foreign key.
- A `LEFT JOIN` keeps every row from the left-hand table, even when there is no matching row in the right-hand table.
- When counting related records after a `LEFT JOIN`, use `COUNT(p.product_id)` rather than `COUNT(*)` if categories with no products must show a count of zero. `COUNT(column)` ignores NULL values, while `COUNT(*)` counts the joined row.
- An empty products result does not by itself prove that the category is missing. Check that the category exists first to distinguish an existing category with zero products (200 and `[]`) from an unknown category (404).

### Validation and Errors

- Invalid input should be rejected before executing database operations.
- PostgreSQL error code `23503` represents a foreign-key violation.
- PostgreSQL error code `42703` represents an undefined column.
- A database record that does not exist should produce an appropriate `404` response.

### Data Persistence

- In-memory array changes disappear when the application restarts.
- PostgreSQL stores records persistently, independently of the Node.js process.

### SQL JOIN and Structured API Responses

- A SQL `JOIN` retrieves related information from multiple tables using a common column.
- `LEFT JOIN` preserves records from the left-hand table even when there are no matching records in the right-hand table.
- When retrieving a category and its products, a `LEFT JOIN` ensures that a category without products is still returned.
- When a category has no matching products, the product columns returned by PostgreSQL contain `NULL`.
- `result.rows` is an array of database rows, even when the query returns only one category.
- JavaScript `.filter()` can remove rows that do not represent actual products, such as rows where `product_id` is `NULL`.
- JavaScript `.map()` can transform database rows into a structured array of product objects.
- Combining `.filter()` and `.map()` allows a SQL result to be converted into a nested JSON response containing category information and its products.
- An existing category with no products should return the category with an empty `products` array, not a 404 response.
- A nonexistent category should return 404. Checking whether the query returned any category row makes this distinction possible.

### Environment Configuration and Git

- `.env` stores local environment variables, including database credentials.
- `.env.example` provides a template showing which environment variables are required without exposing actual credentials.
- Use placeholder values in `.env.example`, never actual database passwords.
- Add `.env` to `.gitignore` so credentials are not committed to GitHub.
- Keep `.env.example` available for Git tracking so someone cloning the repository can configure their own environment.
- Use `git status` to check which files are modified, untracked or staged.
- Use `git check-ignore .env` to confirm that Git ignores the actual environment file.
