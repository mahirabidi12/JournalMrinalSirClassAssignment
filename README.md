# Journal Backend Project

This is a backend API for a Journal application, built as a class assignment. It provides user authentication and CRUD operations for journal entries. The backend is built with Node.js, Express, and MongoDB.

## Project Structure

```
backend/
  ├── .env
  ├── app.js
  ├── package.json
  ├── server.js
  ├── config/
  │   └── db.js
  ├── controllers/
  │   ├── authController.js
  │   └── postControllers.js
  ├── midllewares/
  │   └── authMidlleware.js
  ├── models/
  │   ├── postModel.js
  │   └── userModel.js
  ├── routes/
  │   ├── authRoutes.js
  │   └── postRoutes.js
  └── utils/
      └── generateToken.js
```

## Environment Variables

Create a `backend/.env` file in the `backend` directory with the following structure:

```
PORT=8000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Installation

1. Navigate to the `backend` directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

## Running the Server

Start the server with:
```sh
node server.js
```
The server will run on the port specified in your `backend/.env` file (default: 8000).

## API Routes

### Auth Routes

- **POST /user/signup**  
  Register a new user.  
  **Body:** `{ "name": "John", "email": "john@example.com", "password": "yourpassword" }`

- **POST /user/login**  
  Login an existing user.  
  **Body:** `{ "email": "john@example.com", "password": "yourpassword" }`

### Journal Entry Routes

All journal entry routes require authentication (send the cookie returned from login/signup).

- **POST /post/entries**  
  Create a new journal entry.  
  **Body:** `{ "date": "2024-06-01", "content": "My journal entry" }`

- **GET /post/entries**  
  Get all journal entries for the authenticated user.

- **PATCH /post/entries/:id**  
  Update a journal entry by ID.  
  **Body:** `{ "content": "Updated content" }`

- **DELETE /post/entries/:id**  
  Delete a journal entry by ID.

## Using Routes for Another User

Each user can only access their own journal entries. To use the routes for another user:
1. Register or login as that user to get their authentication cookie.
2. Use the returned cookie in your requests to access or modify that user's journal entries.

## Notes

- This project is backend only.  
- Make sure MongoDB is running and accessible via your `MONGO_URL`.
- All protected routes require the authentication cookie.

---

Feel free to modify and extend this project for your needs!
