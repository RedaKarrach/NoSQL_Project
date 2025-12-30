import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';

function Orders({ userId }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadOrders();
    }
  }, [userId]);

  const loadOrders = async () => {
    try {
      const response = await orderAPI.getUserOrders(userId);
      setOrders(response.data.data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffc107',
      processing: '#17a2b8',
      shipped: '#007bff',
      delivered: '#28a745',
      cancelled: '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>My Orders</h2>
        <p>View your order history and track shipments</p>
      </div>

      {orders.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem',
          background: 'white',
          borderRadius: '10px'
        }}>
          <h3>No Orders Yet</h3>
          <p>Start shopping to see your orders here</p>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/')}
            style={{ marginTop: '1rem' }}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map((order) => (
            <div 
              key={order._id} 
              style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '10px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '1rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>
                    Order #{order.orderNumber}
                  </h3>
                  <p style={{ margin: '0.5rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span 
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      background: getStatusColor(order.status),
                      color: 'white',
                      fontSize: '0.9rem',
                      fontWeight: 'bold',
                      textTransform: 'capitalize'
                    }}
                  >
                    {order.status}
                  </span>
                  <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    ${order.pricing.total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Items:</h4>
                {order.items.map((item, index) => (
                  <div 
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.5rem 0',
                      borderBottom: index < order.items.length - 1 ? '1px solid #f0f0f0' : 'none'
                    }}
                  >
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        style={{
                          width: '50px',
                          height: '50px',
                          objectFit: 'cover',
                          borderRadius: '5px',
                          marginRight: '1rem'
                        }}
                      />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '500' }}>{item.name}</div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        Quantity: {item.quantity}
                      </div>
                    </div>
                    <div style={{ fontWeight: 'bold' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginTop: '1rem',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '5px'
              }}>
                <div>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#666' }}>
                    Shipping Address:
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>
                    {order.shippingAddress.street}<br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                    {order.shippingAddress.country}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#666' }}>
                    Payment:
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', textTransform: 'capitalize' }}>
                    {order.payment.method.replace('_', ' ')}<br />
                    Status: <span style={{ 
                      color: order.payment.status === 'completed' ? '#28a745' : '#ffc107',
                      fontWeight: 'bold'
                    }}>
                      {order.payment.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
