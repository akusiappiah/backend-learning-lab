# Prisma Products API – Technical Notes

**Project:** Products API v2 using Prisma ORM
**Database:** `shop_practice`
**Runtime:** Node.js 22
**Framework:** Express 5.3.0
**ORM:** Prisma 7.10.1
**Database:** PostgreSQL 18
**Module system:** ES Modules

---

## 1. Project Overview

This project rebuilds the existing Products API using Prisma ORM instead of writing database queries directly with the PostgreSQL driver.

The implementation uses the existing `shop_practice` PostgreSQL database.

The original Express API and the earlier Prisma learning project remain separate and are not modified by this implementation.

### Project objectives

- Use Prisma Client for database operations.
- Preserve the existing PostgreSQL database structure and data.
- Maintain the established API response conventions.
- Organize the application into routes, services, middleware and validation modules.
- Implement reliable error handling and input validation.
- Introduce transactions for order-related operations.
- Support maintainable database migrations and deployment.

## 2. Project Structure

```text
prisma-api/
├── prisma/
│   ├── migrations/
│   │   ├── 0_init/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   └── schema.prisma
├── generated/
│   └── prisma/
├── src/
│   ├── db/
│   │   └── prisma.js
│   ├── middleware/
│   ├── routes/
│   │   └── categories.js
│   ├── services/
│   │   └── categoryService.js
│   ├── validation/
│   ├── app.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── prisma.config.ts
└── NOTES.md
```

### Directory and file responsibilities

| Location               | Responsibility                                                                  |
| ---------------------- | ------------------------------------------------------------------------------- |
| `prisma/schema.prisma` | Defines Prisma models and database mappings.                                    |
| `prisma/migrations/`   | Stores database migration history and SQL.                                      |
| `generated/prisma/`    | Contains the generated Prisma Client.                                           |
| `src/db/prisma.js`     | Creates and exports the shared Prisma Client instance.                          |
| `src/routes/`          | Defines HTTP routes and connects requests to application logic.                 |
| `src/services/`        | Contains database operations and business logic.                                |
| `src/middleware/`      | Reserved for shared Express middleware, including error handling.               |
| `src/validation/`      | Reserved for reusable request validation.                                       |
| `src/app.js`           | Configures Express middleware, routes and application-level handlers.           |
| `src/server.js`        | Starts the HTTP server.                                                         |
| `prisma.config.ts`     | Configures Prisma schema, migrations, seed command and datasource URL.          |
| `.env`                 | Holds private environment variables and database credentials.                   |
| `.env.example`         | Documents the required environment-variable structure without real credentials. |

### Architectural approach

The project follows a separation-of-responsibilities approach:

1. **Routes:** receive HTTP requests and return HTTP responses.
2. **Services:** execute database operations and application logic.
3. **Database module:** provides a shared Prisma Client instance.
4. **Middleware:** handles shared request processing and, later, centralized errors.
5. **Validation:** provides reusable input-validation rules.

The `middleware/` and `validation/` directories are currently reserved for upcoming implementation work.

## 3. Technology and Dependencies

### Runtime and development environment

| Technology                | Version / Configuration |
| ------------------------- | ----------------------- |
| Node.js                   | 22.22.3                 |
| npm                       | 10.9.8                  |
| Express                   | 5.3.0                   |
| Prisma CLI                | 7.10.1                  |
| Prisma Client             | 7.10.1                  |
| Prisma PostgreSQL adapter | 7.10.1                  |
| PostgreSQL                | 18                      |
| PostgreSQL Node.js driver | pg 8.23.1               |
| dotenv                    | 18.0.10                 |
| Module system             | ES Modules              |

### Runtime dependencies

```json
{
  "express": "5.3.0",
  "@prisma/client": "7.10.1",
  "@prisma/adapter-pg": "7.10.1",
  "pg": "8.23.1",
  "dotenv": "18.0.10"
}
```

### Development dependency

```json
{
  "prisma": "7.10.1"
}
```

### Dependency responsibilities

- `express`: HTTP server and routing framework.
- `@prisma/client`: Generated database query API.
- `@prisma/adapter-pg`: PostgreSQL driver adapter for Prisma.
- `pg`: PostgreSQL driver.
- `dotenv`: Loads environment variables from `.env`.
- `prisma`: Prisma CLI for schema management, introspection, client generation and migrations.

