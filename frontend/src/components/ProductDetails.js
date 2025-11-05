import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data.product);
    } catch (error) {
      setError('Product not found');
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading product...</div>;
  }

  if (error) {
    return (
      <div className="text-center mt-2">
        <h2>{error}</h2>
        <p>The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="mt-2">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Product Image */}
        <div>
          <div className="product-image" style={{ height: '400px', fontSize: '6rem' }}>
            📦
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h1 className="product-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            {product.title}
          </h1>
          
          <p className="product-price" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            ${product.price}
          </p>

          <div className="product-meta" style={{ fontSize: '1rem', marginBottom: '2rem' }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Category:</strong> {product.category}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Condition:</strong> {product.condition}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Location:</strong> {product.location}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Views:</strong> {product.views}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Posted:</strong> {new Date(product.createdAt).toLocaleDateString()}
            </div>
          </div>

          {/* Seller Information */}
          <div style={{ 
            background: '#f8f9fa', 
            padding: '1.5rem', 
            borderRadius: '8px',
            marginBottom: '2rem'
          }}>
            <h3>Seller Information</h3>
            <div style={{ marginTop: '1rem' }}>
              <div><strong>Name:</strong> {product.seller.name}</div>
              <div><strong>Phone:</strong> {product.seller.phone}</div>
              <div><strong>Location:</strong> {product.seller.location}</div>
              <div><strong>Email:</strong> {product.seller.email}</div>
            </div>
          </div>

          {/* Contact Actions */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a 
              href={`tel:${product.seller.phone}`}
              className="btn btn-primary"
            >
              Call Seller
            </a>
            <a 
              href={`mailto:${product.seller.email}?subject=Interested in ${product.title}&body=Hi, I'm interested in your product "${product.title}" listed for $${product.price}.`}
              className="btn btn-secondary"
            >
              Email Seller
            </a>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-2">
        <h3>Description</h3>
        <div style={{ 
          background: 'white', 
          padding: '1.5rem', 
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          marginTop: '1rem',
          lineHeight: '1.6'
        }}>
          {product.description}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;