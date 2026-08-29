import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const isOutOfStock = product.stockQuantity === 0;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <span className={`stock-status ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
          {isOutOfStock ? 'Out of Stock' : 'In Stock'}
        </span>
        <div className="product-actions">
          <Link to={`/products/${product.id}`} className="btn-view">View</Link>
          <button disabled={isOutOfStock} className="btn-add">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;