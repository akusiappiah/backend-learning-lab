# Backend Learning Lab

## Overview

This repository documents my practical learning journey in backend development using Node.js, Express.js, and PostgreSQL.

The goal is to understand backend development fundamentals through hands-on exercises and progressively build a database-driven REST API.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- JavaScript
- npm
- Postman
- Git and GitHub

## Project Structure

```text
backend-learning-lab/
├── .gitignore
├── README.md
├── notes/
│   ├── daily-learning-log.md
│   └── mistakes-and-lessons.md
└── nodejs-express/
    ├── db.js
    ├── expressServer.js
    ├── routes/
    │   ├── products.js
    │   └── categories.js
    ├── package.json
    ├── package-lock.json
    ├── Backend Learning Lab – Products API.postman_collection.json
    └── ...
```

## Learning Progress

### JavaScript and Node.js Fundamentals

- Variables, arrays, objects and functions
- Array methods: `find()`, `filter()` and `findIndex()`
- CommonJS modules: `require()` and `module.exports`
- Promises, async/await and error handling
- npm and package management

### HTTP and Express.js

- Creating an HTTP server
- Express application setup
- GET, POST, PUT, PATCH and DELETE routes
- Route parameters and JSON request bodies
- HTTP status codes and response handling
- Request-logging middleware and request-duration measurement
- Modular route organisation using `express.Router()`
- Separate Products and Categories routers
- Nested routes for retrieving products belonging to a category
- Centralized error handling using `next(error)`
- Query parameters using `req.query` for optional resource filters
- Returning structured JSON responses

### PostgreSQL Integration

- Connecting Node.js to PostgreSQL using `pg`
- Managing database configuration with environment variables
- Retrieving database records
- Implementing database-backed CRUD operations
- Using parameterized SQL queries
- Basic request validation and database error handling
- Handling PostgreSQL errors through route-level and centralized error handling
- Querying one-to-many relationships between categories and products
- Using SQL joins and aggregate counts to inspect category/product relationships
- Using `LEFT JOIN` to retrieve categories with and without products
- Building dynamic SQL conditions for optional product filters
- Combining category, minimum-price and maximum-price filters in one endpoint
- Validating filter inputs and minimum/maximum price ranges
- Creating records using `INSERT ... RETURNING *`
- Updating records using `UPDATE ... RETURNING *`
- Implementing partial updates using PATCH and dynamically constructed SQL
- Handling foreign-key violations using PostgreSQL error codes
- Returning appropriate HTTP status codes for successful, invalid and missing-resource requests
- Using `204 No Content` for successful DELETE requests

## API Endpoints

The Express API runs locally on port `3000`.

Base URL: `http://localhost:3000`

| Method | Endpoint                   | Description                                  |
| ------ | -------------------------- | -------------------------------------------- |
| GET    | `/categories`              | Retrieve all categories                      |
| GET    | `/categories/:id`          | Retrieve a category by ID                    |
| GET    | `/categories/:id/products` | Retrieve a category with its products        |
| GET    | `/products`                | Retrieve all products, with optional filters |
| GET    | `/products/:id`            | Retrieve a product by ID                     |
| POST   | `/products`                | Create a new product                         |
| PUT    | `/products/:id`            | Fully update a product                       |
| PATCH  | `/products/:id`            | Partially update a product                   |
| DELETE | `/products/:id`            | Delete a product                             |

### Product Filtering

The `GET /products` endpoint supports optional query parameters:

- `categoryId` – Filter products by category.
- `minPrice` – Return products at or above a minimum price.
- `maxPrice` – Return products at or below a maximum price.

Example:

```http
GET /products?categoryId=1&minPrice=200&maxPrice=500
```

Filters can also be used individually or combined.

## Postman API Collection

A Postman collection containing requests for testing the Products and Categories API is included in the `nodejs-express` folder.

Collection file:

`nodejs-express/Backend Learning Lab – Products API.postman_collection.json`

The collection includes requests for:

- Retrieving all categories and individual categories
- Retrieving products belonging to a category
- Retrieving, filtering and searching products by ID
- Creating new products
- Fully and partially updating products
- Deleting products
- Testing invalid inputs and missing resources

### Importing the Collection

1. Open Postman.
2. Select **Import**.
3. Choose the collection JSON file from the `nodejs-express` folder.
4. Open the imported collection.
5. Ensure the API server is running on `http://localhost:3000`.
6. Select a request and click **Send** to test the endpoint.

## Running the API

1. Navigate to the project folder:

   ```bash
   cd nodejs-express
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file inside `nodejs-express` using the committed `.env.example` as a template.

   Configure the following variables with your local PostgreSQL settings:

   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=shop_practice
   DB_USER=your_database_user
   DB_PASSWORD=your_database_password
   ```

4. Ensure PostgreSQL is running and the required database and tables are available.

5. Start the API:

   ```bash
   npm start
   ```

The API uses the local `shop_practice` database during development.

**Important:** The `.env` file contains local database credentials. It is excluded from Git and must never be committed. Only `.env.example` should be committed, without actual passwords or credentials.

## Learning Notes

- [Daily Learning Log](notes/daily-learning-log.md) records completed lessons.
- [Mistakes and Lessons Learned](notes/mistakes-and-lessons.md) records errors, corrections and lessons learned.

This is a practical learning repository. Exercises and implementations will evolve as new backend development concepts are covered.