### Version management

Prisma CLI, Prisma Client and the PostgreSQL adapter are kept on the same version: `7.10.1`.

Prisma 8 release candidates were available during setup, but Prisma 7.10.1 was deliberately retained for this implementation.

## 4. Environment and Database Configuration

### Environment variables

The application uses environment variables for database connectivity and server configuration.

| Variable       | Purpose                      | Example                                                                 |
| -------------- | ---------------------------- | ----------------------------------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://USER:PASSWORD@localhost:5432/shop_practice?schema=public` |
| `PORT`         | HTTP server port             | `3000`                                                                  |

### Example environment file

The `.env.example` template contains:

```env
PORT=3000
DATABASE_URL="postgresql://postgres:your_database_password@localhost:5432/shop_practice?schema=public"
```

The actual `.env` file contains the private database credentials and must not be committed to Git.

### Database connection

| Setting         | Value           |
| --------------- | --------------- |
| Database        | `shop_practice` |
| Database engine | PostgreSQL      |
| Host            | `localhost`     |
| Port            | `5432`          |
| Schema          | `public`        |

### Prisma configuration

The project uses `prisma.config.ts` to configure Prisma CLI operations.

The configuration identifies:

- Prisma schema: `prisma/schema.prisma`
- Migration directory: `prisma/migrations`
- Seed command: `node prisma/seed.js`
- Datasource URL: `DATABASE_URL`

The database connection URL is supplied through the Prisma configuration rather than hardcoded in the Prisma schema.

### Security and Git exclusions

The `.gitignore` file excludes:

```gitignore
node_modules/

.env
.env.*
!.env.example

/generated/prisma/
```

This ensures that:

- Private credentials are not committed.
- Generated Prisma Client files are not committed.
- The example environment template remains available to other developers.

### Important database separation

This project uses `shop_practice`.

It must remain separate from the databases used by the earlier learning projects:

- `products_api`
- `prisma_practice`
- `shop_practice_introspection`

The original Express project and earlier Prisma learning project must not be modified as part of this implementation.

## 5. Prisma Data Models and Relationships

The Prisma schema defines two models corresponding to the existing PostgreSQL tables:

- `Category` → `categories`
- `Product` → `products`

The schema uses PascalCase model names and camelCase field names while preserving the original PostgreSQL table and column names through `@map` and `@@map`.

### 5.1 Category model

```prisma
model Category {
  categoryId   Int       @id @default(autoincrement()) @map("category_id")
  categoryName String    @unique @db.VarChar(80) @map("category_name")
  description  String?
  products     Product[]

  @@map("categories")
}
```

| Prisma field   | Type        | Description                                            |
| -------------- | ----------- | ------------------------------------------------------ |
| `categoryId`   | `Int`       | Primary key with auto-increment.                       |
| `categoryName` | `String`    | Required, unique category name; maximum 80 characters. |
| `description`  | `String?`   | Optional category description.                         |
| `products`     | `Product[]` | Relation to products belonging to the category.        |

### 5.2 Product model

```prisma
model Product {
  productId     Int      @id @default(autoincrement()) @map("product_id")
  productName   String   @db.VarChar(120) @map("product_name")
  categoryId    Int      @map("category_id")
  price         Decimal  @db.Decimal(10, 2)
  stockQuantity Int      @default(0) @map("stock_quantity")
  isActive      Boolean  @default(true) @map("is_active")
  createdAt     DateTime @default(now()) @db.Timestamp(6) @map("created_at")

  category Category @relation(
    fields: [categoryId],
    references: [categoryId],
    onDelete: NoAction,
    onUpdate: NoAction,
    map: "fk_products_categories"
  )

  @@map("products")
}
```

| Prisma field    | Type       | Description                                       |
| --------------- | ---------- | ------------------------------------------------- |
| `productId`     | `Int`      | Primary key with auto-increment.                  |
| `productName`   | `String`   | Required product name; maximum 120 characters.    |
| `categoryId`    | `Int`      | Foreign key referencing `Category`.               |
| `price`         | `Decimal`  | Product price with precision 10 and scale 2.      |
| `stockQuantity` | `Int`      | Stock quantity; defaults to zero.                 |
| `isActive`      | `Boolean`  | Product active status; defaults to true.          |
| `createdAt`     | `DateTime` | Creation timestamp; defaults to the current time. |
| `category`      | `Category` | Relation to the product's category.               |

