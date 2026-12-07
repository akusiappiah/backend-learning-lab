\# Mistakes and Lessons Learned



\## JavaScript and Node.js



\### Arrays and Objects

\- An object represents an individual item with properties.

\- An array stores multiple items.

\- `find()` returns the first matching item.

\- `filter()` returns all matching items.

\- `findIndex()` returns `-1` when no matching item exists.



\### Modules

\- `module.exports` makes functionality available to other files.

\- `require()` imports exported functionality.

\- Separating application logic into modules improves organisation and reuse.



\### Asynchronous Programming

\- Promises can resolve successfully or reject with an error.

\- `async/await` makes asynchronous code easier to read.

\- `try/catch` handles errors from awaited operations.



\## Express.js



\### Request and Response Handling

\- `req.params` contains route parameters, which are received as strings.

\- `express.json()` allows Express to read JSON request bodies.

\- `res.json()` sends JSON responses.

\- `return` prevents further route execution after sending an early response.



\### HTTP Status Codes

\- `200`: Successful request.

\- `201`: Resource created successfully.

\- `400`: Invalid request.

\- `404`: Resource not found.

\- `500`: Server-side error.



\## PostgreSQL Integration



\### Database Connection

\- The `pg` package provides PostgreSQL connectivity for Node.js.

\- `dotenv` loads configuration from environment variables.

\- Database credentials should not be committed to GitHub.



\### SQL Queries

\- Parameterized queries use placeholders such as `$1`, `$2` and `$3`.

\- Query values are supplied separately from the SQL statement.

\- PostgreSQL `RETURNING \*` can return the affected record after INSERT, UPDATE or DELETE.



\### Validation and Errors

\- Invalid input should be rejected before executing database operations.

\- PostgreSQL error code `23503` represents a foreign-key violation.

\- A database record that does not exist should produce an appropriate `404` response.



\### Data Persistence

\- In-memory array changes disappear when the application restarts.

\- PostgreSQL stores records persistently, independently of the Node.js process.

