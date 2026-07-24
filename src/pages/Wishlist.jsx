import { Link } from "react-router-dom";

import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";

import "../styles/pages/wishlist.css";

import img1 from "../assets/images/first.avif";
import img2 from "../assets/images/sec.webp";
import img3 from "../assets/images/thrd.jpg";
import img4 from "../assets/images/4th.jpg";

const wishlist = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: "₹2,499",
    rating: "★★★★☆",
    image: img1,
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: "₹1,999",
    rating: "★★★★★",
    image: img2,
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Accessories",
    price: "₹3,499",
    rating: "★★★★☆",
    image: img3,
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Bags",
    price: "₹1,299",
    rating: "★★★★★",
    image: img4,
  },
];

const Wishlist = () => {
  return (
    <>
      <Navbar />

      <section className="wishlist-page">
        <div className="container">

          <h2>My Wishlist</h2>

          {wishlist.length > 0 ? (
            <div className="wishlist-grid">

              {wishlist.map((item) => (
                <div className="wishlist-card" key={item.id}>

                  <div className="wishlist-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="wishlist-content">

                    <div className="wishlist-category">
                      {item.category}
                    </div>

                    <h3 className="wishlist-title">
                      {item.name}
                    </h3>

                    <div className="wishlist-rating">
                      {item.rating}
                    </div>

                    <div className="wishlist-price">
                      {item.price}
                    </div>

                    <div className="wishlist-actions">

                      <Link
                        to={`/products/${item.id}`}
                        className="btn btn-secondary"
                      >
                        View Product
                      </Link>

                      <button className="btn btn-primary">
                        Add to Cart
                      </button>

                      <button className="btn remove-wishlist">
                        Remove
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="empty-wishlist">

              <div className="empty-wishlist-icon">
                ❤️
              </div>

              <h3>Your Wishlist is Empty</h3>

              <p>
                Save your favourite products here and shop later.
              </p>

              <Link
                to="/products"
                className="btn btn-primary"
              >
                Browse Products
              </Link>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Wishlist;