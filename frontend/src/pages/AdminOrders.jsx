import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      console.log('Fetching all orders...');
      const response = await orderAPI.getAll();
      console.log('Orders response:', response);
      console.log('Orders data:', response.data);
      console.log('Orders array:', response.data.data);
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      console.error('Error details:', error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, { status: newStatus });
      // Reload orders after update
      loadOrders();
      alert(`Order status updated to ${newStatus}`);
    } catch (error) {
      alert('Error updating order: ' + (error.response?.data?.error || error.message));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  console.log('Rendering AdminOrders with', orders.length, 'total orders');
  console.log('Filtered orders:', filteredOrders.length);

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Order Management</h2>
        <p>Manage and update customer orders</p>
      </div>

      <div className="admin-filters" style={{ 
        background: 'white', 
        padding: '1.5rem', 
        borderRadius: '10px',
        marginBottom: '2rem',
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Orders ({orders.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'processing' ? 'active' : ''}`}
          onClick={() => setFilter('processing')}
        >
          Processing ({orders.filter(o => o.status === 'processing').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'shipped' ? 'active' : ''}`}
          onClick={() => setFilter('shipped')}
        >
          Shipped ({orders.filter(o => o.status === 'shipped').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'delivered' ? 'active' : ''}`}
          onClick={() => setFilter('delivered')}
        >
          Delivered ({orders.filter(o => o.status === 'delivered').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
          onClick={() => setFilter('cancelled')}
        >
          Cancelled ({orders.filter(o => o.status === 'cancelled').length})
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No orders found</h3>
          <p>{orders.length === 0 ? 'No orders have been placed yet' : 'No orders match the selected filter'}</p>
        </div>
      ) : (
        <div className="admin-orders-grid">
          {filteredOrders.map((order) => (
            <div key={order._id} className="admin-order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderNumber}</h3>
                  <p className="order-date">{formatDate(order.createdAt)}</p>
                  <p className="customer-name">Customer: {order.user?.name || 'N/A'}</p>
                </div>
                <div className="order-total">
                  ${order.pricing.total.toFixed(2)}
                </div>
              </div>

              <div className="order-items">
                <h4>Items:</h4>
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item-row">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="order-shipping">
                <h4>Shipping Address:</h4>
                <p>
                  {order.shippingAddress.street}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                  {order.shippingAddress.country}
                </p>
              </div>

              <div className="order-status-section">
                <label>Update Status:</label>
                <div className="status-buttons">
                  <button
                    className="status-btn pending"
                    disabled={order.status === 'pending'}
                    onClick={() => updateOrderStatus(order._id, 'pending')}
                  >
                    Pending
                  </button>
                  <button
                    className="status-btn processing"
                    disabled={order.status === 'processing'}
                    onClick={() => updateOrderStatus(order._id, 'processing')}
                  >
                    Processing
                  </button>
                  <button
                    className="status-btn shipped"
                    disabled={order.status === 'shipped'}
                    onClick={() => updateOrderStatus(order._id, 'shipped')}
                  >
                    Shipped
                  </button>
                  <button
                    className="status-btn delivered"
                    disabled={order.status === 'delivered'}
                    onClick={() => updateOrderStatus(order._id, 'delivered')}
                  >
                    Delivered
                  </button>
                  <button
                    className="status-btn cancelled"
                    disabled={order.status === 'cancelled'}
                    onClick={() => updateOrderStatus(order._id, 'cancelled')}
                  >
                    Cancel
                  </button>
                </div>
                <div className="current-status" style={{ background: getStatusColor(order.status) }}>
                  Current: {order.status.toUpperCase()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
