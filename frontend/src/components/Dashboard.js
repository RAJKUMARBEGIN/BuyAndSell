import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    totalViews: 0,
    soldProducts: 0
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchUserProducts();
  }, [user, navigate]);

  const fetchUserProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products/user/my-products');
      const userProducts = response.data.products;
      
      setProducts(userProducts);
      
      // Calculate stats
      const totalProducts = userProducts.length;
      const activeProducts = userProducts.filter(p => p.isAvailable).length;
      const totalViews = userProducts.reduce((sum, p) => sum + p.views, 0);
      const soldProducts = userProducts.filter(p => !p.isAvailable).length;
      
      setStats({
        totalProducts,
        activeProducts,
        totalViews,
        soldProducts
      });
    } catch (error) {
      console.error('Error fetching user products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/products/${productId}`);
        setProducts(products.filter(p => p._id !== productId));
        // Recalculate stats
        const updatedProducts = products.filter(p => p._id !== productId);
        const totalProducts = updatedProducts.length;
        const activeProducts = updatedProducts.filter(p => p.isAvailable).length;
        const totalViews = updatedProducts.reduce((sum, p) => sum + p.views, 0);
        const soldProducts = updatedProducts.filter(p => !p.isAvailable).length;
        
        setStats({
          totalProducts,
          activeProducts,
          totalViews,
          soldProducts
        });
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  const toggleAvailability = async (productId, currentStatus) => {
    try {
      const response = await axios.put(`/api/products/${productId}`, {
        ...products.find(p => p._id === productId),
        isAvailable: !currentStatus
      });
      
      setProducts(products.map(p => 
        p._id === productId 
          ? { ...p, isAvailable: !currentStatus }
          : p
      ));
      
      // Recalculate stats
      const updatedProducts = products.map(p => 
        p._id === productId 
          ? { ...p, isAvailable: !currentStatus }
          : p
      );
      const activeProducts = updatedProducts.filter(p => p.isAvailable).length;
      const soldProducts = updatedProducts.filter(p => !p.isAvailable).length;
      
      setStats(prev => ({
        ...prev,
        activeProducts,
        soldProducts
      }));
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Failed to update product');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <Link to="/add-product" className="btn btn-primary">
          Add New Product
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalProducts}</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.activeProducts}</div>
          <div className="stat-label">Active Listings</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.totalViews}</div>
          <div className="stat-label">Total Views</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.soldProducts}</div>
          <div className="stat-label">Sold/Inactive</div>
        </div>
      </div>

      {/* Products List */}
      <div>
        <h2>My Products</h2>
        
        {loading ? (
          <div className="loading">Loading your products...</div>
        ) : products.length === 0 ? (
          <div className="text-center mt-2">
            <p>You haven't listed any products yet.</p>
            <Link to="/add-product" className="btn btn-primary">
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product._id} className="product-card">
                <div className="product-image">
                  📦
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">${product.price}</p>
                  <div className="product-meta">
                    <div>Category: {product.category}</div>
                    <div>Condition: {product.condition}</div>
                    <div>Views: {product.views}</div>
                    <div>Status: {product.isAvailable ? '✅ Active' : '❌ Inactive'}</div>
                    <div>Posted: {new Date(product.createdAt).toLocaleDateString()}</div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                    <Link 
                      to={`/product/${product._id}`}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                    >
                      View
                    </Link>
                    
                    <Link 
                      to={`/edit-product/${product._id}`}
                      className="btn btn-primary"
                      style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                    >
                      Edit
                    </Link>
                    
                    <button 
                      onClick={() => toggleAvailability(product._id, product.isAvailable)}
                      className={`btn ${product.isAvailable ? 'btn-secondary' : 'btn-primary'}`}
                      style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                    >
                      {product.isAvailable ? 'Mark Sold' : 'Mark Available'}
                    </button>
                    
                    <button 
                      onClick={() => handleDelete(product._id)}
                      className="btn btn-danger"
                      style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;