import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";

import img1 from "../assets/images/first.avif";
import img2 from "../assets/images/sec.webp";
import img3 from "../assets/images/thrd.jpg";

import "../styles/pages/orders.css";

const orders = [
    {
        id: "#ORD1001",
        image: img1,
        name: "Wireless Headphones",
        date: "20 July 2026",
        price: "₹2,499",
        status: "Delivered",
    },
    {
        id: "#ORD1002",
        image: img2,
        name: "Running Shoes",
        date: "18 July 2026",
        price: "₹1,999",
        status: "Shipped",
    },
    {
        id: "#ORD1003",
        image: img3,
        name: "Smart Watch",
        date: "15 July 2026",
        price: "₹3,499",
        status: "Processing",
    },
];

const Orders = () => {
    return (
        <>
            <Navbar />

            <section className="orders-page">
                <div className="container">

                    <div className="page-header">
                        <h2>My Orders</h2>
                        <p>Track your recent purchases</p>
                    </div>

                    {orders.map((order) => (
                        <div className="order-card" key={order.id}>

                            <div className="order-image">
                                <img src={order.image} alt={order.name} />
                            </div>

                            <div className="order-details">

                                <h3>{order.name}</h3>

                                <p>
                                    <strong>Order ID :</strong> {order.id}
                                </p>

                                <p>
                                    <strong>Order Date :</strong> {order.date}
                                </p>

                                <p className="order-price">{order.price}</p>

                                <span
                                    className={`status ${order.status.toLowerCase()}`}
                                >
                                    {order.status}
                                </span>

                            </div>

                            <div className="order-actions">

                                <button className="btn btn-primary">
                                    Track Order
                                </button>

                                <button className="btn btn-outline">
                                    View Details
                                </button>

                            </div>

                        </div>
                    ))}

                </div>
            </section>

            <Footer />
        </>
    );
};

export default Orders;