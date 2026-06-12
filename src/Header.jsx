import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "./assets/logo.jpeg"; // Make sure this path matches yours!

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="global-header">
      
      {/* This checks if the current URL is NOT the home page ('/'). 
          If true, it renders the button. */}
      {location.pathname !== '/' && (
        <button onClick={() => navigate(-1)} className="back-button">
        <span className="blink-arrow">&larr;</span>
        </button>
      )}

      {/* Wrapping the logo in a Link so it acts as a "Home" button too */}
      <Link to="/">
        <img src={logo} alt="James Notin Logo" className="site-logo" />
      </Link>
      
    </header>
  );
};

export default Header;