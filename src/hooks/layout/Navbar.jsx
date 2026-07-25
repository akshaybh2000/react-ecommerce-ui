import { NavLink, Link } from "react-router-dom";
import logo from "../../assets/images/hero-shopping.png";

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="container">

                {/* Logo */}

                <div className="logo">
                    <Link to="/products" className="logo-link">
                        <img src={logo} alt="Logo" className="logo-img" />
                        <span>E-Commerce</span>
                    </Link>
                </div>

                {/* Navigation */}

                <nav className="nav-links">

                    {/* <NavLink
                        to="/home"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Home
                    </NavLink> */}

                    <NavLink
                        to="/products"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Products
                    </NavLink>

                    <NavLink
                        to="/contact"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Contact
                    </NavLink>

                </nav>

                {/* Search */}

                {/* <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search products..."
                    />

                </div> */}

                {/* Right Side */}

                <div className="nav-icons">

                    <Link to="/wishlist" className="nav-icon" title="Wishlist">
                        ❤️
                        <span className="badge-count">5</span>
                    </Link>

                    <Link to="/cart" className="nav-icon" title="Cart">
                        🛒
                        <span className="badge-count">2</span>
                    </Link>

                    <Link to="/orders" className="nav-icon" title="Orders">
                        📦
                    </Link>

                    {/* <button className="nav-icon notification-btn" title="Notifications">
                        🔔
                    </button> */}

                    <Link to="/profile" className="profile-btn">
                        👤 Profile
                    </Link>

                </div>

            </div>
        </header>
    );
};

export default Navbar;