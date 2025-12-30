import React, { useState, useEffect } from 'react';
import { wishlistAPI, cartAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Wishlist({ userId, updateCartCount }) {
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      loadWishlist();
    }
  }, [userId]);

  const loadWishlist = async () => {
    try {
      const response = await wishlistAPI.get(userId);
      setWishlist(response.data.data);
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (itemId) => {
    try {
      await wishlistAPI.removeItem(userId, itemId);
      loadWishlist();
    } catch (error) {
      alert('Error removing item');
    }
  };

  const moveToCart = async (product, itemId) => {
    try {
      await cartAPI.addItem(userId, {
        productId: product._id,
        quantity: 1
      });
      await removeFromWishlist(itemId);
      alert('Item moved to cart!');
      if (updateCartCount) updateCartCount(prev => prev + 1);
    } catch (error) {
      alert('Error moving to cart');
    }
  };

  if (loading) return <div className="loading">Loading wishlist...</div>;
  if (!wishlist || wishlist.items.length === 0) {
    return (
      <div className="container">
        <div className="page-header">
          <h2> My Wishlist</h2>
          <p>Save your favorite items</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>Your wishlist is empty</h3>
          <p>Start adding items you love!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>My Wishlist</h2>
        <p>{wishlist.items.length} item{wishlist.items.length !== 1 ? 's' : ''} saved</p>
      </div>

      <div className="product-grid">
        {wishlist.items.map((item) => (
          <div key={item._id} className="product-card">
            <img 
              src={item.product?.images?.[0] || item.productSnapshot.image} 
              alt={item.product?.name || item.productSnapshot.name}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-name">
                {item.product?.name || item.productSnapshot.name}
              </h3>
              <p className="product-price">
                ${(item.product?.price || item.productSnapshot.price).toFixed(2)}
              </p>
              {item.product?.stock > 0 || item.productSnapshot.inStock ? (
                <span style={{ color: 'green', fontSize: '0.9rem', fontWeight: '600' }}>
                  In Stock
                </span>
              ) : (
                <span style={{ color: 'red', fontSize: '0.9rem', fontWeight: '600' }}>
                  Out of Stock
                </span>
              )}
              
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => moveToCart(item.product, item._id)}
                  disabled={!(item.product?.stock > 0 || item.productSnapshot.inStock)}
                  style={{ flex: 1 }}
                >
                  Move to Cart
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => removeFromWishlist(item._id)}
                  style={{ flex: 1 }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
