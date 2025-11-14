// App.jsx
import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Capabilities from './pages/Capabilities';
import CaseStudies from './pages/CaseStudies';
import Industries from './pages/Industries';
import Careers from './pages/Careers';
import ThoughtLeadership from './pages/ThoughtLeadership';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'capabilities':
        return <Capabilities />;
      case 'case-studies':
        return <CaseStudies />;
      case 'industries':
        return <Industries />;
      case 'careers':
        return <Careers />;
      case 'thought-leadership':
        return <ThoughtLeadership />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="pt-20">
        {renderPage()}
      </main>
      <footer className="bg-secondary-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Mach Global Technologies</h3>
              <p className="text-secondary-400 text-sm">
                Trusted partner for aerospace and defense certification engineering.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Our Expertise</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('services')}>Services</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('capabilities')}>Capabilities</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('case-studies')}>Case Studies</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('industries')}>Industries</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('about')}>About Us</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('careers')}>Careers</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('thought-leadership')}>Thought Leadership</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('contact')}>Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li>info@machglobaltech.com</li>
                <li>www.machglobaltech.com</li>
                <li>India | Australia</li>
                <li>Europe (Coming 2025)</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-secondary-800 text-center text-sm text-secondary-400">
            <p>&copy; {new Date().getFullYear()} Mach Global Technologies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;