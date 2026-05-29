import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProducts } from "../features/Product";
import { addItemToCart } from "../features/cart";
import type { RootState, AppDispatch } from "../app/store";
import "./Home.css";

type Product = {
  id: number;
  name: string;
  price: number;
  img: string;
};

const categories = [
  { icon: "🥬", title: "Vegetables", items: "82 Items" },
  { icon: "🍎", title: "Fruits", items: "45 Items" },
  { icon: "🥛", title: "Dairy", items: "24 Items" },
  { icon: "🍞", title: "Bakery", items: "18 Items" },
  { icon: "🍿", title: "Snacks", items: "56 Items" }
];

const reviews = [
  {
    name: "Sarah J.",
    role: "Home Maker",
    text: "The freshness of the vegetables is unmatched. Amazing quality and super fast delivery.",
  },
  {
    name: "Ahmed K.",
    role: "Chef",
    text: "Best grocery delivery service I’ve used. Premium products and beautiful packaging.",
  },
  {
    name: "Maria L.",
    role: "Fitness Enthusiast",
    text: "Fresh dairy and organic fruits every time. Highly recommended!",
  },
];

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { products, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  const { totalQuantity } = useSelector(
    (state: RootState) => state.cart
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p className="loading-text">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>Error Loading Products</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="home-container">

      {/* HEADER */}
      <header className="header" style={{padding:0}}>
        <div className="container">
          <div className="header-content">

            <div className="logo">
              <span className="logo-icon">🛒</span>
              <span className="logo-text" style={{fontWeight:"800"}}>FreshMart</span>
            </div>

            <nav className="nav">
              <Link to="/" className="nav-link active">
                Home
              </Link>

                <Link to="/Product" className="nav-link" style={{color:"#6b7280"}}>Products</Link>
              <a href="#about" className="nav-link" style={{color:"#6b7280"}}>
                About
              </a>

              <a href="#reviews" className="nav-link" style={{color:"#6b7280"}}>
                Reviews
              </a>

              <Link to="/cart" className="cart-btn">
                <span className="cart-icon">🛍️</span>
                Cart

                {totalQuantity > 0 && (
                  <span className="cart-badge">
                    {totalQuantity}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-blur hero-blur-1"></div>
        <div className="hero-blur hero-blur-2"></div>

        <div className="container hero-grid">

          <div className="hero-content">
            <div className="hero-badge">
              🌿 100% Organic & Fresh
            </div>

            <h1 className="hero-title">
              Fresh Groceries Delivered
              <span> To Your Doorstep</span>
            </h1>

            <p className="hero-subtitle">
              Experience premium organic groceries with fast delivery and unbeatable freshness.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">
              <Link to="/Product" className="nav-link" style={{ color: "white" }}>
  Shop Now
</Link>
              </button>

              <button className="btn-secondary">
                Explore Categories
              </button>
            </div>

            <div className="hero-stats">

              <div className="stat-card">
                <h3>24/7</h3>
                <p>Delivery</p>
              </div>

              <div className="stat-card">
                <h3>10K+</h3>
                <p>Customers</p>
              </div>

              <div className="stat-card">
                <h3>99%</h3>
                <p>Satisfaction</p>
              </div>

            </div>
          </div>

          <div className="hero-image-side">

            <div className="floating-card card-1">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e"
                alt=""
              />
              <h4>Organic Vegetables</h4>
              <p>PKR 450</p>
            </div>

            <div className="floating-card card-2">
              <img
                src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2"
                alt=""
              />
              <h4>Fresh Fruits</h4>
              <p>PKR 650</p>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" id="categories">
        <div className="container">

          <div className="section-header">
            <h2>Shop By Categories</h2>
            <p>Find your favorite essentials</p>
          </div>

          <div className="categories-grid">
            {categories.map((category, index) => (
              <div className="category-card" key={index}>
                <div className="category-icon">
                  {category.icon}
                </div>

                <h3>{category.title}</h3>
                <p>{category.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div className="container">

          <div className="section-header">
            <h2>Best Selling Products</h2>
            <p>{products.length} Products Available</p>
          </div>

          <div className="products-grid">
           {products
    .filter((product: Product) =>
      [11, 12, 14].includes(product.id)
    )
    .map((product: Product, index: number) => (
              <div
                key={product.id}
                className="product-card"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >

                <div className="product-image-wrapper">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="product-image"
                  />

                  <div className="product-overlay">
                    <button
                      className="quick-add-btn"
                      onClick={() =>
                        dispatch(addItemToCart(product))
                      }
                    >
                      Quick Add +
                    </button>
                  </div>
                </div>

                <div className="product-info">
                  <h3 className="product-name">
                    {product.name}
                  </h3>

                  <div className="product-footer">

                    <p className="product-price">
                      <span className="currency">
                        PKR
                      </span>

                      <span className="amount">
                        {product.price.toLocaleString()}
                      </span>
                    </p>

                    <Link to={`/product/${product.id}`}>
                      <button className="btn-view">
                        View →
                      </button>
                    </Link>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="container about-grid">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e"
              alt=""
            />

            <div className="experience-badge">
              10+ Years
            </div>
          </div>

          <div className="about-content">

            <h2>Why Choose FreshMart?</h2>

            <p>
              We bring premium farm-fresh groceries directly to your home with unmatched quality and lightning-fast delivery.
            </p>

            <div className="features-list">

              <div className="feature-item">
                ✅ Fresh Products
              </div>

              <div className="feature-item">
                🚚 Fast Delivery
              </div>

              <div className="feature-item">
                💰 Best Prices
              </div>

              <div className="feature-item">
                🌿 Organic Quality
              </div>

            </div>

            <div className="about-stats">

              <div className="about-stat">
                <h3>10K+</h3>
                <p>Customers</p>
              </div>

              <div className="about-stat">
                <h3>500+</h3>
                <p>Products</p>
              </div>

              <div className="about-stat">
                <h3>24/7</h3>
                <p>Support</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section">
        <div className="container">

          <div className="section-header">
            <h2>Fresh From Our Store</h2>
            <p>Premium quality products daily</p>
          </div>

          <div className="gallery-grid">

            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e"
              alt=""
            />

            <img
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9"
              alt=""
            />

            <img
              src="https://images.unsplash.com/photo-1506617564039-2f3b650b7010"
              alt=""
            />

            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
              alt=""
            />

          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="container">

          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <p>Trusted by thousands</p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <div className="review-card" key={index}>

                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="review-text">
                  "{review.text}"
                </p>

                <div className="review-user">
                  <div className="review-avatar">
                    👤
                  </div>

                  <div>
                    <h4>{review.name}</h4>
                    <p>{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <div className="container">

          <div className="newsletter-box">

            <div>
              <h2>Get Fresh Deals Weekly</h2>

              <p>
                Subscribe for premium offers and discounts.
              </p>
            </div>

            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
              />

              <button>
                Subscribe
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 FreshMart. Made with ❤️</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
