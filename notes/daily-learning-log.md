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

### Day 9 – Product Creation, Partial Updates and Deletion

- Reviewed the difference between PUT and PATCH: PUT replaces the full set of editable resource fields, while PATCH updates only the fields supplied in the request.
- Implemented and tested POST `/products` with request validation, parameterized SQL and `INSERT ... RETURNING *`.
- Confirmed that a successful product creation returns HTTP `201 Created`.
- Handled PostgreSQL foreign-key violation code `23503` when a submitted category does not exist, returning HTTP `400 Bad Request` with a clear error message.
- Implemented PATCH `/products/:id` to update either `price`, `stock_quantity` or both fields.
- Used `updates` and `values` arrays to construct SQL assignments dynamically while keeping user-provided values parameterized.
- Used `values.length` to generate the correct SQL placeholder positions and appended the product ID for the `WHERE` condition.
- Added validation to reject prices less than or equal to zero, negative or non-integer stock quantities, and empty PATCH request bodies.
- Used `UPDATE ... RETURNING *` to return the updated product and handled products that do not exist with HTTP `404 Not Found`.
- Updated DELETE `/products/:id` to return HTTP `204 No Content` after successful deletion.
- Tested the DELETE route with a valid ID, a nonexistent ID and an invalid non-numeric ID.
- Verified the expected responses in Postman: successful deletion returned 204, a missing product returned 404, and an invalid ID returned 400.
- Tested PATCH with a single field, multiple fields, invalid price, invalid stock quantity, an empty request body and a nonexistent product ID. All tests returned the expected status codes and messages.

### Day 10 – API Review, SQL JOIN and Project Documentation

- Reviewed the request-response lifecycle in Express, including request-logging middleware, router matching, route parameters, PostgreSQL queries and JSON responses.
- Reviewed the `GET /products/:id` route and confirmed its handling of valid IDs, invalid IDs, missing products and unexpected database errors.
- Enhanced `GET /categories/:id/products` to return the category ID, category name and its associated products in a structured JSON response.
- Replaced the separate category-existence and product-retrieval queries with one parameterized SQL query using `LEFT JOIN`.
- Used `LEFT JOIN` to ensure that categories without products are still returned.
- Used JavaScript `.filter()` to remove rows where `product_id` is `NULL`, and `.map()` to transform database rows into product objects.
- Tested the enhanced endpoint in Postman:
  - Category 1 returned its name and nine Electronics products.
  - Category 5 returned its name and an empty products array.
  - Category 999 returned HTTP `404 Not Found`.
- Reviewed the purpose of `.env` and `.env.example` in managing database configuration securely.
- Created `.env.example` with placeholder database connection settings, without exposing actual credentials.
- Verified that `.env` is ignored by Git while `.env.example` is available for tracking.
- Updated the README to document project technologies, structure, learning progress, API endpoints, filtering options and setup instructions.

### Current Milestone

Completed Days 1–10 of the Node.js and Express.js training, including JavaScript fundamentals, asynchronous programming, Express routing and middleware, PostgreSQL integration, database-backed CRUD operations, category relationships, dynamic product filtering, product creation, partial updates, deletion, SQL JOIN operations and project documentation.

Verified the implemented endpoints, validation behaviour and error responses using Postman and the server terminal. The project is now ready for final mini-project review and submission preparation.
