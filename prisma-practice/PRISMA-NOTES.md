# Prisma Learning Notes

This document records the concepts, implementation steps, commands, and outcomes from the practical Prisma learning exercises in this project.

---

## Day 1 - Prisma 7 Setup and First Database Operations

### 1. Learning objectives

The objectives for Day 1 were to:

- Set up Prisma 7 in a Node.js project.

- Configure Prisma to connect to a PostgreSQL database.

- Understand the Prisma schema and data models.

- Create and apply a database migration.

- Generate Prisma Client.

- Perform basic database operations using Prisma Client.

### 2. Project setup

Prisma was installed inside the separate `prisma-practice` project to keep this exercise independent of the existing Express and PostgreSQL project.

The project uses:

- Node.js

- PostgreSQL

- Prisma ORM 7

- Prisma PostgreSQL driver adapter

- `dotenv` for environment variable loading

- `tsx` for executing the generated TypeScript Prisma Client

The PostgreSQL database used for this exercise is `prisma_practice`.

The existing SQL learning database and Express project were kept separate.

### 3. Dependencies

The project uses the following packages:

| Package              | Purpose                             |
| -------------------- | ----------------------------------- |
| `prisma`             | Prisma CLI and development tooling  |
| `@prisma/client`     | Prisma Client functionality         |
| `@prisma/adapter-pg` | PostgreSQL driver adapter           |
| `pg`                 | PostgreSQL Node.js driver           |
| `dotenv`             | Loads environment variables         |
| `tsx`                | Executes TypeScript-compatible code |

Prisma CLI and `tsx` are development dependencies.

### 4. Prisma configuration

The project uses `prisma.config.ts` to configure the Prisma schema location, migration directory, and database connection URL.

The database connection string is stored in `.env` and is not committed to GitHub.

An `.env.example` file is used to document the required environment variable without exposing database credentials.

### 5. Defining the Author model

The first Prisma model created was `Author`.

```prisma

model Author {

  id    Int    @id @default(autoincrement())

  name  String

  email String @unique

}

```

Key concepts:

- `model Author` defines a database model.

- `id` is the primary key.

- `@id` identifies the primary key field.

- `@default(autoincrement())` allows the database to generate sequential IDs.

- `String` defines a string field.

- `@unique` ensures that an email address cannot be duplicated.

The model was defined in `prisma/schema.prisma`.

### 6. Database migration

The initial migration was created and applied using:

```powershell

npx prisma migrate dev --name init

```

This command created a migration directory and applied the migration to the `prisma_practice` database.

The generated SQL created:

- The `Author` table.

- An integer primary key with automatic ID generation.

- Required `name` and `email` columns.

- A unique index on the email field.

The migration is stored in:

`prisma/migrations/20261210211322_init/`

Migration files are version-controlled so that database structure changes can be tracked and reproduced.

### 7. Generating Prisma Client

Prisma Client was generated using:

```powershell

npx prisma generate

```

The generated client was placed in:

`generated/prisma/`

The project uses the `prisma-client` generator, which produces TypeScript files, including `client.ts`.

Generated client files are excluded from Git because they can be regenerated from the Prisma schema.

### 8. First database operations

A script was created at:

`scripts/author.js`

The script performs the following operations:

1. Loads environment variables.

2. Creates a PostgreSQL adapter using the database connection string.

3. Instantiates Prisma Client with the adapter.

4. Creates an author record.

5. Retrieves all author records.

6. Prints the results.

7. Handles errors and disconnects Prisma Client.

The main Prisma operations used were:

```javascript
await prisma.author.create({
  data: {
    name: "Ada Lovelace",

    email: "ada.lovelace@example.com",
  },
});

const authors = await prisma.author.findMany();
```

`create()` inserts a new record, while `findMany()` retrieves records matching the query criteria. With no filters supplied, it retrieves all authors.

### 9. Running the script

The script was executed from the `prisma-practice` directory using:

```powershell

npx tsx .\scripts\author.js

```

`tsx` was required because the generated Prisma Client uses TypeScript and the script imports `client.ts`.

The first execution attempt exposed an incorrect import path that referenced `client.js`. Inspection of the generated output showed that the actual entry point was `client.ts`.

The import was corrected, and `tsx` was installed as a development dependency.

### 10. Successful result

The script executed successfully and returned:

```text

Created author: {

  id: 1,

  name: 'Ada Lovelace',

  email: 'ada.lovelace@example.com'

}



All authors: [

  {

    id: 1,

    name: 'Ada Lovelace',

    email: 'ada.lovelace@example.com'

  }

]

```

This confirmed that:

- Prisma Client was successfully initialized.

