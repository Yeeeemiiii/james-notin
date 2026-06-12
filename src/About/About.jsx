import { aboutData } from '../data/dummyData';

const About = () => {
  return (
    <div className="about-container">
      
      {/* Left Column (Statement & Publications) */}
      <div className="left-column">
        <div className="artist-statement">
          {/* <h2>Statement</h2> */}
          <p>{aboutData.statement}</p>
        </div>
        
        {/* ... (Your publications and document links here) ... */}
      </div>

      {/* Right Column (Bio) */}
      <div className="right-column">
        
        {/* ADD THIS IMAGE TAG RIGHT HERE */}
        <img 
          src={aboutData.profileImage} 
          alt="James Notin" 
          className="profile-image" 
        />
        
        <div className="bio-section">
          {/* <h2>Biography</h2> */}
          <p>{aboutData.bio}</p>
        </div>
        
      </div>

    </div>
  );
};

export default About;