import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pages/checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const placeOrder = () => {
    setShowModal(true);
  };
  return (
    <>
      <Navbar />

      <section className="checkout-page">
        <div className="container">

          <h2>Checkout</h2>

          <div className="checkout-wrapper">

            {/* Checkout Form */}

            <form className="checkout-form">

              {/* Shipping */}

              <div className="checkout-section">

                <h3>Shipping Information</h3>

                <div className="form-row">

                  <div>
                    <label>First Name</label>
                    <input type="text" placeholder="Enter first name" />
                  </div>

                  <div>
                    <label>Last Name</label>
                    <input type="text" placeholder="Enter last name" />
                  </div>

                </div>

                <div className="form-row">

                  <div>
                    <label>Email</label>
                    <input type="email" placeholder="Enter email" />
                  </div>

                  <div>
                    <label>Phone</label>
                    <input type="text" placeholder="Enter mobile number" />
                  </div>

                </div>

                <label>Address</label>

                <textarea placeholder="Enter complete address"></textarea>

                <div className="form-row">

                  <div>
                    <label>City</label>
                    <input type="text" placeholder="City" />
                  </div>

                  <div>
                    <label>Pincode</label>
                    <input type="text" placeholder="Pincode" />
                  </div>

                </div>

              </div>

              {/* Payment */}

              <div className="checkout-section">

                <h3>Payment Method</h3>

                <div className="payment-method">

                  <label className="payment-option">
                    <input type="radio" name="payment" defaultChecked />
                    Cash on Delivery
                  </label>

                  <label className="payment-option">
                    <input type="radio" name="payment" />
                    Credit / Debit Card
                  </label>

                  <label className="payment-option">
                    <input type="radio" name="payment" />
                    UPI Payment
                  </label>

                  <label className="payment-option">
                    <input type="radio" name="payment" />
                    Net Banking
                  </label>

                </div>

              </div>

            </form>

            {/* Order Summary */}

            <div className="order-summary">

              <h3>Order Summary</h3>

              <div className="summary-product">
                <span className="summary-product-name">
                  Wireless Headphones ×1
                </span>

                <span>₹2,499</span>
              </div>

              <div className="summary-product">
                <span className="summary-product-name">
                  Running Shoes ×2
                </span>

                <span>₹3,998</span>
              </div>

              <div className="summary-product">
                <span className="summary-product-name">
                  Shipping
                </span>

                <span>₹99</span>
              </div>

              <div className="summary-product">
                <span className="summary-product-name">
                  Tax
                </span>

                <span>₹199</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>₹6,795</span>
              </div>

              {/* Coupon */}

              <div className="checkout-coupon">

                <input
                  type="text"
                  placeholder="Coupon Code"
                />

                <button className="btn btn-outline">
                  Apply
                </button>

              </div>

              <button
                className="btn btn-primary place-order-btn"
                onClick={placeOrder}
                type="button"
              >
                Place Order
              </button>

              {/* Security */}

              <div className="checkout-security">

                <p>🔒 100% Secure Payment</p>

                <p>🚚 Free Shipping Above ₹999</p>

                <p>↩️ 7 Days Easy Return</p>

              </div>

            </div>

          </div>

        </div>
      </section>

      <Footer />
      {showModal && (
        <div className="modal-overlay">

          <div className="success-modal">

            <div className="success-icon">
              ✅
            </div>

            <h2>Order Placed Successfully!</h2>

            <p>
              Thank you for shopping with us.
              <br />
              Your order has been placed successfully.
            </p>

            <div className="modal-buttons">

              <button
                className="btn btn-outline"
                onClick={() => {
                  setShowModal(false);
                  navigate("/products");
                }}
              >
                Continue Shopping
              </button>

              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowModal(false);
                  navigate("/contacts");
                }}
              >
                Go Contact
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default Checkout;