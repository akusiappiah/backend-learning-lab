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
- Building dynamic SQL conditions for optional product filters
- Combining category, minimum-price and maximum-price filters in one endpoint
- Validating filter inputs and minimum/maximum price ranges
- Creating records using `INSERT ... RETURNING *`
- Updating records using `UPDATE ... RETURNING *`
- Implementing partial updates using PATCH and dynamically constructed SQL
- Handling foreign-key violations using PostgreSQL error codes
- Returning appropriate HTTP status codes for successful, invalid and missing-resource requests
- Using `204 No Content` for successful DELETE requests

## Running the API

1. Open a terminal in the repository root and navigate to the project folder:

   ```bash
   cd nodejs-express
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file inside `nodejs-express` with your local PostgreSQL connection settings.

4. Start the API:

   ```bash
   npm start
   ```

The API uses the local `shop_practice` database during development.

**Important:** The `.env` file is excluded from Git and must not be committed.

## Learning Notes

- [Daily Learning Log](notes/daily-learning-log.md) records completed lessons.
- [Mistakes and Lessons Learned](notes/mistakes-and-lessons.md) records errors, corrections and lessons learned.

This is a practical learning repository. Exercises and implementations will evolve as new backend development concepts are covered.
