import { Link } from 'react-router-dom';
import WaveSketch from "./WaveSketch";

const Landing = () => {
  return (
    <div className="landing-container flex-center">
      
      <div className="nav-top">
        <Link to="/projects" className="nav-button">Projects</Link>
      </div>

      <div className="visual-center">
        {/* Replace the placeholder with your live p5 art */}
        <WaveSketch />
      </div>

      <div className="nav-bottom">
        <Link to="/about" className="nav-button">About</Link>
        <Link to="/archive" className="nav-button">Archive</Link>
      </div>

    </div>
  );
};

export default Landing;