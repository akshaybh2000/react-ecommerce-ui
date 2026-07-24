import { Link } from "react-router-dom";

import "../styles/pages/products.css";
import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";
import img1 from "../assets/images/first.avif";
import img2 from "../assets/images/sec.webp";
import img3 from "../assets/images/thrd.jpg";
import img4 from "../assets/images/4th.jpg";
import img5 from "../assets/images/5th.jpg";
import img6 from "../assets/images/6th.avif";
import img7 from "../assets/images/7th.avif";
import img8 from "../assets/images/8th.jpg";

const products = [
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
  {
    id: 5,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: "₹1,799",
    rating: "★★★★☆",
    image: img5,
  },
  {
    id: 6,
    name: "Casual T-Shirt",
    category: "Clothing",
    price: "₹699",
    rating: "★★★★☆",
    image: img6,
  },
  {
    id: 7,
    name: "Gaming Mouse",
    category: "Electronics",
    price: "₹1,199",
    rating: "★★★★★",
    image: img7,
  },
  {
    id: 8,
    name: "Sports Bottle",
    category: "Fitness",
    price: "₹399",
    rating: "★★★★☆",
    image: img8,
  },
];

const Products = () => {
  return (
    <>
      <Navbar />

      <section className="products-page">
        <div className="container">
          <div className="products-header">
            <div className="products-title">
              <h2>Our Products</h2>
              <p>Browse all available products</p>
            </div>
          </div>

          {/* Filter */}

          <div className="filter-bar">
            <input type="text" placeholder="Search products..." />

            <select>
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Footwear</option>
              <option>Accessories</option>
            </select>

            <select>
              <option>Sort By</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>

          {/* Products */}

          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-body">
                  <div className="product-category">{product.category}</div>

                  <h3 className="product-name">{product.name}</h3>

                  <div className="product-rating">{product.rating}</div>

                  <div className="product-price">{product.price}</div>

                  <div className="product-buttons">
                    <Link
                      to={`/products/${product.id}`}
                      className="btn btn-secondary"
                    >
                      View
                    </Link>

                    <button className="btn btn-primary">Add Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}

          <div className="pagination">
            <button>1</button>

            <button>2</button>

            <button>3</button>

            <button>Next</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Products;
