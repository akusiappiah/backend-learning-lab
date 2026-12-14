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



The PostgreSQL database used for this exercise is `prisma\_practice`.



The existing SQL learning database and Express project were kept separate.



### 3. Dependencies



The project uses the following packages:



| Package | Purpose |

|---|---|

| `prisma` | Prisma CLI and development tooling |

| `@prisma/client` | Prisma Client functionality |

| `@prisma/adapter-pg` | PostgreSQL driver adapter |

| `pg` | PostgreSQL Node.js driver |

| `dotenv` | Loads environment variables |

| `tsx` | Executes TypeScript-compatible code |



Prisma CLI and `tsx` are development dependencies.



### 4. Prisma configuration



The project uses `prisma.config.ts` to configure the Prisma schema location, migration directory, and database connection URL.



The database connection string is stored in `.env` and is not committed to GitHub.



An `.env.example` file is used to document the required environment variable without exposing database credentials.



### 5. Defining the Author model



The first Prisma model created was `Author`.



```prisma

model Author {

&#x20; id    Int    @id @default(autoincrement())

&#x20; name  String

&#x20; email String @unique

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



This command created a migration directory and applied the migration to the `prisma\_practice` database.



The generated SQL created:



- The `Author` table.

- An integer primary key with automatic ID generation.

- Required `name` and `email` columns.

- A unique index on the email field.



The migration is stored in:



`prisma/migrations/20261210211322\_init/`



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



1\. Loads environment variables.

2\. Creates a PostgreSQL adapter using the database connection string.

3\. Instantiates Prisma Client with the adapter.

4\. Creates an author record.

5\. Retrieves all author records.

6\. Prints the results.

7\. Handles errors and disconnects Prisma Client.



The main Prisma operations used were:



```javascript

await prisma.author.create({

&#x20;   data: {

&#x20;       name: "Ada Lovelace",

&#x20;       email: "ada.lovelace@example.com"

&#x20;   }

});



const authors = await prisma.author.findMany();

```



`create()` inserts a new record, while `findMany()` retrieves records matching the query criteria. With no filters supplied, it retrieves all authors.



### 9. Running the script



The script was executed from the `prisma-practice` directory using:



```powershell

npx tsx .\\scripts\\author.js

```



`tsx` was required because the generated Prisma Client uses TypeScript and the script imports `client.ts`.



The first execution attempt exposed an incorrect import path that referenced `client.js`. Inspection of the generated output showed that the actual entry point was `client.ts`.



The import was corrected, and `tsx` was installed as a development dependency.



### 10. Successful result



The script executed successfully and returned:



```text

Created author: {

&#x20; id: 1,

&#x20; name: 'Ada Lovelace',

&#x20; email: 'ada.lovelace@example.com'

}



All authors: \[

&#x20; {

&#x20;   id: 1,

&#x20;   name: 'Ada Lovelace',

&#x20;   email: 'ada.lovelace@example.com'

&#x20; }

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


