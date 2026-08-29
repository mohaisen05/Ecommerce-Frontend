import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard.jsx';
import './Home.css';

const Home = () => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to BATTECHNO Store</h1>
          <p>Discover the latest technology and top-tier electronics.</p>
          <button className="btn-primary">Shop Now</button>
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;