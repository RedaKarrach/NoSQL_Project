import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI } from '../services/api';

function Checkout({ userId, userRole }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'credit_card'
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await cartAPI.get(userId);
      setCart(response.data.data);
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      const orderData = {
        user: userId,
        items: cart.items.map(item => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        payment: {
          method: formData.paymentMethod,
          status: 'completed'
        }
      };

      console.log('Submitting order:', orderData);

      const response = await orderAPI.create(orderData);
      
      console.log('Order response:', response.data);

      if (response.data.success) {
        // Clear cart after successful order
        await cartAPI.clear(userId);
        
        const orderNumber = response.data.data.orderNumber || response.data.data._id;
        alert('Order placed successfully! Order #' + orderNumber);
        
        // Navigate to orders page
        navigate('/orders');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('Error placing order: ' + (error.response?.data?.error || error.message));
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // Prevent admins from placing orders
  if (userRole === 'admin') {
    return (
      <div className="container">
        <div className="page-header">
          <h2>Access Denied</h2>
          <p>Administrators cannot place orders</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>Admin Account Restriction</h3>
          <p>Admin accounts are for managing products and orders, not for making purchases.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container">
        <div className="page-header">
          <h2>Cart is Empty</h2>
          <p>Add items to your cart before checkout</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Go Shopping
        </button>
      </div>
    );
  }

  const subtotal = cart.totalPrice;
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  return (
    <div className="container">
      <div className="page-header">
        <h2>Checkout</h2>
        <p>Complete your order</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '10px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Shipping Address</h3>

          <div className="form-group">
            <label>Street Address</label>
            <input
              type="text"
              name="street"
              required
              value={formData.street}
              onChange={handleChange}
              placeholder="123 Main St"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="New York"
              />
            </div>

            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="NY"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Zip Code</label>
              <input
                type="text"
                name="zipCode"
                required
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="10001"
              />
            </div>

            <div className="form-group">
              <label>Country</label>
              <input
                type="text"
                name="country"
                required
                value={formData.country}
                onChange={handleChange}
                placeholder="USA"
              />
            </div>
          </div>

          <h3 style={{ margin: '2rem 0 1.5rem' }}>Payment Method</h3>

          <div className="form-group">
            <label>Select Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cash_on_delivery">Cash on Delivery</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-success"
            disabled={processing}
            style={{ width: '100%', padding: '1rem', marginTop: '2rem' }}
          >
            {processing ? 'Processing...' : 'Place Order'}
          </button>
        </form>

        <div>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', marginBottom: '1rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>

            {cart.items.map(item => (
              <div key={item._id} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{item.product.name} x{item.quantity}</span>
                  <strong>${(item.priceAtAdd * item.quantity).toFixed(2)}</strong>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '2px solid #eee' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Shipping:</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span>Total:</span>
                <span style={{ color: '#667eea' }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            className="btn btn-secondary"
            onClick={() => navigate('/cart')}
            style={{ width: '100%' }}
          >
            ← Back to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
