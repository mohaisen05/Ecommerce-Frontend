import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="not-found-state">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn-secondary">Back to Products</Link>
      </div>
    );
  }

  const isOutOfStock = product.stockQuantity === 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="product-details-page">
      {showToast && <div className="toast">Added to cart successfully!</div>}
      
      <Link to="/products" className="back-link">← Back to Products</Link>
      
      <div className="details-container">
        <div className="image-section">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="info-section">
          <span className="category-badge">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          
          <span className={`stock-status ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
            {isOutOfStock ? 'Out of Stock' : `In Stock: ${product.stockQuantity} available`}
          </span>
          
          <p className="description">{product.description}</p>
          
          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={isOutOfStock}
              >-</button>
              <span>{quantity}</span>
              <button 
                onClick={() => setQuantity(q => Math.min(product.stockQuantity, q + 1))}
                disabled={isOutOfStock || quantity >= product.stockQuantity}
              >+</button>
            </div>
            
            <button 
              className="btn-add-large"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;