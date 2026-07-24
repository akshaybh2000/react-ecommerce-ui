import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="container footer-top">

                <div className="footer-grid">

                    {/* About */}
                    <div className="footer-column footer-about">
                        <h3>E-Commerce</h3>
                        <p>
                            Your trusted online shopping destination with quality
                            products, secure payments and fast delivery.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h3>Quick Links</h3>

                        <ul>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/cart">Cart</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/login">Logout</Link></li>
                        </ul>
                    </div>

                    {/* Customer */}
                    <div className="footer-column">
                        <div className="footer-column footer-contact">
                            <h3>Contact</h3>

                            <p>Email : support@ecommerce.com</p>
                            <p>Phone : +91 9876543210</p>
                            <p>Pune, Maharashtra</p>
                        </div>
                    </div>

                    {/* Contact */}


                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} E-Commerce. All Rights Reserved.</p>
            </div>

        </footer>
    );
};

export default Footer;