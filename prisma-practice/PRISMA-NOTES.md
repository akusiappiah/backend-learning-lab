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
Before update: 2026-12-15T13:57:14.209Z
After update: 2026-12-15T14:31:22.709Z

Book: The Pragmatic Programmer (ID: 2)
Before update: 2026-12-15T13:57:14.211Z
After update: 2026-12-15T14:31:22.712Z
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

---

## Day 3 - Prisma Relations: One-to-Many and Many-to-Many

### 1. Learning objectives

The objectives for Day 3 were to:

- Understand how Prisma represents relationships between models.
- Distinguish relation fields from scalar fields and physical database columns.
- Implement a one-to-many relationship between Author and Book.
- Implement a many-to-many relationship between Book and Genre.
- Understand foreign keys and Prisma's implicit many-to-many join table.
- Apply and inspect migrations that create the relationships.
- Understand the referential actions `Restrict`, `SetNull`, and `Cascade`.
- Verify the relationships using Prisma Studio, Prisma Client scripts, and PostgreSQL metadata.

### 2. The final Prisma schema

The Day 3 schema contains three models: Author, Book, and Genre.

```prisma
model Author {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
  books Book[]
}

model Book {
  id          Int       @id @default(autoincrement())
  title       String
  isbn        String    @unique
  price       Decimal
  stock       Int       @default(0)
  publishedAt DateTime? @map("published_at")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  authorId    Int       @map("author_id")
  author      Author    @relation(fields: [authorId], references: [id], onDelete: Restrict)
  genres      Genre[]

  @@map("books")
}

model Genre {
  id    Int    @id @default(autoincrement())
  name  String @unique
  books Book[]
}
```

The existing Author and Book fields were retained. Day 3 added the relationship fields, the Book foreign-key scalar field, and the Genre model.

### 3. Understanding the Author–Book one-to-many relationship

One Author can have many Books. Each Book in this implementation must belong to one Author.

The relationship is represented on both sides:

```prisma
model Author {
  // existing scalar fields
  books Book[]
}

model Book {
  // existing scalar fields
  authorId Int    @map("author_id")
  author   Author @relation(fields: [authorId], references: [id], onDelete: Restrict)
}
```

The relationship is one-to-many from Author to Book:

- One Author can be related to several Book records.
- Each Book has one Author.
- The foreign key is stored on the many side, in the Book table.

#### 3.1 Scalar field versus relation field

These two Book fields have different jobs:

| Prisma field    | Kind           | Purpose                                                      |
| --------------- | -------------- | ------------------------------------------------------------ |
| `authorId Int`  | Scalar field   | Stores the Author ID in the Book record.                     |
| `author Author` | Relation field | Allows Prisma Client to work with the related Author record. |

The scalar field `authorId` is mapped to the physical PostgreSQL column `author_id`.

The relation field `author` is part of Prisma's model and client API. It is not an additional physical column in the `books` table.

On the Author side, `books Book[]` is also a relation field. It represents the collection of related books and does not create a separate column in the Author table.

#### 3.2 Understanding the @relation attribute

```prisma
author Author @relation(
  fields: [authorId],
  references: [id],
  onDelete: Restrict
)
```

- `fields: [authorId]` identifies the scalar field that stores the foreign key.
- `references: [id]` identifies the primary-key field in Author that the foreign key references.
- `onDelete: Restrict` specifies what should happen if someone attempts to delete an Author that still has related Books.

The physical relationship is:

```text
Author.id  (primary key)
    ^
    |
books.author_id  (foreign key)
```

The database foreign key prevents a Book from referring to an Author ID that does not exist.

### 4. Choosing the Author–Book deletion rule

The final relationship uses:

```prisma
onDelete: Restrict
```

This was chosen because a Book should not silently lose its required Author relationship when that Author is deleted.

With `Restrict`, PostgreSQL prevents deletion of an Author while Books still reference that Author. The related Books must first be reassigned or otherwise dealt with before the Author can be deleted.

Other referential actions considered:

- `Cascade`: deleting the Author would also delete the related Books. This was not selected because deleting an author should not automatically erase the books.
- `SetNull`: deleting the Author would set the Book foreign key to NULL. This requires the foreign-key field and relation to be optional. It was used temporarily during the migration and data-backfill process, but it is not the final relationship.
- `Restrict`: prevents deletion while related Books exist. This is the final choice and preserves the required Author relationship.

### 5. Implementing the Book–Genre many-to-many relationship

A Book can have several Genres, and a Genre can be associated with several Books.

The relationship is declared on both models:

```prisma
model Book {
  // other fields
  genres Genre[]
}

model Genre {
  id    Int    @id @default(autoincrement())
  name  String @unique
  books Book[]
}
```

Both sides use list relation fields. Neither model needs a manually declared foreign-key scalar field for this implicit many-to-many relationship.

Prisma Migrate creates a separate join table in PostgreSQL. In this project, its generated name is:

`_BookToGenre`

The join table connects Book IDs to Genre IDs. It contains:

- Column `A`: references `books.id`.
- Column `B`: references `Genre.id`.
- A composite primary key on `(A, B)`, which prevents the same Book–Genre pair from being inserted twice.
- An index on `B`, supporting lookups from the Genre side.

Each row represents one association between one Book and one Genre. A Book associated with two Genres has two join-table rows. The same Genre can appear in rows for different Books.

The join table stores the relationship; it does not duplicate the Book or Genre records.

### 6. Migration history and the required foreign key

