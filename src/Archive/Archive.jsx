import { Link } from 'react-router-dom';
import { archiveData } from '../data/dummyData'; // 1. Import the data here

const Archive = () => {
  return (
    <div className="archive-container">
      <h1>Archive</h1>
      <div className="thumbnail-grid">
        {/* 2. Map through the imported data */}
        {archiveData.map((project) => (
          <Link to={`/archive/${project.id}`} key={project.id} className="thumbnail-card">
            <img src={project.thumbnail} alt={project.title} />
            <p>{project.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Archive;