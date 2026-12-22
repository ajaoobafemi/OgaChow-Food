# 🍽️ OgaChow – Food Ordering Backend API

OgaChow is a backend API for a food ordering platform, built with **Node.js, Express.js, and MongoDB**.

The project is designed to handle essential operations for a food ordering application, including user management, restaurant management, orders, products, and transactions.

🚧 **Project Status:** Under Development

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **bcrypt** – Password hashing and verification.
- **dotenv** – Environment variable management.
- **Nodemon** – Automatically restarts the server during development.

## 📁 Project Structure

```text
OgaChow/
│
├── Adapter/
│   └── Paystack.js
│
├── Config/
│   ├── Cloudinary.js
│   └── Database.js
│
├── Controller/
│   ├── RestaurantService.js
│   └── UserService.js
│
├── Model/
│   ├── Locations.js
│   ├── Orders.js
│   ├── Products.js
│   ├── Restaurants.js
│   ├── Transactions.js
│   └── UserModel.js
│
├── Routes/
│   ├── RestaurantRoutes.js
│   └── UserRoutes.js
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── package-lock.json
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/ajaoobafemi/OgaChow-Food.git
```

### 2. Navigate into the project

```bash
cd OgaChow-Food
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add the required environment variables:

```env
PORT=4050
MONGO_URI=your_mongodb_connection_string
```

Add any additional credentials required by the Cloudinary and Paystack integrations as those features are configured.

**Important:** Never upload your `.env` file or expose your database credentials and API secrets.

### 5. Start the development server

```bash
npm start
```

The server should start on port `4050`, unless another port is specified in your environment variables.

## 🔐 User Authentication

The project currently includes user registration and login functionality.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/create_user` | Register a new user |
| POST | `/api/users/login` | Authenticate an existing user |

### Register a User

**Endpoint:**

```http
POST /api/users/create_user
```

**Request Body:**

```json
{
  "username": "example",
  "email": "example@gmail.com",
  "password": "your_password",
  "phone": "08000000000",
  "gender": "male"
}
```

The registration process checks for existing usernames, email addresses, and phone numbers before creating a user account.

Passwords are hashed using bcrypt before being stored in MongoDB.

### Login

**Endpoint:**

```http
POST /api/users/login
```

**Request Body:**

```json
{
  "email": "example@gmail.com",
  "password": "your_password"
}
```

The login process checks whether the user exists and verifies the submitted password against the stored password hash.

## 🗄️ Database

OgaChow uses MongoDB for data storage and Mongoose for managing database models and interactions.

The project currently includes models for:

- Users
- Restaurants
- Products
- Orders
- Transactions
- Locations

## 🧪 API Testing

API endpoints can be tested using [Postman](https://www.postman.com/).

For the current authentication endpoints, use:

```text
http://localhost:4050/api/users
```

Remember to select the appropriate HTTP method and use JSON as the request body format.

## 🚀 Future Development

Planned areas of development include:

- Restaurant management.
- Product and menu management.
- Order management.
- Payment processing.
- Image and media management.
- User authentication and authorization.
- Additional API endpoints.

## 👨‍💻 Author

**Obafemi**

GitHub: [@ajaoobafemi](https://github.com/ajaoobafemi)

---

*OgaChow is an ongoing backend development project. More features and improvements will be added as development progresses.*