Adding a required `authorId` column immediately was not possible because two Book records already existed. PostgreSQL could not populate a new NOT NULL foreign-key column for those existing rows automatically.

The first create-only migration attempt therefore exposed an existing-data problem. An attempted migration failed with PostgreSQL error 23502 because existing rows could not satisfy the NOT NULL requirement.

The failed migration was inspected. The database checks confirmed that the attempted changes had not created the new relationship objects. The failed migration was then marked rolled back using:

```powershell
npx prisma migrate resolve --rolled-back "20261215161940_add_author_book_genre_relations"
```

To preserve the existing books, the relationship was introduced in stages:

1. Add the `author_id` column as nullable and create the Author foreign key with `SetNull`.
2. Create the Genre table and the implicit `_BookToGenre` join table, including their foreign keys and indexes.
3. Apply the migration successfully.
4. Assign the two existing Books to the existing Author record.
5. Change the Prisma schema so `authorId` and `author` are required and the deletion rule is `Restrict`.
6. Create and apply a second migration to make `author_id` NOT NULL and replace the foreign-key deletion rule.

The two migration directories are:

- `20261215161940_add_author_book_genre_relations`
- `20261215164344_require_book_author`

The second migration's important SQL was:

```sql
ALTER TABLE "books" DROP CONSTRAINT "books_author_id_fkey";

ALTER TABLE "books"
ALTER COLUMN "author_id" SET NOT NULL;

ALTER TABLE "books"
ADD CONSTRAINT "books_author_id_fkey"
FOREIGN KEY ("author_id") REFERENCES "Author"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
```

This staged approach allowed the existing data to be preserved while the final schema still required every Book to have an Author.

### 7. Final relationship SQL structure

The relevant physical database objects are:

| Database object   | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `Author.id`       | Primary key on Author.                        |
| `books.author_id` | Required foreign key referencing `Author.id`. |
| `Genre.id`        | Primary key on Genre.                         |
| `_BookToGenre.A`  | Foreign key referencing `books.id`.           |
| `_BookToGenre.B`  | Foreign key referencing `Genre.id`.           |

The final deletion behaviour verified in PostgreSQL was:

- `books.author_id -> Author.id`: RESTRICT.
- `_BookToGenre.A -> books.id`: CASCADE.
- `_BookToGenre.B -> Genre.id`: CASCADE.

The two CASCADE rules on the join table remove association rows when a related Book or Genre is deleted. They do not mean that deleting a Book deletes its Genre, or deleting a Genre deletes its Books.

### 8. Assigning the existing Books to an Author

The existing Author record was:

|  ID | Name         | Email                    |
| --: | ------------ | ------------------------ |
|   1 | Ada Lovelace | ada.lovelace@example.com |

The two existing Books were assigned to Author ID 1 using:

`scripts/assign-books-to-author.js`

The script finds the Author, updates Books whose `authorId` is still NULL, retrieves the Books with their related Author, and disconnects Prisma Client when finished.

Successful result:

```text
Assigned 2 book(s) to Ada Lovelace.

Books and their authors:
ID 1  Clean Code                 authorId 1  author Ada Lovelace
ID 2  The Pragmatic Programmer   authorId 1  author Ada Lovelace
```

After the backfill, the required-field migration was applied successfully.

### 9. Creating and relating Genre records

Three Genre records were created through Prisma Studio:

| Genre ID | Genre name           |
| -------: | -------------------- |
|        1 | Programming          |
|        2 | Software Engineering |
|        3 | Personal Development |

The final Book–Genre associations in `_BookToGenre` were:

| A (Book ID) | B (Genre ID) | Relationship                                    |
| ----------: | -----------: | ----------------------------------------------- |
|           1 |            1 | Clean Code → Programming                        |
|           1 |            2 | Clean Code → Software Engineering               |
|           2 |            1 | The Pragmatic Programmer → Programming          |
|           2 |            3 | The Pragmatic Programmer → Personal Development |

Programming is associated with both Books. This demonstrates the many-to-many relationship: one Genre can relate to multiple Books, while each Book can also relate to multiple Genres.

### 10. Verifying relationships with Prisma Client

The Author–Book relationship was verified using:

`scripts/check-book-authors.js`

The important query is:

```javascript
const books = await prisma.book.findMany({
  orderBy: { id: "asc" },
  include: {
    author: true,
  },
});
```

The `include: { author: true }` option tells Prisma Client to return each Book together with its related Author.

The Book–Genre relationship was verified using:

`scripts/check-book-genres.js`

The important query is:

```javascript
const books = await prisma.book.findMany({
  orderBy: { id: "asc" },
  include: {
    genres: true,
  },
});
```

The `include: { genres: true }` option tells Prisma Client to return each Book together with its related Genre records.

The scripts use `try/catch/finally` so errors are reported and Prisma Client is disconnected in the `finally` block.

Successful Genre verification:

```text
Books and their related genres:
1  Clean Code                 Programming, Software Engineering
2  The Pragmatic Programmer   Programming, Personal Development
```

### 11. Understanding Prisma Studio and the generated join table

Prisma Studio was used to inspect the models and create the Genre records and associations.

The implicit many-to-many relationship is represented physically by `_BookToGenre`. It may be easier to understand the underlying mapping by inspecting this join table directly rather than expecting a separate foreign-key column on Book or Genre.

The relation fields `author`, `books`, and `genres` are Prisma-level navigation fields. They are not additional scalar columns in the corresponding model tables. The scalar field `authorId`, by contrast, maps to the physical `author_id` column.

Prisma Client can retrieve related records through `include`, even though the relation fields themselves are not physical columns.

