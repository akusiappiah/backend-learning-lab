# Backend Learning Lab

## Overview

This repository documents my practical learning journey in backend development, starting with JavaScript, Node.js, Express.js and PostgreSQL, and now extending to Prisma ORM.

The goal is to understand backend development fundamentals through hands-on exercises and progressively build database-driven applications while keeping each learning project organised and documented.

## Technologies

- Node.js
- Express.js
- Prisma ORM
- Prisma Client
- PostgreSQL
- JavaScript
- TypeScript (generated Prisma Client)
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
├── nodejs-express/
│   ├── .env.example
│   ├── db.js
│   ├── schema.sql
│   ├── expressServer.js
│   ├── routes/
│   ├── practice/
│   ├── package.json
│   ├── package-lock.json
│   └── Backend Learning Lab – Products API.postman_collection.json
└── prisma-practice/
    ├── .gitignore
    ├── package.json
    ├── db.js
    ├── expressServer.js
    ├── package-lock.json
    ├── PRISMA-NOTES.md
    ├── prisma.config.ts
    ├── prisma/
    │   ├── schema.prisma
    │   └── migrations/
    │       ├── 20261210211322_init/
    │       ├── 20261215091947_add_book_model/
    │       ├── 20261215161940_add_author_book_genre_relations/
    │       ├── 20261215164344_require_book_author/
    │       └── migration_lock.toml
    └── scripts/
        ├── author.js
        ├── assign-books-to-author.js
        ├── transactions.js
        ├── check-book-authors.js
        ├── check-book-genres.js
        ├── check-updated-at.js
        ├── crud.js
        └── queries.js
```

Generated Prisma Client files and local environment files are not committed.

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

### Prisma ORM — Day 1

- Setting up Prisma ORM 7 in a separate project folder
- Configuring Prisma using `prisma.config.ts`
- Connecting Prisma to PostgreSQL with the PostgreSQL driver adapter
- Managing the database connection string through environment variables
- Defining an `Author` model with an auto-incrementing ID and unique email
- Validating the Prisma schema
- Creating and applying a database migration with `prisma migrate dev`
- Generating Prisma Client
- Creating an author record with Prisma Client
- Retrieving and printing all author records
- Using `tsx` to execute the generated TypeScript Prisma Client

## API Endpoints

The Express API defaults to port `3000`. The port can be changed by setting the `PORT` environment variable.

Base URL (default): `http://localhost:3000`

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
5. Ensure the API server is running on the configured port (default: `http://localhost:3000`).
6. Select a request and click **Send** to test the endpoint.

## Database Setup

The Express project uses PostgreSQL.

### 1. Create a Database

Create a new, empty PostgreSQL database named `products_api`.

### 2. Create Tables and Seed Data

Run the SQL script in `nodejs-express/schema.sql` against the new database.

Using pgAdmin:

1. Select the `products_api` database.
2. Open Query Tool.
3. Open `nodejs-express/schema.sql`.
4. Execute the complete SQL script.

The script creates the `categories` and `products` tables, including their constraints and relationships, and inserts sample records.

### 3. Configure Environment Variables

Create a `.env` file inside `nodejs-express` and configure your PostgreSQL connection details. Set `DB_NAME=products_api`.

