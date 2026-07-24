import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="container">

                {/* Logo */}
                <div className="logo">
                    <Link to="/products">E-Commerce</Link>
                </div>

                {/* Navigation */}
                <nav className="nav-links">
                    <NavLink
                        to="/products"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Products
                    </NavLink>
                </nav>

                {/* Search */}
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search products..."
                    />
                </div>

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

                    <Link to="/profile" className="btn btn-secondary">
                        Profile
                    </Link>

                </div>

            </div>
        </header>
    );
};

export default Navbar;