### 12. Prisma Studio versus Prisma Client

This exercise showed two complementary ways to work with the data:

- Prisma Studio provides a graphical interface for inspecting and editing records and relationships.
- Prisma Client provides the programmatic interface used by application code.

Studio helped create and inspect the Genre records and join-table associations. The verification scripts then queried those relationships through Prisma Client and printed the related records.

### 13. What I learned

- A one-to-many relationship is represented by a foreign key on the many side.
- In this example, `books.author_id` stores the Author ID.
- A scalar field such as `authorId` stores a database value; a relation field such as `author` lets Prisma Client navigate to the related record.
- The inverse relation field `Author.books` represents the collection of related Books and does not create another foreign key.
- An implicit many-to-many relation can be declared with list relation fields on both models.
- Prisma creates and manages the implicit join table, which in this project is `_BookToGenre`.
- The join table's A and B columns connect Book and Genre IDs.
- `include` allows Prisma Client to return related records.
- Referential actions determine what the database does when a referenced record is deleted.
- A migration that adds a required foreign key to a table with existing rows may need a staged data migration.
- Prisma Studio, Prisma Client, migration SQL, and PostgreSQL metadata provide complementary ways to inspect and verify relationships.

### 14. One thing that surprised me or went wrong

The main challenge was adding a required Author foreign key after Book records already existed. PostgreSQL rejected the first attempt because the existing rows had no value for the new NOT NULL column.

The failed migration had to be inspected and safely marked as rolled back. The relationship was then introduced with a nullable foreign key, the existing Books were assigned to Ada Lovelace, and a second migration made the foreign key required and changed the deletion rule to `Restrict`.

Another point that initially caused confusion was the implicit many-to-many join table. The Book–Genre relationship is not stored as a Genre ID column in Book or a Book ID column in Genre. Prisma created the separate `_BookToGenre` table to store each association.

The relation fields visible in the Prisma schema are not all physical database columns. Understanding the difference between relation fields, scalar foreign-key fields, and join-table rows made the database structure much clearer.

### 15. Day 3 outcome

Day 3 successfully implemented and verified:

- A required one-to-many Author–Book relationship.
- A many-to-many Book–Genre relationship using Prisma's implicit join table.
- A required `books.author_id` foreign key with `ON DELETE RESTRICT`.
- Cascading foreign keys from the implicit join table to Book and Genre.
- Existing Book records assigned to Ada Lovelace.
- Three Genre records and four Book–Genre associations.
- Prisma Client scripts that retrieve and display related Authors and Genres.

The final schema was validated, both migrations were applied successfully, and the database was confirmed to be in sync with the schema.

---

**End of Day 3 notes**

---

# Day 4 — Prisma Client CRUD Operations

## 1. Learning objectives

The goal of Day 4 was to understand how Prisma Client performs Create, Read, Update and Delete (CRUD) operations against the PostgreSQL database.

The assignment required implementing each of these Prisma Client methods at least once in `scripts/crud.js`:

- `create()`
- `createMany()`
- `findUnique()`
- `findFirst()`
- `findMany()`
- `update()`
- `updateMany()`
- `upsert()`
- `delete()`
- `deleteMany()`

The exercise also required attempting to update a Book record that does not exist and documenting the resulting error.

## 2. Prisma Client setup

The script uses the generated Prisma Client and PostgreSQL driver adapter configured for this project.

```js
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });
```

The operations are placed inside an asynchronous `main()` function. The client is disconnected in the `finally` block to close the database connection after execution.

## 3. CRUD methods practised

| Method         | Purpose                                                        | Observed result                                                         |
| -------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `create()`     | Creates one Book record.                                       | Returned the newly created Book.                                        |
| `createMany()` | Creates multiple Book records in one operation.                | Returned `{ count: 2 }`.                                                |
| `findUnique()` | Finds a record using a unique field.                           | Returned the matching Book; returned `null` when ID 3 had been deleted. |
| `findFirst()`  | Returns the first record matching a condition.                 | Returned a Book with stock greater than 5.                              |
| `findMany()`   | Returns all records matching a condition.                      | Returned all Books with stock greater than 5.                           |
| `update()`     | Updates one record identified by a unique field.               | Returned the updated Book.                                              |
| `updateMany()` | Updates all records matching a condition.                      | Returned `{ count: 2 }`.                                                |
| `upsert()`     | Updates an existing record or creates it if it does not exist. | Updated the existing test Book rather than creating another one.        |
| `delete()`     | Deletes one record identified by a unique field.               | Returned the deleted Book.                                              |
| `deleteMany()` | Deletes all records matching a condition.                      | Returned `{ count: 2 }`.                                                |

## 4. Important differences observed

### `findUnique()` versus `update()`

When `findUnique()` cannot find a matching record, Prisma returns `null`. This is a normal query result and does not throw an error.

An `update()` operation is different. Prisma expects the target record to exist. If it does not, the operation fails with a known request error.

### `update()` versus `updateMany()`

- `update()` targets one record using a unique field and returns the updated record.
- `updateMany()` can affect several records and returns a count of affected rows.

### `delete()` versus `deleteMany()`

- `delete()` removes one record and returns the deleted record.
- `deleteMany()` removes all records matching the supplied filter and returns the number deleted.

### `upsert()`

`upsert()` combines update and create behaviour:

- If the record exists, Prisma executes the `update` branch.
- If the record does not exist, Prisma executes the `create` branch.

In our exercise, the Book with ISBN `DAY4-CREATE-001` already existed, so the update branch was executed.

## 5. Filters and test data

