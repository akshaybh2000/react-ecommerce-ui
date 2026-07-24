import { useParams } from "react-router-dom";

import "../styles/pages/product-details.css";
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
    description: "Premium wireless headphones with noise cancellation.",
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: "₹1,999",
    rating: "★★★★★",
    image: img2,
    description: "Comfortable lightweight running shoes.",
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Accessories",
    price: "₹3,499",
    rating: "★★★★☆",
    image: img3,
    description: "Track your fitness and daily activities.",
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Bags",
    price: "₹1,299",
    rating: "★★★★★",
    image: img4,
    description: "Waterproof backpack with laptop compartment.",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: "₹1,799",
    rating: "★★★★☆",
    image: img5,
    description: "Portable Bluetooth speaker with deep bass.",
  },
  {
    id: 6,
    name: "Casual T-Shirt",
    category: "Clothing",
    price: "₹699",
    rating: "★★★★☆",
    image: img6,
    description: "100% cotton premium quality T-Shirt.",
  },
  {
    id: 7,
    name: "Gaming Mouse",
    category: "Electronics",
    price: "₹1,199",
    rating: "★★★★★",
    image: img7,
    description: "RGB gaming mouse with programmable buttons.",
  },
  {
    id: 8,
    name: "Sports Bottle",
    category: "Fitness",
    price: "₹399",
    rating: "★★★★☆",
    image: img8,
    description: "Leak-proof sports water bottle.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="container product-not-found">
          <h2>Product Not Found</h2>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="product-details-page">
        <div className="container product-details">
          <div className="product-image-section">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-info">
            <span className="product-category">{product.category}</span>

            <h2>{product.name}</h2>

            <div className="product-rating">{product.rating}</div>

            <h3 className="product-price">{product.price}</h3>

            <p className="product-description">{product.description}</p>

            <div className="quantity-box">
              <label>Quantity</label>

              <input type="number" min="1" defaultValue="1" />
            </div>

            <div className="product-actions">
              <button className="btn btn-primary">Add to Cart</button>

              <button className="btn btn-secondary">Add to Wishlist</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProductDetails;
