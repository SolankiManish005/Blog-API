# Blog & Comment API

A simple backend API for a Blog & Comment platform built with Node.js, Express, and MongoDB.
Follows MVC architecture and enforces data validation, ownership rules, and cascade deletes.

## Features
    
- Users
  - Create and list users

- Posts
  - Create, read, update, delete (CRUD)
  - Owner-only editing/deletion

- Cascade delete 
  - removes associated comments automatically

- Comments
  - Add comments to posts
  - Update/Delete (Owner-only)
  - Fetch all comments for a post

- Validation
  - Input validation with Joi

- Error Handling
  - Consistent JSON error responses (400, 403, 404, 500)

- Tech Stack
  - Node.js
  - Express.js
  - MongoDB + Mongoose
  - Joi (validation)


## Available Scripts
### `npm start`
### `npm run dev`