We used Prisma's `where` conditions to target records.

For example:

```js
where: {
  stock: {
    gt: 5,
  },
}
```

The `gt` operator means _greater than_. Therefore, the query returned Books whose stock quantity was greater than 5.

For the multiple-record update and deletion exercises, we used ISBN values beginning with `DAY4-MANY-` to identify only the test records.

This kept the exercises separate from the original Books in the database.

## 6. Unique constraint error: P2002

During the `create()` exercise, rerunning the same creation operation produced a unique constraint error because the ISBN `DAY4-CREATE-001` had already been inserted.

Prisma reported error code `P2002`.

This demonstrated that the database's unique constraint on the Book ISBN field is enforced when using Prisma Client.

It also highlighted an important practical point: a script that creates records with fixed unique values cannot be rerun unchanged unless it accounts for existing records.

## 7. Sequence gaps

The records created through `createMany()` received IDs 5 and 6, even though ID 4 had not been used by a successfully created Book.

This happened because PostgreSQL sequences can advance when an insert attempt fails. Sequence values are not automatically reused.

Consequently, gaps in auto-incrementing IDs are normal and do not indicate missing or corrupted records.

## 8. Missing-record update exercise: P2025

The assignment required attempting to update a Book that did not exist.

We used:

```js
const missingBookUpdate = await prisma.book.update({
  where: {
    id: 9999,
  },
  data: {
    stock: 10,
  },
});
```

The database had no Book with ID `9999`.

Prisma returned the following error:

```text
PrismaClientKnownRequestError

An operation failed because it depends on one or more records
that were required but not found. No record was found for an update.

code: 'P2025'

meta: {
  modelName: 'Book',
  operation: 'an update'
}

clientVersion: '7.10.1'
```

**Meaning of P2025:** Prisma could not complete the operation because a required record was not found.

This is different from `findUnique()`, which simply returns `null` when no matching record exists.

## 9. One thing that surprised me or went wrong

A few things did not behave exactly as I initially expected:

1. **Duplicate ISBN when rerunning `create()`:** I initially expected the script to run again without problems. However, because the ISBN was unique and the first execution had already inserted the Book, the next execution produced P2002. This helped me understand that scripts which insert records with fixed unique values need a cleanup or duplicate-handling strategy.

2. **Unexpected gaps in Book IDs:** The two records created through `createMany()` received IDs 5 and 6, even though there was no Book with ID 4. I learned that PostgreSQL sequences can advance even when an insert attempt fails, and that auto-incrementing IDs are not guaranteed to be consecutive.

3. **Different behaviour when a record is missing:** I was initially comparing `findUnique()` and `update()` as if they would behave similarly. Instead, `findUnique()` returned `null`, while `update()` threw P2025 because the requested record did not exist. This clarified the difference between a read operation and an update operation that requires an existing record.

4. **An earlier operation stopped the rest of the script:** After deleting the test Book with ID 3, I ran the script while the `update()` operation targeting ID 3 was still active. The update failed with P2025, so execution stopped before reaching the later `deleteMany()` operation. I learned that an unhandled error in an asynchronous sequence prevents subsequent statements from running.

These experiences taught me to pay attention to the state of the database, the order of operations in a script, and how Prisma reports different failure conditions.

## 10. Database cleanup and final state

The temporary Day 4 test records were removed using `delete()` and `deleteMany()`.

After cleanup, the original two Books remained:

|  ID | Title                    | ISBN          | Price | Stock |
| --: | ------------------------ | ------------- | ----: | ----: |
|   1 | Clean Code               | 9780132350884 | 35.99 |    11 |
|   2 | The Pragmatic Programmer | 9780135957059 | 42.50 |     6 |

The original Author and Genre relationships were preserved.

## 11. Day 4 completion notes

The practical exercises demonstrated all ten required Prisma Client CRUD methods and the behaviour of Prisma when a requested record does not exist.

Key lessons:

1. Prisma Client methods provide a structured way to interact with database records without writing SQL for ordinary CRUD operations.
2. Unique constraints are still enforced by the underlying database.
3. `findUnique()` returns `null` when no record matches, whereas `update()` throws P2025 when its target does not exist.
4. Bulk operations such as `createMany()`, `updateMany()` and `deleteMany()` return a count rather than individual records.
5. `upsert()` handles both the update and create cases.
6. PostgreSQL sequence gaps are normal.
7. Temporary test records should be clearly identifiable and cleaned up after practical exercises.

**Implementation status:** All ten required Prisma Client CRUD methods have now been consolidated into `scripts/crud.js` and successfully executed in one run. The script uses identifiable `DAY4-` test records, handles the expected P2025 error, and cleans up its temporary records.

### Final consolidated script verification

The final script was executed using:

```powershell
npx tsx .\scripts\crud.js
```

All ten required methods executed successfully:

- `create()` and `createMany()` created the test Books.
- `findUnique()`, `findFirst()` and `findMany()` retrieved matching records.
- `update()`, `updateMany()` and `upsert()` updated the test records.
- `delete()` and `deleteMany()` removed the test records.

The missing-record update produced the expected P2025 error. The error was caught, allowing the script to continue.

The final database check confirmed that only the two original Books remained:

|  ID | Title                    | Price | Stock |
| --: | ------------------------ | ----: | ----: |
|   1 | Clean Code               | 35.99 |    11 |
|   2 | The Pragmatic Programmer | 42.50 |     6 |

No temporary Day 4 Books remained, and the original records were preserved.

**End of Day 4 notes**

# Day 5 – Prisma Querying

