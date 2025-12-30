import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI } from '../services/api';

function Cart({ userId, updateCartCount, userRole }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    try {
      const response = await cartAPI.get(userId);
      setCart(response.data.data);
      if (updateCartCount) {
        updateCartCount(response.data.data.totalItems);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      setCart({ items: [], totalItems: 0, totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await cartAPI.updateItem(userId, itemId, { quantity: parseInt(newQuantity) });
      loadCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await cartAPI.removeItem(userId, itemId);
      loadCart();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const clearCart = async () => {
    if (!confirm('Clear entire cart?')) return;
    try {
      await cartAPI.clear(userId);
      loadCart();
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading cart...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart" style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--gray)' }}>Cart</div>
          <h2 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Your Cart is Empty</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>Start shopping to add items to your cart</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Shopping Cart</h2>
        <p>{cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="cart-items">
          {cart.items.map(item => (
            <div
              key={item._id}
              className="cart-item-card"
              style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '16px',
                marginBottom: '1rem',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                transition: 'all 0.3s'
              }}
            >
              <img
                src={item.product?.images?.[0] || 'https://via.placeholder.com/100'}
                alt={item.product?.name}
                style={{ 
                  width: '120px', 
                  height: '120px', 
                  objectFit: 'cover', 
                  borderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
              />
              
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem', color: '#2c3e50' }}>{item.product?.name}</h3>
                <p style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: '1.4rem', 
                  fontWeight: 'bold',
                  marginTop: '0.5rem'
                }}>
                  ${item.priceAtAdd.toFixed(2)}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  background: '#f8f9fa',
                  padding: '0.5rem',
                  borderRadius: '10px'
                }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}
                  >
                    −
                  </button>
                  <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    {item.quantity}
                  </span>
                  <button
                    className="btn btn-secondary"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}
                  >
                    +
                  </button>
                </div>

                <p style={{ fontWeight: 'bold', minWidth: '90px', textAlign: 'right', fontSize: '1.2rem' }}>
                  ${(item.priceAtAdd * item.quantity).toFixed(2)}
                </p>

                <button
                  className="btn btn-danger"
                  onClick={() => removeItem(item._id)}
                  style={{ padding: '0.75rem 1rem', borderRadius: '10px' }}
                  title="Remove item"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <button className="btn btn-danger" onClick={clearCart} style={{ marginTop: '1rem', borderRadius: '12px' }}>
            Clear Cart
          </button>
        </div>

        <div>
          <div
            className="cart-summary"
            style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '16px',
              position: 'sticky',
              top: '100px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--dark)' }}>Order Summary</h3>
            
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
              <span style={{ color: '#7f8c8d' }}>Subtotal:</span>
              <strong style={{ fontSize: '1.1rem' }}>${cart.totalPrice.toFixed(2)}</strong>
            </div>

            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
              <span style={{ color: '#7f8c8d' }}>Tax (10%):</span>
              <strong style={{ fontSize: '1.1rem' }}>${(cart.totalPrice * 0.1).toFixed(2)}</strong>
            </div>

            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
              <span style={{ color: '#7f8c8d' }}>Shipping:</span>
              <strong style={{ fontSize: '1.1rem', color: cart.totalPrice > 100 ? '#28a745' : '#2c3e50' }}>
                {cart.totalPrice > 100 ? 'FREE' : '$10.00'}
              </strong>
            </div>

            <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '2px solid #f0f0f0' }} />

            <div style={{ 
              marginBottom: '2rem', 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '1.8rem',
              padding: '1rem',
              background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
              borderRadius: '10px'
            }}>
              <span style={{ fontWeight: '600' }}>Total:</span>
              <strong style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ${(cart.totalPrice * 1.1 + (cart.totalPrice > 100 ? 0 : 10)).toFixed(2)}
              </strong>
            </div>

            {userRole === 'admin' ? (
              <div className="card" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444', padding: '1.5rem', marginBottom: '1rem' }}>
                <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Admin Restriction</h3>
                <p style={{ color: '#dc2626', margin: 0 }}>Admin accounts cannot place orders. Please use a customer account to make purchases.</p>
              </div>
            ) : (
              <button
                className="btn btn-success"
                onClick={() => navigate('/checkout')}
                style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '12px', fontSize: '1.1rem' }}
              >
                Proceed to Checkout
              </button>
            )}

            <button
              className="btn btn-secondary"
              onClick={() => navigate('/')}
              style={{ width: '100%', padding: '1rem', borderRadius: '12px' }}
            >
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
