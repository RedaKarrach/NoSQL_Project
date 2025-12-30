# 🚀 Quick Start Guide

## Prerequisites Check
✅ Node.js installed (v14+)
✅ MongoDB running on localhost:27017
✅ npm or yarn installed

## Step-by-Step Setup

### 1️⃣ Backend Setup (Terminal 1)

```powershell
# Navigate to backend directory
cd backend

# Dependencies are already installed
# If needed: npm install

# Seed the database (creates sample users and products)
npm run seed

# Start the backend server
npm start
```

**Expected Output:**
```
🚀 E-Commerce API Server running on port 5001
📊 Environment: development
MongoDB Connected: localhost
```

### 2️⃣ Frontend Setup (Terminal 2)

```powershell
# Navigate to frontend directory
cd frontend

# Dependencies are already installed
# If needed: npm install

# Start the development server
npm run dev
```

**Expected Output:**
```
VITE v5.4.21  ready in 788 ms
➜  Local:   http://localhost:3000/
```

### 3️⃣ Access the Application

Open your browser and go to: **http://localhost:3000**

## 🎮 Quick Tour

### As a Customer:
1. **Browse Products** - View all 12 sample products on the home page
2. **Filter Products** - Use category, price, and search filters
3. **View Details** - Click any product to see full details
4. **Add to Cart** - Add products and adjust quantities
5. **Checkout** - Complete the order with shipping information

### As an Admin:
1. Click **Admin** in the navigation
2. **Add Product** - Click "+ Add New Product" button
3. **Edit Product** - Click "Edit" on any product
4. **Delete Product** - Click "Delete" to remove products
5. **Manage Inventory** - Update stock levels and prices

## 📊 Sample Data

After running `npm run seed`, you'll have:

### Users
- **Customer Account**
  - User ID: `6774849b62ed26dcd9bce1c1`
  - Email: john@example.com
  - Password: password123

- **Admin Account**
  - Email: admin@shophub.com
  - Password: admin123

### Products
- 12 products across 8 categories
- Featured products marked with ⭐
- Stock levels ranging from 25-100 items
- Prices from $24.99 to $199.99

## 🔧 Troubleshooting

### Backend won't start?
```powershell
# Check if MongoDB is running
# Check if port 5001 is available
# Verify .env file exists in backend/
```

### Frontend won't start?
```powershell
# Try: npm install
# Check if port 3000 is available
# Verify vite.config.js exists
```

### Can't connect to API?
- Ensure backend is running on port 5001
- Check browser console for CORS errors
- Verify MongoDB is connected

## 🎯 Testing the Features

### 1. Test Product Browsing
- Go to http://localhost:3000
- Try different category filters
- Search for "headphones"
- Filter by price range

### 2. Test Shopping Cart
- Click on any product
- Add to cart with quantity 2
- View cart
- Update quantity
- Remove items

### 3. Test Checkout
- Add items to cart
- Click "Proceed to Checkout"
- Fill shipping address
- Select payment method
- Place order

### 4. Test Admin Functions
- Go to Admin page
- Create a new product
- Edit existing product
- Mark product as featured
- Delete a product

## 📡 API Testing (Optional)

You can test the API directly:

```powershell
# Get all products
curl http://localhost:5001/api/products

# Get featured products
curl http://localhost:5001/api/products/featured/list

# Get cart (replace with demo user ID)
curl http://localhost:5001/api/cart/6774849b62ed26dcd9bce1c1
```

## 🎓 What to Explore

### Database Concepts:
1. **Embedded Documents** - Check how cart items and addresses are stored
2. **References** - See how orders reference users and products
3. **Flexible Schema** - Notice optional product fields
4. **Calculated Fields** - Cart totals auto-calculated

### Backend Features:
1. **Controllers** - Separation of business logic
2. **Validation** - Request validation middleware
3. **Error Handling** - Global error handler
4. **Routes** - RESTful API design

### Frontend Features:
1. **React Router** - Page navigation
2. **State Management** - useState and useEffect hooks
3. **API Service** - Centralized API calls
4. **Responsive Design** - Works on all screen sizes

## 🎉 You're All Set!

The application is now fully running. Explore the features, check the code, and see how a modern full-stack application works!

**Need Help?** Check the main README.md for detailed documentation.
