import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpCircle } from 'lucide-react';
import { COMPANY_NAME, COMPANY_NAME_AR, NAVIGATION_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary/95 backdrop-blur-sm shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-accent p-2 rounded-lg text-white group-hover:bg-white group-hover:text-accent transition-colors">
              <ArrowUpCircle size={28} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold leading-none ${isScrolled ? 'text-white' : 'text-white'}`}>
                {COMPANY_NAME_AR}
              </span>
              <span className={`text-xs font-light tracking-wider ${isScrolled ? 'text-gray-300' : 'text-gray-200'}`}>
                {COMPANY_NAME}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold relative transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-accent' : 'text-gray-100 hover:text-white'
                } after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-accent after:-bottom-1 after:left-0 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-right`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="bg-accent hover:bg-sky-400 text-white px-5 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-lg shadow-sky-900/20"
            >
              اطلب عرض سعر
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-primary/95 backdrop-blur-md border-t border-gray-800 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-lg font-medium p-2 rounded-md ${
                location.pathname === link.path ? 'bg-gray-800 text-accent' : 'text-gray-200 hover:bg-gray-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-accent text-white text-center py-3 rounded-lg font-bold mt-2"
          >
            اطلب عرض سعر
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;