============================

## 1. Objective

Day 5 focused on retrieving, filtering, sorting, grouping and summarising records using Prisma Client.

The practical exercises used the existing Book and Author models and records. No database schema changes or modifications to the original records were required.

## 2. Selecting Specific Fields with `select`

The `select` option allows Prisma to return only the fields required from a record.

The exercise retrieved the following fields from each book:

- `id`
- `title`
- `price`

Other fields were excluded from the returned objects.

**Key lesson:** Use `select` when an application needs only specific fields rather than the complete record.

## 3. Retrieving Related Records with `include`

The `include` option was used to retrieve books together with their related authors.

The query used:

```javascript
include: {
  author: true,
}
```

The results showed both books and their related author, Ada Lovelace.

**Key lesson:** `include` retrieves related records alongside the normal scalar fields of the queried model.

## 4. Filtering Records

Several Prisma filtering operators were practised.

### Numerical comparison operators

| Operator | Meaning                  |
| -------- | ------------------------ |
| `gt`     | Greater than             |
| `gte`    | Greater than or equal to |
| `lt`     | Less than                |
| `lte`    | Less than or equal to    |

An inclusive price range was tested using `gte: 30` and `lte: 40`. Clean Code, priced at 35.99, matched the conditions.

### Combining conditions

- `AND`: All specified conditions must be satisfied.
- `OR`: At least one specified condition must be satisfied.
- `NOT`: Excludes records that satisfy the specified condition.

The exercises tested combinations of price and stock conditions.

### Text filtering

The following operators were practised:

- `contains`: Finds text within a field.
- `startsWith`: Finds values beginning with specified text.
- `endsWith`: Finds values ending with specified text.

Case-insensitive text filtering was also demonstrated using:

```javascript
mode: "insensitive";
```

This allowed the search for `"code"` to match the title `"Clean Code"`.

## 5. Sorting with `orderBy`

The `orderBy` option was used to sort books by price in both directions:

- `asc`: Ascending order.
- `desc`: Descending order.

Multiple-field sorting was also practised by sorting stock in descending order and price in ascending order.

**Key lesson:** Prisma supports sorting by one or multiple fields.

## 6. Pagination with `skip` and `take`

Pagination was demonstrated by retrieving one book at a time.

| Page        | `skip` | `take` |
| ----------- | -----: | -----: |
| First page  |      0 |      1 |
| Second page |      1 |      1 |

The queries used `orderBy: { id: "asc" }` to maintain a consistent order.

**Key lesson:**

- `skip` specifies how many records to skip.
- `take` specifies how many records to retrieve.

## 7. Counting Records with `count()`

The `count()` method was used in two ways:

1. Count all books in the database.
2. Count books with stock greater than 5.

Both queries returned 2.

**Key lesson:** `count()` returns a numerical count rather than an array of records.

## 8. Calculations with `aggregate()`

The `aggregate()` method was used to calculate summary statistics across all books.

The exercise demonstrated:

- `_count`: Count records.
- `_avg`: Calculate average values.
- `_sum`: Calculate totals.
- `_min`: Find the minimum value.
- `_max`: Find the maximum value.

### Verified results

| Calculation     | Result |
| --------------- | -----: |
| Number of books |      2 |
| Average price   | 39.245 |
| Average stock   |    8.5 |
| Total stock     |     17 |
| Minimum price   |  35.99 |
| Maximum price   |  42.50 |

**Key lesson:** `aggregate()` calculates summary values across the matching records.

## 9. Grouping Records with `groupBy()`

The `groupBy()` method was used to group books by `authorId`.

The query calculated:

- Number of books per author.
- Average book price per author.
- Total stock per author.

The result showed one group:

| Author ID | Book count | Average price | Total stock |
| --------- | ---------: | ------------: | ----------: |
| 1         |          2 |        39.245 |          17 |

Both books currently belong to Author ID 1, so only one group was returned.

**Key lesson:** `groupBy()` produces separate summaries for each group, unlike `aggregate()`, which produces an overall summary.

## 10. Practical Implementation

All exercises were implemented in:

`prisma-practice/scripts/queries.js`

The script uses the existing Prisma Client and PostgreSQL adapter configuration.

To run the exercises:

```bash
npx tsx ./scripts/queries.js
```

## 11. Testing and Verification

The Day 5 script executed successfully without errors.

The output confirmed that:

- Selected fields were returned correctly.
- Related authors were retrieved successfully.
- Numerical and text filters returned the expected records.
- Ascending and descending sorting worked correctly.
- Pagination returned the correct records.
- Counting and aggregate calculations produced the expected results.
- Grouping by author produced the expected summary.

All exercises were read-only. The original two book records remained unchanged.

## 12. Key Learning Points

Day 5 demonstrated how Prisma Client can retrieve and analyse database records without writing raw SQL.

The most important distinction learned was:

- `select` controls which fields are returned.
- `include` retrieves related records.
- `where` filters records.
- `orderBy` sorts records.
- `skip` and `take` implement pagination.
- `count()` counts matching records.
- `aggregate()` calculates overall summaries.
- `groupBy()` calculates summaries for separate groups.

**End of Day 5 notes**

---

## Day 6 - Nested Writes and Transactions

### 1. Learning objectives

Day 6 focused on understanding how Prisma handles related writes and database transactions.

The topics covered were:

- Nested writes for creating or updating related records.
- The `$transaction([...])` array form for executing independent database operations together.
- Interactive transactions using `$transaction(async (tx) => { ... })`.
- Using transactions to maintain data consistency when multiple operations depend on one another.

