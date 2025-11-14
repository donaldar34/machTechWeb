// Navigation.jsx
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import CompanyLogo from '../assets/Image/CompanyLogo.png';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExpertiseOpen, setIsExpertiseOpen] = useState(false);

  const expertiseItems = [
    { label: 'Services', value: 'services' },
    { label: 'Capabilities', value: 'capabilities' },
    { label: 'Case Studies', value: 'case-studies' },
    { label: 'Industries', value: 'industries' },
  ];

  const mainNavItems = [
    { label: 'Home', value: 'home' },
    { label: 'About Us', value: 'about' },
    { label: 'Careers', value: 'careers' },
    { label: 'Thought Leadership', value: 'thought-leadership' },
    { label: 'Contact Us', value: 'contact' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setIsExpertiseOpen(false);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer -ml-32 -mr-8 "  onClick={() => handleNavigate('home')}>
            <img 
              src={CompanyLogo} 
              alt="Mach Global Technologies" 
              className="h-20 w-auto"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {mainNavItems.map((item) => {
              if (item.value === 'about') {
                return (
                  <div key="about-expertise-group" className="flex items-center space-x-8">
                    <button
                      onClick={() => handleNavigate('about')}
                      className={`text-secondary-700 hover:text-primary-500 transition-colors ${
                        currentPage === 'about' ? 'text-primary-500 font-medium' : ''
                      }`}
                    >
                      About Us
                    </button>
                    
                    <div className="relative">
                      <button
                        onClick={() => setIsExpertiseOpen(!isExpertiseOpen)}
                        className="flex items-center text-secondary-700 hover:text-primary-500 transition-colors"
                      >
                        Our Expertise
                        <ChevronDown className="ml-1 h-4 w-4" />
                      </button>

                      {isExpertiseOpen && (
                        <div className="absolute top-full mt-2 w-48 bg-white shadow-lg rounded-md py-2">
                          {expertiseItems.map((expertiseItem) => (
                            <button
                              key={expertiseItem.value}
                              onClick={() => handleNavigate(expertiseItem.value)}
                              className={`w-full text-left px-4 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-500 transition-colors ${
                                currentPage === expertiseItem.value ? 'bg-primary-50 text-primary-500' : ''
                              }`}
                            >
                              {expertiseItem.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              }
              
              if (item.value === 'about') return null;
              
              return (
                <button
                  key={item.value}
                  onClick={() => handleNavigate(item.value)}
                  className={`text-secondary-700 hover:text-primary-500 transition-colors ${
                    currentPage === item.value ? 'text-primary-500 font-medium' : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-secondary-700 hover:text-primary-500"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            {mainNavItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavigate(item.value)}
                className={`block w-full text-left py-2 text-secondary-700 hover:text-primary-500 transition-colors ${
                  currentPage === item.value ? 'text-primary-500 font-medium' : ''
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="border-t pt-3">
              <div className="font-medium text-secondary-700 mb-2">Our Expertise</div>
              {expertiseItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNavigate(item.value)}
                  className={`block w-full text-left py-2 pl-4 text-secondary-700 hover:text-primary-500 transition-colors ${
                    currentPage === item.value ? 'text-primary-500 font-medium' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}