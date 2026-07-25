import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";

import "../styles/pages/contact.css";

const Contact = () => {
    return (
        <>
            <Navbar />

            <section className="contact-page">
                <div className="container">

                    <div className="contact-header">
                        <h1>Contact Us</h1>
                        <p>
                            We'd love to hear from you. Send us your queries,
                            suggestions or feedback.
                        </p>
                    </div>

                    <div className="contact-wrapper">

                        {/* Contact Form */}

                        <div className="contact-form">

                            <h2>Send Message</h2>

                            <form>

                                <div className="form-row">

                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter your name"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                </div>

                                <div className="form-group">
                                    <label>Subject</label>

                                    <input
                                        type="text"
                                        placeholder="Enter subject"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Message</label>

                                    <textarea
                                        rows="6"
                                        placeholder="Write your message..."
                                    ></textarea>
                                </div>

                                <button className="btn btn-primary">
                                    Send Message
                                </button>

                            </form>

                        </div>

                        {/* Contact Info */}

                        <div className="contact-info">

                            <h2>Get In Touch</h2>

                            <div className="info-box">
                                <h4>📍 Address</h4>
                                <p>Pune, Maharashtra, India</p>
                            </div>

                            <div className="info-box">
                                <h4>📧 Email</h4>
                                <p>support@ecommerce.com</p>
                            </div>

                            <div className="info-box">
                                <h4>📞 Phone</h4>
                                <p>+91 9876543210</p>
                            </div>

                            <div className="info-box">
                                <h4>🕒 Working Hours</h4>
                                <p>Monday - Saturday</p>
                                <p>9:00 AM - 7:00 PM</p>
                            </div>

                        </div>

                    </div>

                    {/* Google Map */}

                    <div className="map-section">

                        <h2>Our Location</h2>

                        <iframe
                            title="Google Map"
                            src="https://www.google.com/maps?q=Pune&output=embed"
                            loading="lazy"
                        ></iframe>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
};

export default Contact;