import { Link } from 'react-router-dom';
import logo from './assets/logo.jpeg'; // Update this path to where you save the image

const Header = () => {
  return (
    <header className="global-header">
      <Link to="/" className="logo-link">
        <img src={logo} alt="James Notiin Logo" className="site-logo" />
      </Link>
    </header>
  );
};

export default Header;