# Node.js Express API with Sequelize and PostgreSQL

A Node.js Express project using Sequelize ORM with PostgreSQL, organized with feature slice architecture and ES modules.

## Features

- ✅ Express.js server
- ✅ Sequelize ORM with PostgreSQL
- ✅ Feature slice architecture
- ✅ ES Modules (ESM)
- ✅ Models with foreign key relationships
- ✅ Faker integration for generating fake data
- ✅ RESTful API endpoints (GET, POST, PUT, DELETE)

## Project Structure

```
node_postgres/
├── config/           # Configuration files
│   ├── database.js  # Sequelize database connection
│   └── index.js     # App configuration
├── features/         # Feature slice architecture
│   ├── users/       # User feature
│   ├── posts/       # Post feature
│   └── comments/    # Comment feature
├── models/          # Sequelize models
│   ├── User.js
│   ├── Post.js
│   ├── Comment.js
│   └── index.js
├── routes/          # API routes
├── scripts/         # Utility scripts
│   └── seed.js      # Faker data seeding
└── server.js        # Main server file
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=postgres

# Sequelize Configuration
DB_DIALECT=postgres
```

### 3. Start PostgreSQL Server

Make sure PostgreSQL is installed and running on your system.

### 4. Run the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

### 5. Seed Database with Fake Data

```bash
npm run seed
```

This will create:

- 10 users
- 20 posts
- 30 comments

## API Endpoints

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

**Query Parameters:**

- `?includePosts=true` - Include user's posts
- `?includeComments=true` - Include user's comments

### Posts

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

**Query Parameters:**

- `?includeUser=true` - Include post author
- `?includeComments=true` - Include post comments

### Comments

- `GET /api/comments` - Get all comments
- `GET /api/comments/:id` - Get comment by ID
- `POST /api/comments` - Create a new comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

**Query Parameters:**

- `?includeUser=true` - Include comment author
- `?includePost=true` - Include related post

## Example API Requests

### Create a User

```bash
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

### Create a Post

```bash
POST /api/posts
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is the content of my post",
  "userId": 1
}
```

### Create a Comment

```bash
POST /api/comments
Content-Type: application/json

{
  "content": "Great post!",
  "postId": 1,
  "userId": 1
}
```

### Get Users with Posts

```bash
GET /api/users?includePosts=true
```

## Database Models

### User

- `id` (Primary Key)
- `name`
- `email` (Unique)
- `age`
- `createdAt`
- `updatedAt`

### Post

- `id` (Primary Key)
- `title`
- `content`
- `userId` (Foreign Key → User.id)
- `createdAt`
- `updatedAt`

### Comment

- `id` (Primary Key)
- `content`
- `postId` (Foreign Key → Post.id)
- `userId` (Foreign Key → User.id)
- `createdAt`
- `updatedAt`

## Relationships

- User hasMany Posts
- User hasMany Comments
- Post belongsTo User
- Post hasMany Comments
- Comment belongsTo User
- Comment belongsTo Post
