# Day 5 Project

A Node.js Express REST API with MongoDB for user management.

## Features

- User management API endpoints
- MongoDB database integration with Mongoose
- Environment configuration with dotenv
- Express.js server framework

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Configuration:** dotenv
- **Development Tool:** Nodemon

## Prerequisites

Before running this project, ensure you have:

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd day5
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string:

```
MONGO_URI=mongodb://your-connection-string
```

## Running the Project

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will run on `http://localhost:3000`

## Project Structure

```
day5/
├── app.js                    # Main application entry point
├── package.json              # Project dependencies and scripts
├── config/
│   └── db.js                 # Database connection configuration
├── Controllers/
│   └── usercontroller.js     # User controller logic
├── models/
│   └── usermodels.js         # User data model
├── routes/
│   └── userroutes.js         # API routes
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## API Endpoints

All endpoints are prefixed with `/api`

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get a specific user
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

## Environment Variables

The following environment variables are required:

- `MONGO_URI` - MongoDB connection string

See `.env.example` for the template.

## License

ISC

## Author

Jayakrishna

