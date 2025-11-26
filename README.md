🛒 **Simple CRUD API – Node.js, Express, MongoDB**

A simple and clean CRUD API built using Node.js, Express.js, and MongoDB.
This project implements a full backend for managing Products, including creating, reading, updating, and deleting product entries from a MongoDB database.

This is a great starter backend project showcasing:

REST API development
MVC folder structure
MongoDB + Mongoose
Best practices in API design

📌** Features**

✔️ Create new products
✔️ Read all products
✔️ Read a single product
✔️ Update an existing product
✔️ Delete a product
✔️ MongoDB database integration
✔️ Clean and modular architecture
✔️ Error-handled CRUD operations

🛠️ Tech Stack
Technology	Purpose
Node.js	JavaScript runtime
Express.js	Backend framework
MongoDB	NoSQL database
Mongoose	ODM for MongoDB
Postman	API testing


📁 Folder Structure
SIMPLE-CRUD-APP/
│
├── controllers/
│   └── product.controller.js      # Handles CRUD logic
│
├── models/
│   └── product.model.js           # Mongoose product schema/model
│
├── routes/
│   └── product.route.js           # API routes for products
│
├── index.js                       # Entry point - Express server config
├── package.json
├── .gitignore
└── README.md


🚀 **Installation & Setup**
1️⃣ Clone the repository
git clone https://github.com/<your-username>/simple-crud-app.git

2️⃣ Navigate into the project folder
cd simple-crud-app

3️⃣ Install dependencies
npm install

4️⃣ Create a .env file
MONGO_URI=your_mongodb_connection_string
PORT=8000

5️⃣ Start the server
npm run dev


Server will run at:
👉 http://localhost:8000

📡** API Endpoints**
➤ Create Product
POST /api/products

Body:

{
  "name": "iPhone 15",
  "price": 999,
  "description": "Latest Apple smartphone"
}

➤ Get All Products
GET /api/products

➤ Get Product By ID
GET /api/products/:id

➤ Update Product
PUT /api/products/:id

➤ Delete Product
DELETE /api/products/:id

📸 Example Response
{
  "_id": "65a2f1e43d72acc91c312abcd",
  "name": "iPhone 15",
  "price": 999,
  "description": "Latest Apple smartphone",
  "createdAt": "2024-01-12T10:51:32.123Z"
}

⭐ **Future Enhancements**

Add product validation (Joi / Zod)
Add search + pagination
Add JWT authentication
Add frontend UI (React / Next.js)
Add Docker support
