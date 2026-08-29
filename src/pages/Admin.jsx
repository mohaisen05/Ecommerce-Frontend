import { useState } from 'react';
import { products as initialProducts } from '../data/products.js';
import { mockOrders } from '../data/orders.js';
import './Admin.css';

const Admin = () => {
  const [products, setProducts] = useState(initialProducts);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleToggleStatus = (id, currentStatus) => {
    if (window.confirm(`Are you sure you want to ${currentStatus ? 'disable' : 'enable'} this product?`)) {
      setProducts(products.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
    }
  };

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return (
        <div className="admin-dashboard">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p>1,245</p>
            </div>
            <div className="stat-card">
              <h3>Total Products</h3>
              <p>{products.length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Orders</h3>
              <p>{mockOrders.length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Sales</h3>
              <p>$12,450</p>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'products') {
      return (
        <div className="admin-products">
          <div className="admin-header-actions">
            <h2>Manage Products</h2>
            <button className="btn-add-product">+ Add New Product</button>
          </div>
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className={!product.isActive ? 'disabled-row' : ''}>
                    <td>{product.id}</td>
                    <td><img src={product.image} alt={product.name} className="admin-img-thumb" /></td>
                    <td>{product.name}</td>
                    <td>${product.price}</td>
                    <td>{product.stockQuantity}</td>
                    <td>
                      <span className={product.isActive ? 'status-active' : 'status-disabled'}>
                        {product.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-edit">Edit</button>
                      <button 
                        className={product.isActive ? 'btn-disable' : 'btn-enable'}
                        onClick={() => handleToggleStatus(product.id, product.isActive)}
                      >
                        {product.isActive ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <nav>
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>Products</button>
          <button>Categories</button>
          <button>Orders</button>
          <button>Users</button>
        </nav>
      </aside>
      <main className="admin-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default Admin;
