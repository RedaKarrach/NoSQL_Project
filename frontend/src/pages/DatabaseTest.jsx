import React, { useState } from 'react';
import axios from 'axios';

function DatabaseTest() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkDatabase = async () => {
    setLoading(true);
    try {
      // Call backend to check database status
      const response = await axios.get('http://localhost:5001/api/test/database-status');
      setResults(response.data);
    } catch (error) {
      setResults({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🔍 Database Status Checker</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>
          This page shows the actual current state of the MongoDB database.
          If MongoDB Compass shows different numbers, press <strong>F5</strong> in Compass to refresh.
        </p>

        <button 
          className="btn btn-primary" 
          onClick={checkDatabase}
          disabled={loading}
        >
          {loading ? 'Checking...' : '🔄 Check Database Now'}
        </button>

        {results && (
          <div style={{ marginTop: '2rem' }}>
            {results.error ? (
              <div className="card" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' }}>
                <h3 style={{ color: '#ef4444' }}>❌ Error</h3>
                <p>{results.error}</p>
              </div>
            ) : (
              <div>
                <div className="card" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: '#10b981', marginBottom: '1rem' }}>
                  <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>✅ Database Connected</h3>
                  <p><strong>Timestamp:</strong> {new Date(results.timestamp).toLocaleString()}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                  <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{results.collections.carts}</div>
                    <div>🛒 Carts</div>
                  </div>
                  <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{results.collections.orders}</div>
                    <div>📦 Orders</div>
                  </div>
                  <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{results.collections.reviews}</div>
                    <div>⭐ Reviews</div>
                  </div>
                  <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', color: 'white' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{results.collections.wishlists}</div>
                    <div>💝 Wishlists</div>
                  </div>
                </div>

                {results.latestDocuments && (
                  <div>
                    <h3 style={{ marginBottom: '1rem' }}>📊 Latest Documents</h3>
                    
                    {results.latestDocuments.cart && (
                      <div className="card" style={{ marginBottom: '1rem' }}>
                        <h4>🛒 Latest Cart</h4>
                        <pre style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', overflow: 'auto', fontSize: '0.85rem' }}>
                          {JSON.stringify(results.latestDocuments.cart, null, 2)}
                        </pre>
                      </div>
                    )}

                    {results.latestDocuments.order && (
                      <div className="card" style={{ marginBottom: '1rem' }}>
                        <h4>📦 Latest Order</h4>
                        <pre style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', overflow: 'auto', fontSize: '0.85rem' }}>
                          {JSON.stringify(results.latestDocuments.order, null, 2)}
                        </pre>
                      </div>
                    )}

                    {results.latestDocuments.review && (
                      <div className="card" style={{ marginBottom: '1rem' }}>
                        <h4>⭐ Latest Review</h4>
                        <pre style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', overflow: 'auto', fontSize: '0.85rem' }}>
                          {JSON.stringify(results.latestDocuments.review, null, 2)}
                        </pre>
                      </div>
                    )}

                    {results.latestDocuments.wishlist && (
                      <div className="card">
                        <h4>💝 Latest Wishlist</h4>
                        <pre style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', overflow: 'auto', fontSize: '0.85rem' }}>
                          {JSON.stringify(results.latestDocuments.wishlist, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                )}

                <div className="card" style={{ marginTop: '2rem', background: 'rgba(59, 130, 246, 0.1)', borderColor: '#3b82f6' }}>
                  <h4 style={{ color: '#3b82f6', marginBottom: '1rem' }}>💡 MongoDB Compass Not Updating?</h4>
                  <ul style={{ color: '#1e40af', lineHeight: '1.8' }}>
                    <li>MongoDB Compass <strong>caches</strong> the data view</li>
                    <li>Press <strong>F5</strong> or click the Refresh button in Compass to see new data</li>
                    <li>The numbers above are the <strong>REAL</strong> current state from MongoDB</li>
                    <li>If Compass shows different numbers, it's just a display issue - the data IS saved!</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DatabaseTest;
