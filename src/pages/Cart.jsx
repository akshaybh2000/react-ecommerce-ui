import { Link } from "react-router-dom";

import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";

import "../styles/pages/cart.css";

import img1 from "../assets/images/first.avif";
import img2 from "../assets/images/sec.webp";
import img3 from "../assets/images/thrd.jpg";

const cartItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    quantity: 1,
    image: img1,
    description: "Premium wireless headphones with noise cancellation.",
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: 1999,
    quantity: 2,
    image: img2,
    description: "Comfortable running shoes for daily use.",
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Accessories",
    price: 3499,
    quantity: 1,
    image: img3,
    description: "Track your fitness and health activities.",
  },
];

const Cart = () => {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = 99;
  const tax = 199;
  const total = subtotal + shipping + tax;

  return (
    <>
      <Navbar />

      <section className="cart-page">
        <div className="container">
          <h2>Shopping Cart</h2>

          {cartItems.length > 0 ? (
            <div className="cart-wrapper">
              {/* Left */}

              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-card" key={item.id}>
                    <div className="cart-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-content">
                      <div className="cart-category">{item.category}</div>

                      <h3 className="cart-title">{item.name}</h3>

                      <p className="cart-description">{item.description}</p>

                      <div className="cart-price">₹{item.price}</div>

                      <div className="cart-actions">
                        <div className="quantity-control">
                          <button className="quantity-btn">-</button>

                          <span className="quantity-value">
                            {item.quantity}
                          </span>

                          <button className="quantity-btn">+</button>
                        </div>

                        <button className="remove-btn">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right */}

              <div className="cart-summary">
                <h3>Order Summary</h3>

                <div className="summary-item">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="summary-item">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>

                <div className="summary-item">
                  <span>Tax</span>
                  <span>₹{tax}</span>
                </div>

                <div className="summary-total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <div className="cart-buttons">
                  <Link to="/checkout" className="btn btn-primary checkout-btn">
                    Proceed to Checkout
                  </Link>

                  <Link to="/products" className="btn btn-secondary continue-btn">
                    Continue Shopping
                  </Link>
                </div>

                <div className="coupon-box">
                  <label>Coupon Code</label>

                  <div className="coupon-input">
                    <input type="text" placeholder="Enter coupon code" />

                    <button className="btn btn-primary">Apply</button>
                  </div>
                </div>

                <div className="shipping-info">
                  <h4>Shipping Information</h4>

                  <ul>
                    <li>✔ Free shipping on orders above ₹999.</li>
                    <li>✔ Delivery within 3-5 business days.</li>
                    <li>✔ 7 Days Easy Return Policy.</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>

              <h3>Your Cart is Empty</h3>

              <p>Looks like you haven't added any products yet.</p>

              <Link to="/products" className="btn btn-primary">
                Shop Now
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Cart;
