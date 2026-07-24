import Navbar from "../hooks/layout/Navbar";
import Footer from "../hooks/layout/Footer";

import "../styles/pages/profile.css";

const Profile = () => {
    return (
        <>
            <Navbar />

            <section className="profile-page">
                <div className="container">

                    <div className="profile-card">

                        <div className="profile-header">

                            <div className="profile-image">
                                <img
                                    src="https://i.pravatar.cc/200"
                                    alt="Profile"
                                />
                            </div>

                            <div className="profile-info">

                                <h2>Akshay Bharati</h2>

                                <p>Full Stack Developer</p>

                                <span className="member-badge">
                                    Premium Member
                                </span>

                            </div>

                        </div>

                        <div className="profile-content">

                            {/* Personal Details */}

                            <div className="profile-section">

                                <h3>Personal Information</h3>

                                <div className="profile-grid">

                                    <div className="profile-item">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            defaultValue="Akshay Bharati"
                                        />
                                    </div>

                                    <div className="profile-item">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            defaultValue="akshay@gmail.com"
                                        />
                                    </div>

                                    <div className="profile-item">
                                        <label>Phone</label>
                                        <input
                                            type="text"
                                            defaultValue="+91 9876543210"
                                        />
                                    </div>

                                    <div className="profile-item">
                                        <label>City</label>
                                        <input
                                            type="text"
                                            defaultValue="Pune"
                                        />
                                    </div>

                                </div>

                            </div>

                            {/* Address */}

                            <div className="profile-section">

                                <h3>Address</h3>

                                <textarea
                                    rows="4"
                                    defaultValue="Kharadi, Pune, Maharashtra"
                                ></textarea>

                            </div>

                            {/* Buttons */}

                            <div className="profile-buttons">

                                <button className="btn btn-primary">
                                    Save Changes
                                </button>

                                <button className="btn btn-outline">
                                    Change Password
                                </button>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
};

export default Profile;