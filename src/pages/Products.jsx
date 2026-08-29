import { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard.jsx';
import './Products.css';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(2000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('');

  const categories = [...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    if (category) {
      result = result.filter(p => p.category === category);
    }
    
    result = result.filter(p => p.price <= maxPrice);
    
    if (inStockOnly) {
      result = result.filter(p => p.stockQuantity > 0);
    }

    const sortedResult = [...result];
    
    if (sortBy === 'price-asc') {
      sortedResult.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sortedResult.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sortedResult.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sortedResult;
  }, [searchTerm, category, maxPrice, inStockOnly, sortBy]);

  const clearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setMaxPrice(2000);
    setInStockOnly(false);
    setSortBy('');
  };

  return (
    <div className="products-page">
      <aside className="filters-sidebar">
        <h3>Filters</h3>
        <div className="filter-group">
          <label>Search</label>
          <input 
            type="text" 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            placeholder="Search products..." 
          />
        </div>
        <div className="filter-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Max Price: ${maxPrice}</label>
          <input 
            type="range" 
            min="0" 
            max="2000" 
            value={maxPrice} 
            onChange={(e) => setMaxPrice(Number(e.target.value))} 
          />
        </div>
        <div className="filter-group checkbox-group">
          <input 
            type="checkbox" 
            id="inStock" 
            checked={inStockOnly} 
            onChange={(e) => setInStockOnly(e.target.checked)} 
          />
          <label htmlFor="inStock">In Stock Only</label>
        </div>
        <div className="filter-group">
          <label>Sort By</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
        <button className="btn-clear" onClick={clearFilters}>Clear Filters</button>
      </aside>
      
      <main className="products-content">
        <div className="products-header">
          <h2>All Products</h2>
          <span>Showing {filteredProducts.length} results</span>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;