### 5.3 Relationship

The database implements a one-to-many relationship:

**One Category → Many Products**

- A category can have multiple products.
- Each product belongs to one category.
- `Product.categoryId` is the foreign key.
- The foreign key references `Category.categoryId`.

The relation uses the existing PostgreSQL constraint:

`fk_products_categories`

The configured referential actions are:

- `onDelete: NoAction`
- `onUpdate: NoAction`

### 5.4 Database naming conventions

The Prisma schema maps application-friendly names to the existing PostgreSQL names.

Examples:

| Prisma name     | PostgreSQL name  |
| --------------- | ---------------- |
| `Category`      | `categories`     |
| `categoryId`    | `category_id`    |
| `categoryName`  | `category_name`  |
| `Product`       | `products`       |
| `productId`     | `product_id`     |
| `productName`   | `product_name`   |
| `categoryId`    | `category_id`    |
| `stockQuantity` | `stock_quantity` |
| `isActive`      | `is_active`      |
| `createdAt`     | `created_at`     |

### 5.5 Important database constraints

The existing PostgreSQL database also enforces two CHECK constraints on the `products` table:

| Constraint              | Rule                  |
| ----------------------- | --------------------- |
| `chk_product_price`     | `price > 0`           |
| `chk_stock_nonnegative` | `stock_quantity >= 0` |

These constraints are preserved in the baseline migration SQL. They are not represented directly as model-level declarations in the current Prisma schema.

### Important distinction

The Prisma schema describes the models and relationships used by Prisma Client. The actual PostgreSQL database may also contain constraints and other database features that are not directly represented in the Prisma schema.

## 6. Prisma Client and Database Access

### 6.1 Prisma Client generation

Prisma Client is generated from `prisma/schema.prisma`.

Command:

```powershell
npx prisma generate
```

