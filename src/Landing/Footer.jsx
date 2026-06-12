import { Link } from 'react-router-dom';

const Footer = () => {
  // This automatically grabs the current year so you never have to update it manually!
  const currentYear = new Date().getFullYear();

  return (
    <footer className="global-footer">
      <div className="footer-content">
        <p>&copy; {currentYear} James Notin. All rights reserved.</p>
        <div className="footer-links">
          {/* We set this up as a Link in case you want to build an actual Impressum page later */}
          <Link to="/impressum" className="footer-link">Impressum</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;