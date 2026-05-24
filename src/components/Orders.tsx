import { Link } from "react-router-dom";
import "./Orders.css";

type Order = {
    id: number;
    customer: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        postalCode: string;
        paymentMethod: string;
    };
    items: {
        id: number;
        name: string;
        price: number;
        img: string;
        quantity: number;
    }[];
    total: number;
    orderDate: string;
};

const Orders = () => {

    const password = prompt("Enter Admin Password");

    if (password !== "admin123") {
        return (
            <div
                style={{
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "32px",
                    fontWeight: "bold"
                }}
            >
                ❌ Access Denied
            </div>
        );
    }

    const orders: Order[] = JSON.parse(localStorage.getItem("orders") || "[]");

    return (
        <div className="orders-container">
            <header className="header">
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <span className="logo-icon">🛒</span>
                            <span className="logo-text">FreshMart Admin</span>
                        </div>

                        <nav className="nav">
                            <Link to="/" className="nav-link">Home</Link>
                            <Link to="/orders" className="nav-link active">Orders</Link>
                        </nav>
                    </div>
                </div>
            </header>

            <section className="orders-section">
                <div className="container">
                    <h1 className="orders-title">Customer Orders</h1>

                    {orders.length === 0 ? (
                        <div className="empty-orders">
                            <h2>No Orders Yet</h2>
                            <p>Placed orders will appear here.</p>
                        </div>
                    ) : (
                        <div className="orders-grid">
                            {orders.map((order) => (
                                <div key={order.id} className="order-card">

                                    <div className="order-top">
                                        <h2>Order #{order.id}</h2>
                                        <span>{order.orderDate}</span>
                                    </div>

                                    <div className="customer-info">
                                        <h3>Customer Information</h3>

                                        <p>
                                            <strong>Name:</strong> {order.customer.fullName}
                                        </p>

                                        <p>
                                            <strong>Email:</strong> {order.customer.email}
                                        </p>

                                        <p>
                                            <strong>Phone:</strong> {order.customer.phone}
                                        </p>

                                        <p>
                                            <strong>City:</strong> {order.customer.city}
                                        </p>

                                        <p>
                                            <strong>Address:</strong> {order.customer.address}
                                        </p>

                                        <p>
                                            <strong>Payment:</strong> {order.customer.paymentMethod}
                                        </p>
                                    </div>

                                    <div className="ordered-items">
                                        <h3>Ordered Items</h3>

                                        {order.items.map((item) => (
                                            <div key={item.id} className="ordered-item">

                                                <img
                                                    src={item.img}
                                                    alt={item.name}
                                                />

                                                <div>
                                                    <h4>{item.name}</h4>
                                                    <p>Quantity: {item.quantity}</p>
                                                </div>

                                                <span>
                                                    PKR {(item.price * item.quantity).toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="order-total">
                                        Total: PKR {order.total.toLocaleString()}
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Orders;