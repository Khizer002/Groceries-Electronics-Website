import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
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
    delivered?: boolean;
};

const Orders = () => {

    const hasAccess = useRef(false);

    if (!hasAccess.current) {

        const password = prompt("Enter Admin Password");

        if (password === "admin123") {
            hasAccess.current = true;
        } else {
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
    }

    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const savedOrders = JSON.parse(
            localStorage.getItem("orders") || "[]"
        );

        setOrders(savedOrders);
    }, []);

    const markAsDelivered = (id: number) => {

        const updatedOrders = orders.map((order) => {
            if (order.id === id) {
                return {
                    ...order,
                    delivered: true
                };
            }

            return order;
        });

        setOrders(updatedOrders);

        localStorage.setItem(
            "orders",
            JSON.stringify(updatedOrders)
        );
    };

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
                            <Link to="/Product" className="nav-link">
                                Home
                            </Link>

                            <Link to="/orders" className="nav-link active">
                                Orders
                            </Link>
                        </nav>

                    </div>
                </div>
            </header>

            <section className="orders-section">
                <div className="container">

                    <h1 className="orders-title">
                        Customer Orders
                    </h1>

                    {orders.length === 0 ? (

                        <div className="empty-orders">
                            <h2>No Orders Yet</h2>
                            <p>Placed orders will appear here.</p>
                        </div>

                    ) : (

                        <div className="orders-grid">

                            {orders.map((order) => (

                                <div
                                    key={order.id}
                                    className="order-card"
                                >

                                    <div className="order-top">
                                        <h2>
                                            Order #{order.id}
                                        </h2>

                                        <span>
                                            {order.orderDate}
                                        </span>
                                    </div>

                                    <div className="customer-info">

                                        <h3>
                                            Customer Information
                                        </h3>

                                        <p>
                                            <strong>Name:</strong>
                                            {" "}
                                            {order.customer.fullName}
                                        </p>

                                        <p>
                                            <strong>Email:</strong>
                                            {" "}
                                            {order.customer.email}
                                        </p>

                                        <p>
                                            <strong>Phone:</strong>
                                            {" "}
                                            {order.customer.phone}
                                        </p>

                                        <p>
                                            <strong>City:</strong>
                                            {" "}
                                            {order.customer.city}
                                        </p>

                                        <p>
                                            <strong>Address:</strong>
                                            {" "}
                                            {order.customer.address}
                                        </p>

                                        <p>
                                            <strong>Payment:</strong>
                                            {" "}
                                            {order.customer.paymentMethod}
                                        </p>

                                    </div>

                                    <div className="ordered-items">

                                        <h3>
                                            Ordered Items
                                        </h3>

                                        {order.items.map((item) => (

                                            <div
                                                key={item.id}
                                                className="ordered-item"
                                            >

                                                <img
                                                    src={item.img}
                                                    alt={item.name}
                                                />

                                                <div>
                                                    <h4>
                                                        {item.name}
                                                    </h4>

                                                    <p>
                                                        Quantity:
                                                        {" "}
                                                        {item.quantity}
                                                    </p>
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

                                    <div
                                        style={{
                                            marginTop: "20px"
                                        }}
                                    >

                                        {order.delivered ? (

                                            <button
                                                style={{
                                                    background: "green",
                                                    color: "white",
                                                    border: "none",
                                                    padding: "12px 20px",
                                                    borderRadius: "8px",
                                                    fontWeight: "bold",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                ✅ Delivered
                                            </button>

                                        ) : (

                                            <button
                                                onClick={() =>
                                                    markAsDelivered(order.id)
                                                }
                                                style={{
                                                    background: "#ff9800",
                                                    color: "white",
                                                    border: "none",
                                                    padding: "12px 20px",
                                                    borderRadius: "8px",
                                                    fontWeight: "bold",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                Mark As Delivered
                                            </button>

                                        )}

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