### 2. Understanding Prisma transactions

A transaction groups database operations into one unit of work.

The main principle is:

- If all operations succeed, the transaction is committed.
- If an operation fails, the transaction is rolled back.

This prevents a partially completed operation from leaving the database in an inconsistent state.

For example, when processing a purchase involving multiple books, all stock reductions should succeed together. If one book does not have enough stock, none of the stock reductions should be saved.

### 3. Types of Prisma transactions reviewed

Three approaches were studied:

| Approach                | Purpose                                                                   |
| ----------------------- | ------------------------------------------------------------------------- |
| Nested writes           | Create or update related records through a single Prisma operation.       |
| `$transaction([...])`   | Execute independent Prisma operations as one transaction.                 |
| Interactive transaction | Run application logic and database queries within a transaction callback. |

The practical exercise used an interactive transaction because stock availability had to be checked before deciding whether to update each book.

### 4. Implementing the buyBooks function

The exercise was implemented in:

`scripts/transactions.js`

The function accepts an array of purchase items. Each item contains:

- `bookId`: the ID of the book being purchased.
- `quantity`: the number of copies requested.

Example:

```javascript
[
  { bookId: 1, quantity: 2 },
  { bookId: 2, quantity: 1 },
];
```

The `buyBooks(items)` function uses an interactive transaction:

```javascript
return prisma.$transaction(async (tx) => {
  // Check stock availability.
  // Reduce stock for each book.
  // Return the purchase result.
});
```

The transaction callback receives `tx`, which is the transaction-scoped Prisma Client used for database operations within that transaction.

### 5. Stock validation and updates

The function performs two main stages.

**Stage 1: Check stock availability**

For each requested book, the function retrieves the record using `tx.book.findUnique()`.

It then checks:

1. Whether the book exists.
2. Whether the available stock is sufficient for the requested quantity.

If a book does not exist or has insufficient stock, the function throws an error.

**Stage 2: Reduce stock**

Only after all requested books pass the stock checks does the function update their quantities.

The update uses Prisma's atomic numeric decrement operation:

```javascript
data: {
  stock: {
    decrement: item.quantity,
  },
}
```

This reduces the existing stock by the requested quantity.

### 6. Testing a successful purchase

The first test requested:

```javascript
[
  { bookId: 1, quantity: 2 },
  { bookId: 2, quantity: 1 },
];
```

The purchase completed successfully.

| Book                     | Initial stock | Purchased | Stock after purchase |
| ------------------------ | ------------: | --------: | -------------------: |
| Clean Code               |            11 |         2 |                    9 |
| The Pragmatic Programmer |             6 |         1 |                    5 |

This confirmed that the transaction committed both stock updates successfully.

### 7. Testing a failed purchase and rollback

The second test requested:

```javascript
[
  { bookId: 1, quantity: 2 },
  { bookId: 2, quantity: 100 },
];
```

The purchase failed because The Pragmatic Programmer had only 5 copies available, while 100 were requested.

The function threw an insufficient-stock error.

After the failed transaction, the stock remained:

| Book                     | Stock before failed purchase | Stock after failed purchase |
| ------------------------ | ---------------------------: | --------------------------: |
| Clean Code               |                            9 |                           9 |
| The Pragmatic Programmer |                            5 |                           5 |

This demonstrated that the transaction rolled back successfully. Even though the first book passed its stock check, no stock reduction from the failed purchase was saved.

### 8. Database restoration after testing

The successful purchase test temporarily reduced the original stock quantities.

A separate script, `scripts/restore-test-stock.js`, was used to restore the original test data after verification.

The final database stock was confirmed as:

| Book                     | Restored stock |
| ------------------------ | -------------: |
| Clean Code               |             11 |
| The Pragmatic Programmer |              6 |

The restoration script was kept separate from `transactions.js` so that the transaction exercise remained focused on demonstrating purchase processing and rollback.

### 9. One thing that surprised me or went wrong

SonarQube flagged the sequential `await` operations inside the `for...of` loops with the warning:

`Unexpected await inside a loop.`

The sequential approach was retained for this exercise because each requested book needed to be checked in a predictable order, and the stock checks were completed before any updates began.

This helped reinforce that a code-quality warning is not necessarily a runtime error. It is important to understand why a warning is raised and whether a suggested change is appropriate for the logic being implemented.

### 10. Day 6 outcome

Day 6 successfully demonstrated how Prisma interactive transactions can protect database consistency when an operation involves multiple dependent updates.

The `buyBooks(items)` function was tested with both successful and unsuccessful purchases.

The successful test committed the stock reductions, while the failed test demonstrated that Prisma rolled back the transaction and preserved the stock quantities from before the failed purchase.

The original book stock was subsequently restored and verified.

---

**End of Day 6 notes**

---

# Day 7 – Prisma Error Handling and Express Integration

## 1. Objective

Day 7 focused on integrating Prisma ORM with Express.js to build a REST API for managing books.

The exercise demonstrated how Prisma Client can be used inside Express route handlers, how incoming request data can be validated, and how database errors can be translated into appropriate HTTP responses.

## 2. Connecting Prisma to Express

Express was installed as a dependency in the `prisma-practice` project.

A shared Prisma Client instance was configured in `db.js` using the PostgreSQL driver adapter.

The file exports a reusable `prisma` instance, which is imported by `expressServer.js`.

This separates database connection configuration from the Express application and avoids creating a new Prisma Client instance for every request.

## 3. Express API implementation

The application was implemented in `expressServer.js`.

