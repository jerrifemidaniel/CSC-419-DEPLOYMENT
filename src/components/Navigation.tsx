import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, Mail } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    if (!isHome) {
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-gray-900">
           
         
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            {isHome && (
              <>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-700 hover:text-teal-600 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Projects</span>
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center space-x-1 text-gray-700 hover:text-teal-600 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
