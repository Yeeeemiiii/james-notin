import { projectsData } from '../data/dummyData';

const Projects = () => {
  return (
    <div className="projects-container">
      <h1>Projects</h1>
      
      <div className="three-column-grid">
        {/* Ongoing Column */}
        <div className="project-column">
          <h2>Ongoing</h2>
          {projectsData.ongoing.map(item => (
            <div key={item.id} className="project-item">{item.title}</div>
          ))}
        </div>

        {/* Exhibitions Column */}
        <div className="project-column">
          <h2>Exhibitions / Solo</h2>
          {projectsData.exhibitions.map(item => (
            <div key={item.id} className="project-item">{item.title}</div>
          ))}
        </div>

        {/* Commission Column */}
        <div className="project-column">
          <h2>Commission</h2>
          {projectsData.commission.map(item => (
            <div key={item.id} className="project-item">{item.title}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;