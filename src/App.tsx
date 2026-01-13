import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import './App.css';

function Navbar() {
  return (
    <nav style={{ 
      position: 'sticky', 
      top: 0, 
      backgroundColor: 'var(--nav-bg)', 
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid var(--border-color)',
      zIndex: 1000,
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/icon.jpg" alt="SimpleSign Icon" style={{ height: '32px', width: '32px', borderRadius: '8px' }} />
          SimpleSign
        </Link>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/">Home</Link>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms-of-service">Terms</Link>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{ 
      backgroundColor: 'var(--bg-color)', 
      borderTop: '1px solid var(--border-color)', 
      padding: '2rem 0',
      marginTop: 'auto' 
    }}>
      <div className="container text-center" style={{ opacity: 0.7, fontSize: '0.9rem' }}>
        <p className="mb-2">© {new Date().getFullYear()} Zion Studios LLC. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