- The PostgreSQL adapter connected to the database.

- The author record was inserted successfully.

- PostgreSQL generated the author's ID.

- Prisma Client retrieved the inserted record.

### 11. Important observations

**Unique email constraint**

The `email` field is marked `@unique`. Attempting to create another author with the same email will result in a unique-constraint error.

**Generated Prisma Client**

The generated client is derived from the Prisma schema. If the schema changes, the client should be regenerated.

**Database migrations**

Migrations provide a version-controlled record of database structure changes. They should be committed alongside the corresponding schema changes.

**Environment security**

Actual database credentials belong in `.env`, not in source control. The example configuration can be shared without exposing secrets.

### 12. Day 1 outcome

Day 1 successfully established the Prisma 7 development environment, created the initial Author model, applied the first database migration, generated Prisma Client, and completed the first create-and-read database operations.

The implementation was committed and merged into the repository's `main` branch. This learning record was added as a separate documentation update.

---

**End of Day 1 notes**

---

## Day 2 - Prisma Models, Field Types and Attributes

### 1. Learning objectives

The objectives for Day 2 were to:

- Understand Prisma scalar field types: `String`, `Int`, `Boolean`, `DateTime`, and `Decimal`.
- Understand optional fields using `?`.
- Use Prisma field attributes such as `@id`, `@default`, `@unique`, `@updatedAt`, and `@map`.
- Understand model-level mapping with `@@map`.
- Create a `Book` model.
- Apply a database migration and inspect the generated SQL.
- Create and update records using Prisma Studio and Prisma Client.

### 2. Adding the Book model

The existing `Author` model was retained. A new `Book` model was added to `prisma/schema.prisma`.

```prisma
model Book {
  id          Int      @id @default(autoincrement())
  title       String
  isbn        String   @unique
  price       Decimal
  stock       Int      @default(0)
  publishedAt DateTime? @map("published_at")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")

  @@map("books")
}
```

### 3. Understanding the fields and attributes

| Field or attribute          | Purpose                                                                  |
| --------------------------- | ------------------------------------------------------------------------ |
| `Int`                       | Stores integer values.                                                   |
| `String`                    | Stores text.                                                             |
| `Decimal`                   | Stores decimal numbers.                                                  |
| `DateTime`                  | Stores date and time values.                                             |
| `Boolean`                   | Represents true or false values.                                         |
| `?`                         | Makes a field optional, allowing `NULL` in the database.                 |
| `@id`                       | Identifies a primary key.                                                |
| `@default(autoincrement())` | Generates sequential IDs.                                                |
| `@unique`                   | Prevents duplicate ISBN values.                                          |
| `@default(0)`               | Sets the initial stock value to zero.                                    |
| `@default(now())`           | Sets the creation timestamp automatically.                               |
| `@updatedAt`                | Automatically updates the timestamp when Prisma Client updates a record. |
| `@map`                      | Maps a Prisma field to a database column name.                           |
| `@@map`                     | Maps a Prisma model to a database table name.                            |

The `publishedAt` field is optional. This means a book can exist without a publication date.

The Prisma field names use camelCase, while the database columns use snake_case. For example, `publishedAt` maps to `published_at`.

The model itself is mapped to the database table `books`.

### 4. Validating the schema

The schema was validated using:

```powershell
npx prisma validate
```

The command completed successfully:

```text
The schema at prisma\schema.prisma is valid
```

### 5. Creating and applying the migration

The migration was created using:

```powershell
npx prisma migrate dev --name add-book-model
```

The migration was successfully applied to the separate `prisma_practice` PostgreSQL database.

The migration directory is:

`prisma/migrations/20261215091947_add_book_model/`

The generated SQL included:

```sql
CREATE TABLE "books" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "isbn" TEXT NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "books_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "books_isbn_key" ON "books"("isbn");
```

### 6. Comparing the Prisma schema with generated SQL

Inspecting the generated migration helped connect Prisma's schema definitions to PostgreSQL database structures.

Important observations:

- `autoincrement()` generated a `SERIAL` column.
- `String` generated `TEXT` columns.
- `Decimal` generated `DECIMAL(65,30)`.
- `Int` generated `INTEGER`.
- `DateTime` generated `TIMESTAMP(3)`.
- The optional `publishedAt` field became a nullable database column.
- `@default(0)` generated `DEFAULT 0`.
- `@default(now())` generated `DEFAULT CURRENT_TIMESTAMP`.
- `@unique` generated a separate unique index.
- `@map` and `@@map` produced the snake_case column names and `books` table name.

One important distinction is that `updated_at` was created as a required timestamp without a database default or trigger. Prisma's `@updatedAt` behaviour is managed by Prisma Client.

