import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Footer from './Landing/Footer';
import Landing from './Landing/Hero';
import About from './About/About';
import Projects from './Projects/Projects';
import Archive from './Archive/Archive';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* The Header (Logo) stays persistent across all pages */}
        <Header />
        
        <main className="main-content" style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/archive" element={<Archive />} />
          </Routes>
        </main>


        <Footer />
        
      </div>
    </Router>
  );
}

export default App;