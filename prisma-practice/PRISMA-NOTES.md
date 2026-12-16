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

| Prisma field | Kind | Purpose |
| --- | --- | --- |
| `authorId Int` | Scalar field | Stores the Author ID in the Book record. |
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

| Database object | Purpose |
| --- | --- |
| `Author.id` | Primary key on Author. |
| `books.author_id` | Required foreign key referencing `Author.id`. |
| `Genre.id` | Primary key on Genre. |
| `_BookToGenre.A` | Foreign key referencing `books.id`. |
| `_BookToGenre.B` | Foreign key referencing `Genre.id`. |

The final deletion behaviour verified in PostgreSQL was:

- `books.author_id -> Author.id`: RESTRICT.
- `_BookToGenre.A -> books.id`: CASCADE.
- `_BookToGenre.B -> Genre.id`: CASCADE.

The two CASCADE rules on the join table remove association rows when a related Book or Genre is deleted. They do not mean that deleting a Book deletes its Genre, or deleting a Genre deletes its Books.

### 8. Assigning the existing Books to an Author

The existing Author record was:

| ID | Name | Email |
| ---: | --- | --- |
| 1 | Ada Lovelace | ada.lovelace@example.com |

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

| Genre ID | Genre name |
| ---: | --- |
| 1 | Programming |
| 2 | Software Engineering |
| 3 | Personal Development |

The final Book–Genre associations in `_BookToGenre` were:

| A (Book ID) | B (Genre ID) | Relationship |
| ---: | ---: | --- |
| 1 | 1 | Clean Code → Programming |
| 1 | 2 | Clean Code → Software Engineering |
| 2 | 1 | The Pragmatic Programmer → Programming |
| 2 | 3 | The Pragmatic Programmer → Personal Development |

Programming is associated with both Books. This demonstrates the many-to-many relationship: one Genre can relate to multiple Books, while each Book can also relate to multiple Genres.

### 10. Verifying relationships with Prisma Client

The Author–Book relationship was verified using:

`scripts/check-book-authors.js`

The important query is:

```javascript
const books = await prisma.book.findMany({
  orderBy: { id: "asc" },
  include: {
    author: true
  }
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
    genres: true
  }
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