The API includes the following endpoints:

| Method | Endpoint     | Purpose                                          |
| ------ | ------------ | ------------------------------------------------ |
| GET    | `/books`     | Retrieve all books, including authors and genres |
| GET    | `/books/:id` | Retrieve one book by ID                          |
| POST   | `/books`     | Create a new book                                |
| DELETE | `/books/:id` | Delete a book by ID                              |

The application also includes JSON request-body parsing middleware using `express.json()`.

## 4. Request validation

The POST endpoint validates incoming data before attempting to create a database record.

The validation checks include:

- A non-empty title and ISBN.
- A valid, non-negative price.
- A positive integer `authorId`.
- A non-negative integer stock quantity when supplied.
- A valid published date when supplied.

Invalid input returns HTTP `400 Bad Request`.

This demonstrates the importance of validating incoming data at the API layer rather than relying entirely on database constraints.

## 5. Centralized Prisma error handling

A centralized Express error-handling middleware was added after the application routes.

It checks Prisma error codes and returns appropriate HTTP status codes.

| Prisma error | Meaning                          | HTTP status     |
| ------------ | -------------------------------- | --------------- |
| `P2002`      | Unique constraint violation      | 409 Conflict    |
| `P2003`      | Foreign-key constraint violation | 400 Bad Request |
| `P2025`      | Required record not found        | 404 Not Found   |

Unexpected errors return HTTP `500 Internal Server Error`.

The middleware uses `next(error)` from route handlers to forward errors to one central location.

## 6. Understanding missing records

The exercise demonstrated two different ways Prisma reports missing records.

- `findUnique()` returns `null` when no matching record exists. The GET endpoint checks for this and returns HTTP 404.
- `delete()` throws Prisma error `P2025` when the requested record does not exist. The centralized error handler translates this into HTTP 404.

This distinction is important when handling database operations that may or may not find a matching record.

## 7. API testing

The API was tested using PowerShell's `Invoke-RestMethod`.

The tests covered:

- Retrieving the welcome message.
- Retrieving all books.
- Retrieving an individual book.
- Requesting a nonexistent book.
- Supplying an invalid book ID.
- Creating a book successfully.
- Attempting to create another book with a duplicate ISBN.
- Attempting to create a book with a nonexistent author ID.
- Attempting to delete a nonexistent book.
- Deleting a successfully created test book.

The expected responses were confirmed, including the mappings for `P2002`, `P2003`, and `P2025`.

Additional validation tests confirmed that negative prices, negative stock quantities and invalid published dates were rejected.

A valid test book was subsequently created and deleted successfully.

The final database check confirmed that the original two books remained:

- Clean Code — stock 11.
- The Pragmatic Programmer — stock 6.

## 8. One thing that surprised me or went wrong

During implementation, a duplicate `GET /books/:id` route was accidentally introduced.

A route-count check using PowerShell's `Select-String` identified the duplicate. It was removed, and the file was checked again to confirm that only one matching route remained.

This reinforced the importance of inspecting the complete application file and checking route definitions rather than assuming that successful server startup guarantees correct route organisation.

## 9. Day 7 outcome

Day 7 successfully demonstrated how to integrate Prisma 7 with Express.js and expose database operations through REST API endpoints.

The exercise connected database operations, request validation, HTTP status codes and centralized error handling.

It also reinforced the distinction between application-level validation and database-level constraints, and how Prisma errors can be translated into meaningful API responses.

---

**End of Day 7 notes**

---

## Day 8 - Migrations, Seeding, Introspection and Baselining

### 1. Learning objectives

The objectives for Day 8 were to:

- Understand the difference between `prisma migrate dev` and `prisma migrate deploy`.
- Understand what `prisma migrate reset` does.
- Write a seed script that can be run again safely.
- Use `prisma db pull` to introspect an existing database.
- Understand why an existing database without corresponding Prisma migration history needs to be baselined before Prisma Migrate manages future schema changes.

### 2. Migration commands compared

| Command                 | Where it is used             | What it does                                                                                                  |
| ----------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `prisma migrate dev`    | Development only             | Compares the schema with the migration history, creates a new migration if needed and applies it.             |
| `prisma migrate deploy` | Production, CI, fresh clones | Applies migrations that already exist in `prisma/migrations`. It never creates new migrations or resets data. |
| `prisma migrate reset`  | Development only             | Drops the database, recreates it and reapplies every migration. All data is lost.                             |
| `prisma migrate status` | Anywhere                     | Reports whether the database matches the migration history.                                                   |
| `prisma db pull`        | Existing databases           | Reads the database structure and writes matching models into `schema.prisma`.                                 |

The current status of the practice database was checked with:

```powershell
npx prisma migrate status
```

```text
4 migrations found in prisma/migrations

Database schema is up to date!
```

### 3. Configuring the seed command

In Prisma 7 the seed command is configured in `prisma.config.ts`, not in `package.json`:

```ts
migrations: {
  path: "prisma/migrations",
  seed: "tsx prisma/seed.js",
},
```

`tsx` is used because the seed script imports the generated TypeScript client (`client.ts`), as in the earlier exercises.

The seed is run with:

```powershell
npx prisma db seed
```

In Prisma 7, `migrate reset` and `migrate dev` no longer run the seed script automatically. Run `npx prisma db seed` explicitly whenever you want to populate the database.

### 4. Writing a seed script that can be run again

The seed script is `prisma/seed.js`. It recreates the known practice data:

- Author: Ada Lovelace.
- Genres: Programming, Software Engineering and Personal Development.
- Books: Clean Code and The Pragmatic Programmer, with their author and genres.

