import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import Login from './pages/Login';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import DatabaseTest from './pages/DatabaseTest';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCartCount(0);
  };

  const updateCartCount = (count) => {
    setCartCount(count);
  };

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <Link to="/" className="logo">
              <h1>ShopHub</h1>
            </Link>
            <nav>
              <Link to="/">Home</Link>
              {user && user.role !== 'admin' && <Link to="/orders">My Orders</Link>}
              {user && user.role !== 'admin' && <Link to="/wishlist">Wishlist</Link>}
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin">Manage Products</Link>
                  <Link to="/admin/orders">Manage Orders</Link>
                </>
              )}
              {user ? (
                <>
                  {user.role !== 'admin' && (
                    <Link to="/cart" className="cart-link">
                      Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </Link>
                  )}
                  <span style={{ margin: '0 1rem', color: '#666' }}>
                    Hi, {user.name}
                  </span>
                  <button 
                    onClick={handleLogout}
                    style={{
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-login">Login</Link>
              )}
            </nav>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home userId={user?._id} />} />
            <Route path="/product/:id" element={<ProductDetails userId={user?._id} updateCartCount={updateCartCount} userRole={user?.role} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <Cart userId={user?._id} updateCartCount={updateCartCount} userRole={user?.role} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout userId={user?._id} userRole={user?.role} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/orders" 
              element={
                <ProtectedRoute>
                  <Orders userId={user?._id} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/wishlist" 
              element={
                <ProtectedRoute>
                  <Wishlist userId={user?._id} updateCartCount={updateCartCount} />
                </ProtectedRoute>
              } 
            />
            <Route path="/db-test" element={<DatabaseTest />} />
            <Route path="/admin" element={<AdminProducts />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
          </Routes>
        </main>

        <footer>
          <div className="container">
            <p>&copy; 2025 ShopHub. Built with React, Node.js & MongoDB</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
