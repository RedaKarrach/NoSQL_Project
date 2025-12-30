import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, cartAPI, wishlistAPI, reviewAPI } from '../services/api';

function ProductDetails({ userId, updateCartCount, userRole }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: { overall: 5, quality: 5, value: 5, delivery: 5 },
    title: '',
    comment: ''
  });

  useEffect(() => {
    loadProduct();
    loadReviews();
  }, [id]);

  const loadProduct = async () => {
    try {
      const response = await productAPI.getById(id);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const response = await reviewAPI.getProductReviews(id);
      setReviews(response.data.data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const addToCart = async () => {
    if (!userId) {
      setMessage('Please login to add items to cart');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
      return;
    }

    if (userRole === 'admin') {
      setMessage('Admin accounts cannot add items to cart');
      return;
    }

    try {
      await cartAPI.addItem(userId, {
        productId: product._id,
        quantity: parseInt(quantity)
      });
      setMessage('Added to cart successfully!');
      if (updateCartCount) {
        updateCartCount(prev => prev + 1);
      }
      setTimeout(() => {
        setMessage('');
      }, 2000);
    } catch (error) {
      setMessage('Error adding to cart: ' + (error.response?.data?.error || error.message));
    }
  };

  const addToWishlist = async () => {
    if (!userId) {
      setMessage('Please login to add items to wishlist');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    if (userRole === 'admin') {
      setMessage('Admin accounts cannot add items to wishlist');
      return;
    }

    try {
      await wishlistAPI.addItem(userId, product._id);
      setMessage('Added to wishlist successfully!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Error adding to wishlist');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    
    if (!userId) {
      setMessage('Please login to write a review');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    if (userRole === 'admin') {
      setMessage('Admin accounts cannot write reviews');
      return;
    }

    try {
      await reviewAPI.create({
        product: product._id,
        user: userId,
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment
      });
      
      setMessage('Review submitted successfully!');
      setShowReviewForm(false);
      setReviewForm({
        rating: { overall: 5, quality: 5, value: 5, delivery: 5 },
        title: '',
        comment: ''
      });
      loadReviews();
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Error submitting review');
    }
  };

  if (loading) {
    return <div className="loading">Loading product...</div>;
  }

  if (!product) {
    return <div className="loading">Product not found</div>;
  }

  return (
    <div className="container">
      <button className="btn btn-secondary" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        ← Back
      </button>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        background: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div>
          <img
            src={product.images[0] || 'https://via.placeholder.com/500'}
            alt={product.name}
            style={{
              width: '100%',
              borderRadius: '10px',
              objectFit: 'cover'
            }}
          />
        </div>

        <div>
          <span className="product-category">{product.category}</span>
          <h2 style={{ fontSize: '2.5rem', margin: '1rem 0', color: '#2c3e50' }}>
            {product.name}
          </h2>
          <p className="product-price" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            ${product.price.toFixed(2)}
          </p>

          {product.brand && (
            <p style={{ marginBottom: '1rem', color: '#7f8c8d' }}>
              <strong>Brand:</strong> {product.brand}
            </p>
          )}

          <p style={{ marginBottom: '1rem', color: product.stock > 0 ? '#2ecc71' : '#e74c3c' }}>
            <strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
          </p>

          <p style={{ lineHeight: '1.6', color: '#555', marginBottom: '2rem' }}>
            {product.description}
          </p>

          {message && (
            <div className={message.includes('Error') || message.includes('cannot') ? 'message error' : 'message success'}>
              {message}
            </div>
          )}

          {product.stock > 0 && (
            <div>
              {userRole === 'admin' ? (
                <div className="card" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444', padding: '1.5rem', marginTop: '1rem' }}>
                  <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Admin Account</h3>
                  <p style={{ color: '#dc2626', margin: 0 }}>Admin accounts cannot add items to cart or make purchases.</p>
                </div>
              ) : (
                <>
                  <div className="form-group" style={{ maxWidth: '200px' }}>
                    <label>Quantity</label>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button className="btn btn-primary" onClick={addToCart} style={{ flex: 2 }}>
                      Add to Cart
                    </button>
                    <button className="btn btn-secondary" onClick={addToWishlist} style={{ flex: 1 }}>
                      Add to Wishlist
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="card" style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3>Customer Reviews ({reviews.length})</h3>
          {userId && userRole !== 'admin' && (
            <button 
              className="btn btn-primary"
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </button>
          )}
        </div>

        {showReviewForm && (
          <form onSubmit={submitReview} className="card" style={{ background: 'rgba(99, 102, 241, 0.05)', marginBottom: '2rem' }}>
            <h4 style={{ marginBottom: '1.5rem' }}>Write Your Review</h4>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group">
                <label>Overall Rating</label>
                <select 
                  value={reviewForm.rating.overall}
                  onChange={(e) => setReviewForm({...reviewForm, rating: {...reviewForm.rating, overall: parseInt(e.target.value)}})}
                  required
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Terrible</option>
                </select>
              </div>

              <div className="form-group">
                <label>Quality Rating</label>
                <select 
                  value={reviewForm.rating.quality}
                  onChange={(e) => setReviewForm({...reviewForm, rating: {...reviewForm.rating, quality: parseInt(e.target.value)}})}
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              <div className="form-group">
                <label>Value Rating</label>
                <select 
                  value={reviewForm.rating.value}
                  onChange={(e) => setReviewForm({...reviewForm, rating: {...reviewForm.rating, value: parseInt(e.target.value)}})}
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              <div className="form-group">
                <label>Delivery Rating</label>
                <select 
                  value={reviewForm.rating.delivery}
                  onChange={(e) => setReviewForm({...reviewForm, rating: {...reviewForm.rating, delivery: parseInt(e.target.value)}})}
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Review Title</label>
              <input
                type="text"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({...reviewForm, title: e.target.value})}
                placeholder="Sum up your experience"
                required
                maxLength="100"
              />
            </div>

            <div className="form-group">
              <label>Your Review</label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                placeholder="Tell us what you think about this product"
                required
                maxLength="1000"
                rows="4"
              />
            </div>

            <button type="submit" className="btn btn-primary">Submit Review</button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {reviews.map((review) => (
              <div key={review._id} className="card" style={{ background: 'var(--gray-lighter)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ marginBottom: '0.5rem', color: 'var(--dark)' }}>{review.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>
                      By {review.user?.name || 'Anonymous'} • {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div style={{ background: 'var(--primary)', color: 'white', padding: '0.375rem 0.75rem', borderRadius: '6px', fontWeight: '600', fontSize: '0.875rem' }}>
                    {review.rating.overall}/5
                  </div>
                </div>
                
                <p style={{ lineHeight: '1.6', color: 'var(--dark)', marginBottom: '1rem' }}>
                  {review.comment}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.875rem', color: 'var(--gray)' }}>
                  <div>Quality: {review.rating.quality || 0}/5</div>
                  <div>Value: {review.rating.value || 0}/5</div>
                  <div>Delivery: {review.rating.delivery || 0}/5</div>
                </div>

                {review.verified && (
                  <div style={{ marginTop: '1rem', display: 'inline-block', background: 'rgba(5, 150, 105, 0.1)', padding: '0.375rem 0.75rem', borderRadius: '6px', fontSize: '0.875rem', color: 'var(--success)', fontWeight: '600', border: '1px solid var(--success)' }}>
                    Verified Purchase
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
