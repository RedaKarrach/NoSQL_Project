import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    search: ''
  });

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      // Only add search if user has typed something
      if (filters.search && filters.search.trim().length > 0) {
        params.search = filters.search.trim();
      }

      const response = await productAPI.getAll(params);
      setProducts(response.data.data);
    } catch (error) {
      console.error('Error loading products:', error);
      alert('Error loading products. Make sure the backend server is running on port 5001');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Discover Amazing Products</h2>
        <p>Browse our curated collection of premium products</p>
      </div>

      {/* Modern Search Bar */}
      <div className="search-section" style={{
        background: 'var(--white)',
        padding: '2rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              type="text"
              name="search"
              placeholder="Search for products..."
              value={filters.search}
              onChange={handleFilterChange}
              style={{
                width: '100%',
                padding: '0.875rem 1rem 0.875rem 3rem',
                border: '2px solid var(--border)',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
            <svg
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '20px',
                height: '20px',
                color: 'var(--gray)'
              }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontWeight: '600', color: 'var(--dark)', fontSize: '0.875rem' }}>Filter by:</span>
          
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              background: filters.category ? 'var(--primary)' : 'var(--white)',
              color: filters.category ? 'var(--white)' : 'var(--dark)',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
            <option value="Home & Garden">Home & Garden</option>
            <option value="Sports">Sports</option>
            <option value="Toys">Toys</option>
            <option value="Beauty">Beauty</option>
            <option value="Food">Food</option>
          </select>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>Price:</span>
            <input
              type="number"
              name="minPrice"
              placeholder="Min"
              value={filters.minPrice}
              onChange={handleFilterChange}
              style={{
                width: '80px',
                padding: '0.5rem',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                fontSize: '0.875rem'
              }}
            />
            <span style={{ color: 'var(--gray)' }}>-</span>
            <input
              type="number"
              name="maxPrice"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              style={{
                width: '80px',
                padding: '0.5rem',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                fontSize: '0.875rem'
              }}
            />
          </div>

          {(filters.category || filters.minPrice || filters.maxPrice || filters.search) && (
            <button
              onClick={() => setFilters({ category: '', minPrice: '', maxPrice: '', search: '' })}
              style={{
                padding: '0.5rem 1rem',
                background: 'var(--gray-lighter)',
                border: 'none',
                borderRadius: '20px',
                color: 'var(--dark)',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}
            >
              Clear All
            </button>
          )}
        </div>

        {/* Results Count */}
        <div style={{
          marginTop: '1rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border)',
          color: 'var(--gray)',
          fontSize: '0.875rem'
        }}>
          Showing <strong style={{ color: 'var(--dark)' }}>{products.length}</strong> products
        </div>
      </div>

      {products.length === 0 ? (
        <div style={{
          background: 'var(--white)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '3rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>📦</div>
          <h3 style={{ marginBottom: '0.5rem' }}>No products found</h3>
          <p style={{ color: 'var(--gray)' }}>Try adjusting your filters</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="product-card">
                <div style={{ position: 'relative' }}>
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="product-image"
                  />
                  {product.stock === 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'var(--danger)',
                      color: 'white',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}>
                      Out of Stock
                    </div>
                  )}
                  {product.stock > 0 && product.stock < 5 && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'var(--warning)',
                      color: 'white',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}>
                      Only {product.stock} left
                    </div>
                  )}
                </div>
                <div className="product-info">
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--gray)',
                    textTransform: 'uppercase',
                    fontWeight: '600',
                    letterSpacing: '0.5px',
                    marginBottom: '0.5rem'
                  }}>
                    {product.category}
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  {product.stock > 0 && (
                    <div style={{
                      marginTop: '0.75rem',
                      fontSize: '0.875rem',
                      color: 'var(--success)',
                      fontWeight: '500'
                    }}>
                      In Stock
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