See `.env.example` for the required environment variables.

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
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=products_api
   DB_USER=your_database_user
   DB_PASSWORD=your_database_password
   ```

4. Ensure PostgreSQL is running and the required database and tables are available.

5. Start the API:

   ```bash
   npm start
   ```

The API uses the local `products_api` database during development.

**Important:** The `.env` file contains local database credentials. It is excluded from Git and must never be committed. Only `.env.example` should be committed, without actual passwords or credentials.

## Running the Prisma Practice Project

The Prisma exercises are kept in `prisma-practice`, separate from the existing Express API project. Days 1–8 use a dedicated PostgreSQL database named `prisma_practice`; they do not use or modify the `products_api` database. The Day 8 introspection exercise was performed separately against a copy of the `shop_practice` database.

1. Navigate to the Prisma project:

   ```bash
   cd prisma-practice
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env` file using `.env.example` as a template, and set `DATABASE_URL` to the connection string for your own `prisma_practice` database. Do not commit the `.env` file.

4. Validate the Prisma schema and apply migrations:

   ```bash
   npx prisma validate
   npx prisma migrate dev
   ```

5. Generate Prisma Client and run the Day 1 author script:

   ```bash
   npx prisma generate
   npx tsx .\scripts\author.js
   ```

The Day 1 script creates an author and prints all author records. Its sample email is unique, so change the sample email before running the create operation again.

### Day 2 - Prisma Models and Prisma Studio

Day 2 introduced the `Book` model alongside the existing `Author` model. The exercise covered scalar types, optional fields, field and model attributes, database naming mappings, default values, and automatic timestamps.

The Book model was migrated to the `prisma_practice` database. Prisma Client was regenerated, and Prisma Studio was used to create, inspect, and update book records.

To open Prisma Studio:

```bash
npx prisma studio
```

A diagnostic script was also created to investigate the `@updatedAt` attribute:

```bash
npx tsx ./scripts/check-updated-at.js
```

The script demonstrated how Prisma Client updates the timestamp when a record is modified. See the Prisma Learning Notes for the detailed Day 2 exercise and findings.

### Day 3 - Prisma Relations

Day 3 introduced relational modelling with Prisma. The existing `Author` and `Book` models were connected through a one-to-many relationship: one author can have multiple books, while each book references one author through the `authorId` scalar field mapped to the PostgreSQL `author_id` foreign-key column.

A `Genre` model was added and connected to `Book` through an implicit many-to-many relationship. Prisma manages the underlying `_BookToGenre` join table, which stores the links between book and genre records.

The exercise covered:

- The difference between scalar fields (including foreign-key fields) and Prisma relation fields.
- One-to-many and many-to-many relationships.
- The `@relation` attribute, including `fields`, `references`, and referential actions.
- Choosing `onDelete: Restrict` for the required Author–Book relationship so an author cannot be deleted while books still reference that author.
- Prisma's implicit many-to-many join table and its foreign keys.
- Using Prisma Client's `include` and nested `select` options to retrieve related records.
- Inspecting the generated tables, foreign keys, and join-table mappings in PostgreSQL and Prisma Studio.

The existing books were assigned to the existing author before the `authorId` field was made required. The migration sequence first introduced the nullable foreign key, populated the existing records, and then applied a second migration to enforce the NOT NULL constraint and `Restrict` delete behaviour.

Day 3 scripts:

```bash
npx tsx ./scripts/assign-books-to-author.js
npx tsx ./scripts/check-book-authors.js
npx tsx ./scripts/check-book-genres.js
```

- `assign-books-to-author.js` backfills books that have a null `authorId` by assigning them to Author ID 1, then displays the books and their authors. This was a one-time migration-support exercise; it is not required for normal application operation once all books have an author.
- `check-book-authors.js` retrieves books with their related authors to verify the one-to-many relationship.
- `check-book-genres.js` retrieves books with their related genres to verify the many-to-many relationship.

See [Prisma Learning Notes](prisma-practice/PRISMA-NOTES.md) for the detailed Day 3 schema, migration history, SQL inspection, relationship mappings, and exercise results.

## Learning Notes

- [Daily Learning Log](notes/daily-learning-log.md) records completed lessons.
- [Mistakes and Lessons Learned](notes/mistakes-and-lessons.md) records errors, corrections and lessons learned.
- [Prisma Learning Notes](prisma-practice/PRISMA-NOTES.md) records the Prisma exercises and their outcomes.

### Day 4 - Prisma Client CRUD Operations

Day 4 focused on performing Create, Read, Update, and Delete (CRUD) operations using Prisma Client.

The exercise covered all ten required Prisma Client methods:

- `create()` and `createMany()` to insert records.
- `findUnique()`, `findFirst()`, and `findMany()` to retrieve records.
- `update()` and `updateMany()` to modify records.
- `upsert()` to update an existing record or create one if it does not exist.
- `delete()` and `deleteMany()` to remove records.

The practical exercise was implemented in `scripts/crud.js`. The script uses ISBN prefixes beginning with `DAY4-` to identify its test records. It cleans up previous Day 4 test records before running and removes the test records after the exercises.

The assignment also required attempting to update a book that does not exist. This produced Prisma error code `P2025`, demonstrating how Prisma reports an operation that expects a matching record but cannot find one.

The final verification confirmed that the original two books remained unchanged and that the Day 4 test records had been removed.

To run the CRUD exercise:

```bash
npx tsx ./scripts/crud.js
```

### Day 5 - Prisma Querying

Day 5 focused on retrieving, filtering, sorting, grouping and summarising records using Prisma Client.

The exercises covered:

- `select` and `include` for retrieving specific fields and related records.
- Filtering using numerical comparison operators, logical conditions and text search.
- Sorting results with `orderBy`.
- Pagination using `skip` and `take`.
- Counting records using `count()`.
- Calculating summaries using `aggregate()`.
- Grouping records and calculating group summaries using `groupBy()`.

The practical exercises were implemented in `scripts/queries.js` and tested against the existing Books and Authors records.

All queries executed successfully, and verification confirmed that the original database records remained unchanged.

To run the querying exercises:

```bash
npx tsx ./scripts/queries.js
```

### Day 6 - Prisma Nested Writes and Transactions

Day 6 focused on writing related records and managing multiple database operations as a single transaction.

The exercises covered:

- Nested writes for creating related records in one Prisma operation.
- The array form of `$transaction()` for executing independent operations together.
- Interactive transactions using `$transaction(async (tx) => ...)` for operations involving application logic and conditional checks.
- Using the transaction client (`tx`) to execute database operations within a transaction.
- Rolling back all changes when an operation inside a transaction fails.

The practical exercise was implemented in `scripts/transactions.js` through a `buyBooks(items)` function. The function checks the availability of every requested book before decrementing stock.

Two tests demonstrated the transaction behaviour:

- **Successful purchase:** Stock for Clean Code decreased from 11 to 9, while The Pragmatic Programmer decreased from 6 to 5.
- **Failed purchase:** A request for more copies than were available raised an error. The transaction rolled back, leaving the stock unchanged at 9 and 5.

The original stock quantities were subsequently restored to 11 and 6 using a separate test-restoration script.

To run the transaction exercise:

```bash
npx tsx ./scripts/transactions.js
```

The exercise demonstrated how interactive transactions help maintain data consistency by ensuring that all database changes succeed together or are rolled back together.

### Day 7 - Prisma and Express Integration

Day 7 integrated Prisma ORM with Express.js to build a REST API for managing books.

The exercise covered:

- Installing Express in the separate `prisma-practice` project.
- Creating a reusable Prisma Client instance in `db.js` using the PostgreSQL driver adapter.
- Implementing GET, POST and DELETE book endpoints in `expressServer.js`.
- Retrieving books together with their related authors and genres.
- Validating request data before database operations.
- Handling Prisma errors centrally using Express error-handling middleware.
- Mapping Prisma errors `P2002`, `P2003` and `P2025` to appropriate HTTP status codes.
- Testing successful requests, invalid input, duplicate ISBNs, invalid foreign keys and missing records.

The API tests confirmed that the original two books remained unchanged after the temporary test records were removed.

See [Prisma Learning Notes](prisma-practice/PRISMA-NOTES.md) for the detailed Day 7 implementation, validation checks and test results.

### Day 8 - Prisma Migrations, Seeding and Introspection

Day 8 focused on understanding Prisma Migrate workflows, creating a repeatable seed script, and introspecting an existing PostgreSQL database.

The exercises covered:

- Comparing `prisma migrate dev`, `prisma migrate deploy`, `prisma migrate reset` and `prisma migrate status`.
- Configuring the Prisma 7 seed command in `prisma.config.ts`.
- Writing an idempotent seed script using `upsert()` with unique fields.
- Managing many-to-many book/genre relationships with `connect` and `set`.
- Resetting the `prisma_practice` database, running the seed explicitly, and verifying seeded records and relationships.
- Using `prisma db pull` to introspect a separate copy of the `shop_practice` database.
- Reviewing the generated Prisma models and identifying database CHECK constraints that are not fully represented in the Prisma schema.
- Studying how to baseline an existing database without corresponding Prisma migration history before adopting Prisma Migrate.

The seed verification confirmed one author, two books and three genres. The introspection exercise generated the `categories` and `products` models. The scratch database was a copy of `shop_practice`, so the original SQL course database was not modified.

See [Prisma Learning Notes](prisma-practice/PRISMA-NOTES.md) for the detailed Day 8 implementation, commands, observations and learning outcomes.

This is a practical learning repository. Exercises and implementations will evolve as new backend development concepts are covered.