The generator configuration specifies a custom output directory:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}
```

Generated files are stored in:

`generated/prisma/`

The application imports Prisma Client from this custom location.

### 6.2 Shared Prisma Client instance

The database module is:

`src/db/prisma.js`

```javascript
import { PrismaClient } from "../../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;
```

### 6.3 Database access pattern

Application services import the shared Prisma Client instance:

```javascript
import prisma from "../db/prisma.js";
```

For example, the category service uses:

```javascript
prisma.category.findMany();
```

This allows database operations to use the generated Prisma API rather than writing SQL queries directly in route handlers.

### 6.4 PostgreSQL adapter

The project uses `@prisma/adapter-pg` to connect Prisma Client to PostgreSQL through the `pg` driver.

The connection string is supplied through:

`process.env.DATABASE_URL`

### 6.5 Client lifecycle

The application currently creates one shared Prisma Client instance and reuses it across service modules.

This avoids constructing a separate Prisma Client instance for every database operation.

For a future graceful-shutdown implementation, the application should also ensure that the Prisma Client disconnects when the server shuts down.

## 7. Database Migrations and Baselining

### 7.1 Existing database

The project uses an existing PostgreSQL database:

`shop_practice`

The database already contained the `categories` and `products` tables and their data before Prisma was introduced.

Therefore, the initial migration was created as a **baseline**, rather than as a migration intended to recreate the existing database.

### 7.2 Baseline migration location

The baseline migration is stored at:

`prisma/migrations/0_init/migration.sql`

The migration directory also contains:

`prisma/migrations/migration_lock.toml`

### 7.3 Generating the baseline SQL

The baseline SQL was generated using:

```powershell
npx prisma migrate diff --from-empty --to-schema .\prisma\schema.prisma --script | Set-Content -Path .\prisma\migrations\0_init\migration.sql -Encoding utf8
```

The generated SQL describes the database structures represented in the Prisma schema.

The two existing PostgreSQL CHECK constraints were added manually because they were not represented in the Prisma schema.

### 7.4 Marking the baseline as applied

Since the database already contained the relevant tables and constraints, the baseline SQL was not executed against it.

Instead, the migration was recorded as already applied:

```powershell
npx prisma migrate resolve --applied 0_init
```

This established the baseline in Prisma's migration history without attempting to recreate existing tables.

### 7.5 Migration verification

The migration status was checked using:

```powershell
npx prisma migrate status
```

The database reported one migration and was up to date.

The two CHECK constraints were also verified directly in PostgreSQL.

### 7.6 Important migration commands

| Command                                | Purpose                                                   |
| -------------------------------------- | --------------------------------------------------------- |
| `npx prisma migrate status`            | Checks migration status.                                  |
| `npx prisma migrate dev`               | Creates and applies migrations in development.            |
| `npx prisma migrate deploy`            | Applies existing migrations in deployment environments.   |
| `npx prisma migrate resolve --applied` | Records a migration as applied without executing its SQL. |
| `npx prisma migrate diff`              | Compares database schemas and generates SQL differences.  |
| `npx prisma migrate reset`             | Resets a development database and reapplies migrations.   |

**Important:** Do not run `migrate reset` against `shop_practice` casually. It is an existing project database containing data that must be preserved.

### 7.7 Future migration workflow

For future schema changes:

1. Update `prisma/schema.prisma`.
2. Validate the schema.
3. Create a development migration using `prisma migrate dev`.
4. Review the generated migration SQL.
5. Test the migration against the appropriate development database.
6. Commit the migration files to Git.
7. Apply committed migrations in deployment environments using `prisma migrate deploy`.

## 8. API Endpoints

The API currently exposes the following endpoints.

### 8.1 Root endpoint

| Property | Value                            |
| -------- | -------------------------------- |
| Method   | `GET`                            |
| URL      | `/`                              |
| Purpose  | Returns the API welcome message. |
| Status   | Implemented and tested           |

Example response:

```json
{
  "message": "Welcome to my Prisma Products API!"
}
```

### 8.2 Retrieve all categories

| Property | Value                                                         |
| -------- | ------------------------------------------------------------- |
| Method   | `GET`                                                         |
| URL      | `/categories`                                                 |
| Purpose  | Retrieves all categories from PostgreSQL using Prisma Client. |
| Status   | Implemented and tested                                        |

Example response:

```json
[
  {
    "category_id": 1,
    "category_name": "Electronics",
    "description": "Electronic devices and accessories"
  },
  {
    "category_id": 2,
    "category_name": "Books",
    "description": "Books and educational materials"
  }
]
```

The example shows the response structure. The actual database currently contains five category records.

### 8.3 Retrieve one category

| Property | Value                             |
| -------- | --------------------------------- |
| Method   | `GET`                             |
| URL      | `/categories/:id`                 |
| Purpose  | Retrieves one category by its ID. |
| Status   | Implemented and tested            |

The endpoint:

- Converts the route parameter to a number using `Number()`.
- Validates that the ID is a positive integer.
- Uses `getCategoryById()` from the category service.
- Uses Prisma `findUnique()` to retrieve the category.
- Returns HTTP `200` when the category exists.
- Returns HTTP `400` with `{"message":"Invalid category ID"}` for an invalid ID.
- Returns HTTP `404` with `{"message":"Category not found"}` when the category does not exist.

Example response:

```json
{
  "category_id": 1,
  "category_name": "Electronics",
  "description": "Electronic devices and accessories"
}
```

### 8.4 Retrieve products belonging to a category

| Property | Value                                             |
| -------- | ------------------------------------------------- |
| Method   | `GET`                                             |
| URL      | `/categories/:id/products`                        |
| Purpose  | Retrieves a category and its associated products. |
| Status   | Implemented and tested                            |

The endpoint:

- Validates the category ID as a positive integer.
- Calls `getCategoryWithProducts()` from the category service.
- Uses Prisma `findUnique()` with a nested `products` selection.
- Orders associated products by `productId` in ascending order.
- Transforms Prisma field names into the original API's snake_case response structure.
- Converts Decimal prices to strings.
- Returns HTTP `200` when the category exists.
- Returns HTTP `400` for an invalid category ID.
- Returns HTTP `404` when the category does not exist.
- Returns an empty `products` array when the category exists but has no products.

Example response:

```json
{
  "category_id": 1,
  "category_name": "Electronics",
  "products": [
    {
      "product_id": 1,
      "product_name": "Wireless Mouse",
      "price": "160",
      "stock_quantity": 25,
      "is_active": true
    }
  ]
}
```

### 8.5 Current category endpoint status

| Method | Endpoint                   | Status                 |
| ------ | -------------------------- | ---------------------- |
| GET    | `/categories`              | Implemented and tested |
| GET    | `/categories/:id`          | Implemented and tested |
| GET    | `/categories/:id/products` | Implemented and tested |

### 8.6 Product endpoints — implementation status

The following product endpoints are being implemented to preserve the existing Products API functionality and response contracts.

| Method | Endpoint        | Purpose                                  | Status                 |
| ------ | --------------- | ---------------------------------------- | ---------------------- |
| GET    | `/products`     | Retrieve products with optional filters. | Implemented and tested |
| GET    | `/products/:id` | Retrieve one product.                    | Implemented and tested |
| POST   | `/products`     | Create a product.                        | Implemented and tested |
| PUT    | `/products/:id` | Replace/update a product.                | Implemented and tested |
| PATCH  | `/products/:id` | Partially update a product.              | Implemented and tested |
| DELETE | `/products/:id` | Delete a product.                        | Pending                |

**Implemented GET /products functionality:**

- Retrieves all products when no filters are supplied.
- Supports filtering by `categoryId`, `minPrice`, and `maxPrice`.
- Combines supplied filters using AND conditions.
- Validates query parameters and rejects invalid values with HTTP 400.
- Rejects a minimum price greater than the maximum price.
- Orders results by `product_id` in ascending order.
- Preserves the original API's snake_case response fields and two-decimal price formatting.
- Includes inactive products, matching the original API behaviour.

**Implemented GET /products/:id functionality:**

- Retrieves a single product using its ID.
- Validates the product ID and rejects invalid IDs with HTTP 400.
- Returns HTTP 404 when the product does not exist.
- Returns the product object directly when found.
- Preserves the original API's snake_case response fields, two-decimal price formatting, and timestamp representation.

**GET /products/:id tests passed:**

| Test                           | Expected result | Status |
| ------------------------------ | --------------- | ------ |
| Existing product `/products/1` | HTTP 200        | Passed |
| Invalid ID `/products/abc`     | HTTP 400        | Passed |
| Zero ID `/products/0`          | HTTP 400        | Passed |
| Negative ID `/products/-1`     | HTTP 400        | Passed |
| Nonexistent ID `/products/999` | HTTP 404        | Passed |

**Implemented POST /products functionality:**

- Creates a product using Prisma Client's `prisma.product.create()`.
- Requires `product_name`, `category_id`, `price`, and `stock_quantity`.
- Rejects missing or whitespace-only product names.
- Trims leading and trailing whitespace from product names before storage.
- Validates that `category_id` is an integer.
- Requires `price` to be a finite number greater than zero.
- Requires `stock_quantity` to be a non-negative integer; zero is accepted.
- Validates that an explicitly supplied `is_active` value is a Boolean.
- Defaults `is_active` to `true` when omitted while preserving an explicitly supplied `false`.
- Returns HTTP 201 with the message `Product created successfully` and the created product.
- Preserves the original API's snake_case response fields, two-decimal price formatting, and timestamp representation.

**POST /products tests passed:**

| Test                                 | Expected result        | Status |
| ------------------------------------ | ---------------------- | ------ |
| Valid product creation               | HTTP 201               | Passed |
| Omitted `is_active`                  | Defaults to `true`     | Passed |
| Explicit `is_active: false`          | Preserves `false`      | Passed |
| Product name with surrounding spaces | Stored name is trimmed | Passed |
| Missing product name                 | HTTP 400               | Passed |
| Whitespace-only product name         | HTTP 400               | Passed |
| String supplied for `is_active`      | HTTP 400               | Passed |
| Decimal category ID                  | HTTP 400               | Passed |
| Zero or negative price               | HTTP 400               | Passed |
| String supplied for price            | HTTP 400               | Passed |
| Negative stock quantity              | HTTP 400               | Passed |
| Fractional stock quantity            | HTTP 400               | Passed |
| Zero stock quantity                  | HTTP 201               | Passed |
| Nonexistent category ID              | HTTP 400               | Passed |

### PUT `/products/:id` — Full Product Update

**Implementation status:** Implemented and tested.

The PUT endpoint performs a full update of an existing product using Prisma Client's `update()` method.

**Required request fields:**

| Field            | Validation                                         |
| ---------------- | -------------------------------------------------- |
| `product_name`   | Required, non-empty string; trimmed before storage |
| `category_id`    | Required positive integer                          |
| `price`          | Required finite number greater than zero           |
| `stock_quantity` | Required non-negative integer                      |
| `is_active`      | Required Boolean                                   |

**Implementation details:**

- Validates the product ID as a positive integer.
- Requires all five product fields because PUT represents a full update.
- Uses `prisma.product.update()` to update the record.
- Returns HTTP 200 on success.
- Returns HTTP 400 for invalid product details.
- Returns HTTP 400 when the selected category does not exist (Prisma `P2003`).
- Returns HTTP 404 with `"Product not found"` when the product does not exist (Prisma `P2025`).
- Trims whitespace from the product name before storage.
- Preserves explicit Boolean values, including `false`.

**Successful update response:**

```json
{
  "message": "Product updated successfully",
  "product": {
    "product_id": 35,
    "product_name": "USB Hub Updated",
    "category_id": 1,
    "price": "85.00",
    "stock_quantity": 20,
    "is_active": true,
    "created_at": "2026-12-29T17:00:12.226Z"
  }
}
```

**Tests passed:**

- Successful full product update.
- Explicit `is_active: false`.
- Product name whitespace trimming.
- Invalid product IDs: `abc`, `0`, `-1`.
- Missing and whitespace-only product names.
- Missing, zero, and fractional category IDs.
- Missing, zero, negative, and string prices.
- Missing, negative, and fractional stock quantities.
- Missing `is_active`.
- String `"false"` instead of Boolean `false`.
- Nonexistent category ID: HTTP 400.
- Nonexistent product ID: HTTP 404 with the original API message.
- Verified that failed requests did not modify product 35.

**Important distinction:** PUT requires all product fields, whereas POST permits `is_active` to be omitted and defaults it to `true`.

### PATCH `/products/:id` — Partial Product Update

**Implementation status:** Implemented and tested.

The PATCH endpoint partially updates an existing product. Unlike PUT, it allows the client to submit only the fields that need to change. Fields omitted from the request remain unchanged.

**Optional request fields and validation:**

| Field            | Validation when supplied                 |
| ---------------- | ---------------------------------------- |
| `product_name`   | Non-empty string; trimmed before storage |
| `category_id`    | Positive integer                         |
| `price`          | Finite number greater than zero          |
| `stock_quantity` | Non-negative integer                     |
| `is_active`      | Boolean; accepts both `true` and `false` |

At least one supported field must be supplied.

**Implementation details:**

- Validates the product ID as a positive integer.
- Validates each field only when it is supplied.
- Rejects requests containing no fields to update.
- Uses Prisma Client's `update()` method through `patchProduct()`.
- Builds the update data object using only supplied fields.
- Uses `!== undefined` checks so valid values such as `false` and `0` are not accidentally ignored.
- Trims whitespace from the product name before storage.
- Returns HTTP 200 on success.
- Returns HTTP 400 for invalid fields or when the selected category does not exist (Prisma `P2003`).
- Returns HTTP 404 with `"Product not found"` when the product does not exist (Prisma `P2025`).

**Example request — update multiple fields:**

```json
{
  "product_name": "USB Hub Pro",
  "is_active": false,
  "stock_quantity": 0
}
```

Only these three fields are updated. The existing category and price remain unchanged.

**Tests passed:**

- Successful update of multiple fields.
- Successful update of a single field.
- Explicit `is_active: false`.
- Explicit `stock_quantity: 0`.
- Verified that omitted fields remain unchanged.
- Empty request body.
- Whitespace-only product name.
- Invalid category ID.
- Invalid price.
- Negative stock quantity.
- String `"false"` instead of Boolean `false`.
- Invalid product ID.
- Nonexistent product ID: HTTP 404.
- Nonexistent category ID: HTTP 400.
- Final GET confirmed that failed requests did not modify the product unexpectedly.

**Important distinction:** PATCH supports partial updates, whereas PUT requires all five product fields. Both endpoints use Prisma's `update()` operation, but their request validation and update-data construction differ.

**Centralized error handling:**

- Added centralized Express error-handling middleware in `src/app.js`.
- Handles Prisma `P2002` unique constraint errors with HTTP 409.
- Handles Prisma `P2003` foreign-key constraint errors with HTTP 400.
- Handles Prisma `P2025` record-not-found errors with HTTP 404.
- Returns HTTP 500 for other unexpected errors.
- Verified that a product referencing a nonexistent category returns the original API message: `The selected category does not exist`.

Additional order-related endpoints will be documented when their implementation begins.

**Note:** Endpoint behaviour and response contracts are checked against the original Products API before implementation.

## 9. Express Application and Middleware

### 9.1 Application configuration

The Express application is configured in:

`src/app.js`

The application currently registers:

- JSON request-body parsing using `express.json()`.
- Request logging middleware.
- The categories router under `/categories`.
- The products router under `/products`.
- The root welcome endpoint.
- Centralized error-handling middleware.

### 9.2 Request logging

The logging middleware records:

- HTTP method.
- Original request URL.
- HTTP response status code.
- Request duration in milliseconds.

Example log format:

```text
GET /categories 200 - 12ms
```

The duration is calculated using `Date.now()`.

The middleware registers a response `finish` event listener so that the status code and duration are logged after the response has been sent.

### 9.3 Router configuration

The application mounts the categories router using:

```javascript
app.use("/categories", categoriesRouter);
```

The products router is mounted using:

```javascript
app.use("/products", productsRouter);
```

Individual endpoint handlers are defined in:

- `src/routes/categories.js`
- `src/routes/products.js`

This keeps route definitions separate from the main Express application configuration.

### 9.4 Server startup

The HTTP server is started through:

`src/server.js`

The server uses the `PORT` environment variable and defaults to port `3000` when it is not supplied.

Start the application using:

```powershell
npm start
```

Expected startup message:

```text
Prisma Products API running on port 3000
```

### 9.5 Centralized error handling

Centralized error-handling middleware is registered in `src/app.js`, after the application routes.

It uses Express's four-parameter error-handler signature:

```javascript
(error, req, res, next);
```

The middleware:

- Logs the error on the server.
- Examines Prisma error codes.
- Converts known database errors into appropriate HTTP responses.
- Returns a generic HTTP 500 response for unexpected errors.

Current Prisma error mappings:

| Prisma error | Meaning                          | HTTP status | Response message                        |
| ------------ | -------------------------------- | ----------- | --------------------------------------- |
| `P2002`      | Unique constraint violation      | 409         | A record with this value already exists |
| `P2003`      | Foreign-key constraint violation | 400         | The selected category does not exist    |
| `P2025`      | Required record not found        | 404         | Record not found                        |
| Other errors | Unexpected server error          | 500         | Internal server error                   |

For example, attempting to create a product with a category ID that does not exist causes Prisma to return a `P2003` error. The middleware converts this into HTTP `400` with the message:

```json
{
  "message": "The selected category does not exist"
}
```

Express 5 automatically forwards rejected promises from asynchronous route handlers to error-handling middleware. This allows route handlers to propagate unexpected errors without repeating `try/catch` blocks in every route.

### 9.6 Current middleware status

| Capability                                        | Status      |
| ------------------------------------------------- | ----------- |
| JSON request-body parsing                         | Implemented |
| Request logging                                   | Implemented |
| Centralized error handling                        | Implemented |
| Shared request validation middleware              | Planned     |
| Graceful shutdown and Prisma Client disconnection | Planned     |

Additional middleware should be introduced when required by the API's implementation.

## 10. Original API Contract and Migration Requirements

### 10.1 Purpose

The Prisma Products API is intended to reproduce the functionality of the existing Express and PostgreSQL Products API while replacing direct SQL queries with Prisma ORM.

The original Categories API serves as the behavioural reference for the migration.

### 10.2 Original Categories Endpoints

| Method | Endpoint                   | Purpose                                         |
| ------ | -------------------------- | ----------------------------------------------- |
| GET    | `/categories`              | Retrieve all categories                         |
| GET    | `/categories/:id`          | Retrieve one category by ID                     |
| GET    | `/categories/:id/products` | Retrieve a category and its associated products |

### 10.3 Category ID Validation

The original API converts the route parameter using `Number()` and checks that the resulting value is a positive integer.

Invalid IDs return HTTP `400`:

```json
{
  "message": "Invalid category ID"
}
```

A valid positive integer that does not identify an existing category returns HTTP `404`:

```json
{
  "message": "Category not found"
}
```

### 10.4 Category Products Response

The original `/categories/:id/products` endpoint returns a category object containing its identifying information and an array of associated products.

The response structure is:

```json
{
  "category_id": 1,
  "category_name": "Electronics",
  "products": [
    {
      "product_id": 1,
      "product_name": "Example Product",
      "price": "99.99",
      "stock_quantity": 10,
      "is_active": true
    }
  ]
}
```

The values above illustrate the response structure; actual values depend on the database.

If a category exists but has no products, the endpoint should return an empty `products` array.

### 10.5 Migration Requirements

The Prisma implementation should preserve:

- Existing endpoint paths and HTTP methods.
- Existing response structures and field naming conventions.
- Existing HTTP status codes.
- Existing validation rules and error messages.
- The distinction between a nonexistent category and a category with no products.
- Appropriate forwarding of unexpected errors to Express error-handling middleware.

Database access will be implemented using Prisma Client rather than direct PostgreSQL queries.

### 10.6 Implementation Status

**Categories API**

- `GET /categories` — implemented and tested.
- `GET /categories/:id` — implemented and tested.
- `GET /categories/:id/products` — implemented and tested.

All three original Categories API endpoints have been implemented and tested against the established response contract.

**Products endpoints:**

- `GET /products` — implemented and tested.
- `GET /products/:id` — implemented and tested.
- `POST /products` — implemented and tested.
- `PUT /products/:id` — implemented and tested.
- `PATCH /products/:id` — implemented and tested.
- `DELETE /products/:id` — pending.

**Products API**

- `GET /products` — implemented and tested.
  - Retrieves all products.
  - Supports optional `categoryId`, `minPrice`, and `maxPrice` filters.
  - Validates query parameters and price-range business rules.
  - Preserves the original response structure and sorting behaviour.
- `GET /products/:id` — implemented and tested.
  - Validates product IDs.
  - Returns HTTP 404 for a nonexistent product.
  - Preserves the original response structure.
- `POST /products` — implemented and tested.
  - Validates required fields and supplied values.
  - Trims product names before storage.
  - Defaults `is_active` to `true` when omitted and preserves an explicit `false`.
  - Uses Prisma Client to create the product.
  - Returns HTTP 201 with the created product.
  - Handles nonexistent category references through centralized error handling.
- `PUT /products/:id` — implemented and tested.
  - Performs a full update and requires all five product fields.
  - Validates the product ID and request-body fields.
  - Trims product names and preserves explicit Boolean values.
  - Returns HTTP 404 with `"Product not found"` when the product does not exist.
  - Handles nonexistent category references through centralized error handling.
- `PATCH /products/:id` — implemented and tested.
  - Performs partial updates using Prisma Client's `update()` method.
  - Allows one or more fields to be supplied; omitted fields remain unchanged.
  - Validates each supplied field independently.
  - Trims product names and correctly preserves explicit `false` and `0` values.
  - Rejects empty update requests.
  - Returns HTTP 404 with `"Product not found"` when the product does not exist.
  - Handles nonexistent category references through centralized error handling.
- `DELETE /products/:id` — pending.

**Application and error handling**

- JSON request-body parsing — implemented.
- Request logging — implemented.
- Centralized Express error-handling middleware — implemented and tested.
- Prisma `P2002`, `P2003`, and `P2025` error mappings — implemented.
- Shared request validation middleware — pending.
- Graceful shutdown and Prisma Client disconnection — pending.

**Order functionality**

Order and OrderItem models, transaction handling, and related endpoints remain pending implementation.
