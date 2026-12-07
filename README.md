\# Backend Learning Lab



\## Overview



This repository documents my practical learning journey in backend development using Node.js, Express.js, and PostgreSQL.



The goal is to understand backend development fundamentals through hands-on exercises and progressively build a database-driven REST API.



\## Technologies



\- Node.js

\- Express.js

\- PostgreSQL

\- JavaScript

\- npm

\- Postman

\- Git and GitHub



\## Project Structure



```text

backend-learning-lab/

├── .gitignore

├── README.md

├── notes/

│   ├── daily-learning-log.md

│   └── mistakes-and-lessons.md

└── nodejs-express/

&#x20;   ├── db.js

&#x20;   ├── expressServer.js

&#x20;   ├── package.json

&#x20;   ├── package-lock.json

&#x20;   └── ...

```



\## Learning Progress



\### JavaScript and Node.js Fundamentals

\- Variables, arrays, objects and functions

\- Array methods: `find()`, `filter()` and `findIndex()`

\- CommonJS modules: `require()` and `module.exports`

\- Promises, async/await and error handling

\- npm and package management



\### HTTP and Express.js

\- Creating an HTTP server

\- Express application setup

\- GET, POST, PUT and DELETE routes

\- Route parameters and JSON request bodies

\- HTTP status codes and response handling



\### PostgreSQL Integration

\- Connecting Node.js to PostgreSQL using `pg`

\- Managing database configuration with environment variables

\- Retrieving database records

\- Implementing database-backed CRUD operations

\- Using parameterized SQL queries

\- Basic request validation and database error handling



\## Running the API



1\. Install dependencies:



&#x20;  ```bash

&#x20;  npm install

&#x20;  ```



2\. Create a `.env` file inside `nodejs-express` with your local PostgreSQL connection settings.



3\. Start the API:



&#x20;  ```bash

&#x20;  npm start

&#x20;  ```



The API uses the local `shop\_practice` database during development.



\*\*Important:\*\* The `.env` file is excluded from Git and must not be committed.



\## Learning Notes



\- `notes/daily-learning-log.md` records completed lessons.

\- `notes/mistakes-and-lessons.md` records errors, corrections and lessons learned.



This is a practical learning repository. Exercises and implementations will evolve as new backend development concepts are covered.

