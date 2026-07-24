import { Link } from "react-router-dom";
import HeroImage from "../assets/images/hero-shopping.png";

import "../styles/pages/home.css";

const Home = () => {
  return (
    <>
      {/* Header */}

      <header className="landing-header">

        <div className="container landing-nav">

          <div className="logo">
            <h2>E-Commerce</h2>
          </div>

          <div className="landing-buttons">

            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>

            <Link to="/register" className="btn btn-primary">
              Register
            </Link>

          </div>

        </div>

      </header>

      {/* Hero */}

      <section className="hero">

        <div className="container hero-content">

          <div className="hero-left">

            <h1>
              Shop Smart.
              <br />
              Save More.
            </h1>

            <p>
              Discover thousands of quality products at affordable prices.
              Enjoy secure payments, fast delivery, and a seamless shopping
              experience.
            </p>

            <div className="hero-buttons">

              <Link to="/login" className="btn btn-primary">
                Get Started
              </Link>

              <Link to="/register" className="btn btn-secondary">
                Create Account
              </Link>

            </div>

          </div>

          <div className="hero-right">

            <img
              src={HeroImage}
              alt="Shopping"
              className="hero-image"
            />

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="section">

        <div className="container">

          <div className="section-title">
            <h2>Why Choose Us?</h2>
          </div>

          <div className="services">

            <div className="service-box">
              <h3>🚚 Free Delivery</h3>
              <p>Free shipping on eligible orders.</p>
            </div>

            <div className="service-box">
              <h3>🔒 Secure Payments</h3>
              <p>100% safe and trusted payment methods.</p>
            </div>

            <div className="service-box">
              <h3>⭐ Quality Products</h3>
              <p>Carefully selected products from trusted sellers.</p>
            </div>

            <div className="service-box">
              <h3>💬 Customer Support</h3>
              <p>Support team available whenever you need help.</p>
            </div>

          </div>

        </div>

      </section>

      {/* About */}

      <section className="about">

        <div className="container">

          <h2>About Our Store</h2>

          <p>
            Our E-Commerce platform is built to provide a simple, secure, and
            enjoyable shopping experience. Browse products, manage your
            wishlist, add items to your cart, and complete your purchase with
            ease.
          </p>

        </div>

      </section>

      {/* Footer */}

      <footer className="landing-footer">

        <div className="container">

          <p>
            © 2026 E-Commerce. All Rights Reserved.
          </p>

        </div>

      </footer>
    </>
  );
};

export default Home;