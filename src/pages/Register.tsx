import { Link, useNavigate } from "react-router-dom";
import "../styles/pages/login.css";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // Register API

    navigate("/login");
  };

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-title">Create Account</h2>
          <p className="login-subtitle">Register to start shopping</p>
        </div>

        <form onSubmit={handleRegister} className="login-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Confirm your password"
            />
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>I agree to the Terms & Conditions</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary login-btn">
            Register
          </button>
        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <button className="btn social-btn">Continue with Google</button>

        <p className="register-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
