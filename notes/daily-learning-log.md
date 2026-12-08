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

### Current Milestone

Completed the core database-backed product CRUD operations and Day 6 Express middleware, router separation and centralized error handling. Verified the endpoints and error-handling behaviour using Postman and the server terminal.