Every record is written with `upsert()` and found by a unique field (`email`, `name` or `isbn`). If the record exists, it is updated; if not, it is created. Running the seed twice therefore cannot cause a P2002 unique-constraint error or duplicate rows, which was the problem with rerunning `crud.js` on Day 4.

The genre relationships use different operations in each branch:

- `create` uses `connect` to attach the genres to a new book.
- `update` uses `set`, which replaces the book's genres with exactly the listed ones. `connect` would only add genres, so a genre attached by hand in Prisma Studio would survive a reseed.

The update branch also restores `stock`, `price` and `publishedAt`, so the seed returns the books to their known starting state after exercises like Day 6's `buyBooks()`.

### 5. Resetting the database and reseeding

```powershell
npx prisma migrate reset
npx prisma db seed
npx tsx .\scripts\check-seed-counts.js
```

`scripts/check-seed-counts.js` counts the records in each model. After seeding, the counts were:

| Model  | Count |
| ------ | ----: |
| Author |     1 |
| Book   |     2 |
| Genre  |     3 |

`scripts/inspect-seed-data.js` prints every book with its author and genres, to confirm that the relationships were recreated as well as the rows.

### 6. Introspecting shop_practice with db pull

In a separate scratch folder (`prisma-introspection-practice/`, excluded from Git), a copy of the `shop_practice` database from the SQL course was introspected with:

```powershell
npx prisma db pull
```

Prisma generated these models:

```prisma
model categories {
  category_id   Int        @id @default(autoincrement())
  category_name String     @unique @db.VarChar(80)
  description   String?
  products      products[]
}

/// This table contains check constraints and requires additional setup for migrations.
model products {
  product_id     Int        @id @default(autoincrement())
  product_name   String     @db.VarChar(120)
  category_id    Int
  price          Decimal    @db.Decimal(10, 2)
  stock_quantity Int        @default(0)
  is_active      Boolean    @default(true)
  created_at     DateTime   @default(now()) @db.Timestamp(6)
  categories     categories @relation(fields: [category_id], references: [category_id], onDelete: NoAction, onUpdate: NoAction, map: "fk_products_categories")
}
```

Observations:

- The model and field names copy the database exactly: lowercase, plural and snake_case. For Part 2 they should be renamed to `Category`/`Product` and camelCase fields, with `@@map` and `@map` keeping the real table and column names.
- Native types such as `@db.VarChar(80)` and `@db.Decimal(10, 2)` were kept, unlike the `DECIMAL(65,30)` Prisma created on Day 2 for a plain `Decimal`.
- The relation field was named `categories` after the table; on a product it should be the singular `category`.
- The foreign key's real constraint name was kept with `map: "fk_products_categories"`.
- Prisma warned about two PostgreSQL CHECK constraints: `chk_product_price` and `chk_stock_nonnegative`. These constraints remain in the database but are not fully represented in the generated Prisma schema. They must be considered carefully when creating future migrations so they are not accidentally lost.

### 7. Baselining

`db pull` only writes the Prisma schema. It does not create a Prisma migration history. An existing database without migration history may therefore be treated as unmanaged by Prisma Migrate.

Baselining tells Prisma that the existing database structure is already the starting point, so it does not need to recreate those tables.

The conceptual steps are:

**1. Generate the initial migration SQL**

From the Prisma project directory, generate SQL representing the current schema:

```powershell
npx prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script --output prisma/migrations/0_init/migration.sql
```

The `--output` option writes the generated SQL to the specified file and creates the required directory.

**2. Review the generated SQL**

Inspect `prisma/migrations/0_init/migration.sql` to understand the database structures represented by the initial migration.

**3. Mark the migration as already applied**

```powershell
npx prisma migrate resolve --applied 0_init
```

This records the migration as applied in Prisma's migration history. It does not execute the SQL against the existing database.

After baselining, subsequent database structure changes can be managed through Prisma Migrate.

Baselining was reviewed as a Prisma migration concept but was not performed as part of this exercise. The scratch database was used only for introspection with `npx prisma db pull`.

**Important:** This is a documentation correction only. Do not execute these baselining commands against either shop_practice or your scratch database.

### 8. What I learned

- `migrate dev` is for development; `migrate deploy` only applies existing migrations and is what a fresh clone or production uses.
- `migrate reset` wipes all data, so a repeatable seed script is essential.
- In Prisma 7, the seed is configured in `prisma.config.ts` and must be run explicitly with `prisma db seed`.
- `upsert()` with unique fields makes a seed safe to run again, and `set` makes relation lists exact.
- `db pull` produces a schema that mirrors the database's naming, which then needs tidying with `@map` and `@@map`.
- An existing database without Prisma migration history needs to be baselined before Prisma Migrate can safely manage ongoing schema changes.

### 9. One thing that surprised me or went wrong

One thing that surprised me was that `migrate reset` did not automatically run my seed script in this Prisma 7.10.1 setup. I initially expected the reset process to restore both the database structure and its sample data. I learned to run `npx prisma db seed` explicitly after resetting and then verify the records.

Another useful lesson came from introspection. `db pull` successfully read the existing tables and relationships, but Prisma warned about the unsupported CHECK constraints. This helped me understand that the database can contain rules that are not fully represented in the generated Prisma schema.

### 10. Day 8 outcome

Day 8 added a seed script that can be run again safely, verified the seeded record counts and relationships, introspected the `shop_practice` database, and documented the baselining steps needed for the Part 2 project.

---

**End of Day 8 notes**