### 7. Generating Prisma Client

After adding the Book model, Prisma Client was regenerated:

```powershell
npx prisma generate
```

The command successfully generated Prisma Client 7.10.1 in:

`generated/prisma/`

This ensured the generated client included the new Book model and its operations.

### 8. Creating records in Prisma Studio

Prisma Studio was opened to inspect the database models and create two book records.

The following records were created:

| Field          | Book 1            | Book 2                   |
| -------------- | ----------------- | ------------------------ |
| Title          | Clean Code        | The Pragmatic Programmer |
| ISBN           | Entered in Studio | Entered in Studio        |
| Price          | 35.99             | 42.50                    |
| Stock          | 11                | 6                        |
| Published date | 2008-08-01        | NULL                     |

The database also generated the `id`, `created_at`, and `updated_at` values.

The second book demonstrated that the optional `publishedAt` field can be left empty.

### 9. Investigating the updatedAt timestamp

During the initial inspection in Prisma Studio, both records displayed an unexpected `updated_at` value:

`1970-01-01T00:00:00.000Z`

This prompted an investigation into how Prisma handles the `@updatedAt` attribute.

A diagnostic script was created:

`scripts/check-updated-at.js`

The first execution failed with:

```text
Cannot read properties of undefined (reading 'findUnique')
```

The generated Prisma Client did not yet expose the new Book model. Running `npx prisma generate` regenerated the client, after which the script executed successfully.

The initial diagnostic updated the two books and retrieved their timestamps. The first timestamp changed from the unexpected epoch value to a current timestamp. The exact root cause of the initial epoch value was not established.

#### Improving the diagnostic script

The script was subsequently improved to:

- Retrieve the first two books dynamically using `findMany()`, rather than relying on fixed record IDs.
- Check that at least two books exist before proceeding.
- Use `Promise.all()` to perform the independent updates concurrently.
- Preserve each book's existing stock quantity while testing the timestamp behaviour.
- Display the timestamps before and after each update.
- SonarQube also recommended top-level `await` instead of a promise chain. The script was updated to use top-level `await` with `try/catch/finally`, ensuring Prisma disconnects after execution.

SonarQube initially reported an `await` inside a loop. Replacing the sequential update loop with `Promise.all()` resolved this warning. The final display loop uses `forEach()` to pair each book with its corresponding update result.

The final execution produced:

```text
Book: Clean Code (ID: 1)
Before update: 2026-12-15T10:30:04.788Z
After update: 2026-12-15T12:49:24.776Z

Book: The Pragmatic Programmer (ID: 2)
Before update: 2026-12-15T10:30:04.795Z
After update: 2026-12-15T12:49:24.778Z
```

Both timestamps advanced, confirming that Prisma Client applies `@updatedAt` when records are updated.

The initial timestamp behaviour was observed and investigated, although its exact root cause was not established.

### 10. What I learned

- Prisma models describe the structure of database records.
- Scalar types determine the kind of values a field can hold.
- Optional fields allow records to exist without certain values.
- Field attributes define constraints, defaults, and automatic behaviour.
- `@map` and `@@map` allow Prisma naming conventions to differ from database naming conventions.
- Prisma migrations translate schema changes into SQL and apply them to the database.
- Generated Prisma Client must be kept in sync with schema changes.
- `@updatedAt` is managed by Prisma Client rather than a PostgreSQL trigger.

### 11. One thing that surprised me or went wrong

The unexpected `1970-01-01` timestamps in Prisma Studio were the main surprise.

The diagnostic script also initially failed because the generated Prisma Client did not yet include the newly added Book model.

I regenerated Prisma Client, reran the script, updated both records, and confirmed the corrected timestamps in Prisma Studio.

This reinforced the importance of regenerating Prisma Client after schema changes and verifying database behaviour through actual operations.

- SonarQube flagged the initial sequential update loop because it contained await inside a loop.
- Replacing the loop with `Promise.all()` allowed independent updates to run concurrently and resolved the warning.
- SonarQube also flagged the promise chain used for script execution. Replacing it with top-level `await` and `try/catch/finally` improved readability while preserving error handling and database cleanup.

### 12. Day 2 outcome

Day 2 successfully introduced the Book model with the required field types, optional publication date, unique ISBN, default stock, creation timestamp, update timestamp, and database naming mappings.

The schema was validated, the migration was applied successfully, the generated SQL was inspected, and two book records were created and updated.

The practical exercise demonstrated how Prisma schema definitions translate into PostgreSQL structures and how Prisma Client interacts with those records.

---

**End of Day 2 notes**
