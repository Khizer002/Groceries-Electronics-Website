import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/Product";
import { addItemToCart } from "../features/cart";
import { Link } from "react-router-dom";
import type { RootState, AppDispatch } from "../app/store";
import "./Product.css";

type Product = {
    id: number;
    name: string;
    price: number;
    img: string;
};

const ProductPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { products, loading, error } = useSelector(
        (state: RootState) => state.products
    );
    const { totalQuantity } = useSelector((state: RootState) => state.cart);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (loading) {
        return (
            <div className="pg-loading">
                <div className="pg-spinner"></div>
                <p className="pg-loading-text">Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pg-error">
                <h3>⚠️ Error Loading Products</h3>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="pg-container">
            {/* Header */}
            <header className="pg-header">
                <div className="pg-inner">
                    <div className="pg-header-content">
                        <div className="pg-logo">
                            <span className="pg-logo-icon">🛒</span>
                            <span className="pg-logo-text">FreshMart</span>
                        </div>
                        <nav className="pg-nav">
                            <Link to="/" className="pg-nav-link active">Home</Link>
                            <Link to="/orders" className="pg-nav-link">Admin</Link>
                            <Link to="/cart" className="pg-cart-btn">
                                <span className="pg-cart-icon">🛍️</span>
                                Cart
                                {totalQuantity > 0 && (
                                    <span className="pg-cart-badge">{totalQuantity}</span>
                                )}
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="pg-hero">
                <div className="pg-inner">
                    <div className="pg-hero-content">
                        <h1 className="pg-hero-title">Fresh Groceries Delivered</h1>
                        <p className="pg-hero-subtitle">
                            Get the freshest products delivered right to your doorstep
                        </p>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="pg-products-section">
                <div className="pg-inner">
                    <div className="pg-section-header">
                        <h2>All Products</h2>
                        <p>{products.length} items available</p>
                    </div>

                    <div className="pg-products-grid">
                        {products.map((product: Product, index: number) => (
                            <div key={product.id} className="pg-product-card" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="pg-product-image-wrapper">
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className="pg-product-image"
                                    />
                                    <div className="pg-product-overlay">
                                        <button
                                            className="pg-quick-add-btn"
                                            onClick={() => dispatch(addItemToCart(product))}
                                        >
                                            Quick Add +
                                        </button>
                                    </div>
                                </div>
                                <div className="pg-product-info">
                                    <h3 className="pg-product-name">{product.name}</h3>
                                    <div className="pg-product-footer">
                                        <p className="pg-product-price">
                                            <span className="pg-currency">PKR</span>
                                            <span className="pg-amount">{product.price.toLocaleString()}</span>
                                        </p>
                                        <Link to={`/product/${product.id}`}>
                                            <button className="pg-btn-view">
                                                View Details →
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="pg-footer">
                <div className="pg-inner">
                    <p>© 2025 FreshMart. Made with ❤️</p>
                </div>
            </footer>
        </div>
    );
};

export default ProductPage;