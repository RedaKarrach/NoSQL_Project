# E-Commerce Platform with MongoDB & NoSQL

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) demonstrating NoSQL database concepts.

## 🚀 Features

### Customer Features
- User authentication (login/register)
- Product browsing with advanced search and filters
- Shopping cart management
- Checkout and order placement
- Order history tracking
- Product reviews with multi-dimensional ratings
- Wishlist functionality

### Admin Features
- Product management (CRUD operations)
- Order management and status updates
- View all customer orders
- Update order status (pending → processing → shipped → delivered)

### NoSQL Database Concepts Demonstrated
- **8 Collections** with different NoSQL patterns:
  - Users - Authentication and user data
  - Products - Product catalog
  - Categories - Hierarchical category structure
  - Carts - Shopping cart with denormalized product data
  - Orders - Order history with embedded documents
  - Reviews - Product reviews with embedded ratings
  - Wishlists - User wishlists with product snapshots
  - Activity Logs - Time-series event tracking

## 🛠️ Technologies

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- bcryptjs for password hashing
- express-validator for input validation

### Frontend
- React 18
- React Router for navigation
- Axios for HTTP requests
- Modern CSS with professional design

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/RedaKarrach/NoSQL_Project.git
   cd NoSQL_Project
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Configure MongoDB**
   - Make sure MongoDB is running on `mongodb://localhost:27017`
   - Or update the connection string in `backend/config/db.js`

5. **Seed the Database (Optional)**
   ```bash
   cd backend
   node seed.js
   node seedAdditional.js
   ```

## 🚀 Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend runs on: http://localhost:5001

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on: http://localhost:3000

## 👤 Test Accounts

### Admin Account
- **Email:** admin@shophub.com
- **Password:** admin123

### Customer Account
- **Email:** john@example.com
- **Password:** password123

## 📊 Database Collections

### Users (3 documents)
- Authentication and user profiles
- Role-based access (admin/customer)

### Products (12 documents)
- Complete product catalog
- Stock management
- Categories and pricing

### Categories (3 documents)
- Hierarchical category structure
- Parent-child relationships

### Carts (4+ documents)
- Shopping cart with denormalized product data
- Real-time stock validation

### Orders (14+ documents)
- Order history with embedded shipping/payment info
- Order status tracking

### Reviews (20+ documents)
- Product reviews with multi-dimensional ratings
- Overall, Quality, Value, Delivery ratings
- Verified purchase badges

### Wishlists (2+ documents)
- User wishlists with product snapshots
- Denormalized data for performance

### Activity Logs (50+ documents)
- Time-series event logging
- User action tracking

## 🎨 Design Features

- Modern, professional UI design
- Responsive layout for all screen sizes
- Clean typography and color scheme
- Card-based layouts
- Professional status indicators
- Advanced search and filter system

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me/:userId` - Get user info

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/:userId/items` - Add to cart
- `PUT /api/cart/:userId/items/:itemId` - Update quantity
- `DELETE /api/cart/:userId/items/:itemId` - Remove item

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review

### Wishlist
- `GET /api/wishlist/:userId` - Get user wishlist
- `POST /api/wishlist/:userId/items` - Add to wishlist
- `DELETE /api/wishlist/:userId/items/:itemId` - Remove from wishlist

## 📖 NoSQL Concepts

This project demonstrates various NoSQL database patterns:

1. **Embedded Documents** - Orders contain shipping address and items
2. **References** - Users reference products via ObjectIds
3. **Denormalization** - Carts and Wishlists store product snapshots
4. **Schema Flexibility** - Activity logs support various event types
5. **Hierarchical Data** - Categories with parent-child relationships
6. **Time-Series Data** - Activity logs indexed by timestamp

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Reda Karrach

## 🙏 Acknowledgments

- Built as a learning project to demonstrate NoSQL concepts
- Modern e-commerce UI inspired by Shopify and Amazon
- MERN stack best practices
