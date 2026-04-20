import React, { useState, useEffect } from 'react';
import Logo from '/logo.png'
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check scrolling to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md text-gray-900' : 'bg-transparent text-white'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* <a href="#">
            <img src={Logo} width="75" height="75" alt="" />
          </a> */}
          <div className="flex items-center">
           <a href="#">
             <span className={`text-2xl font-bold ${isScrolled ? 'text-indigo-600' : 'text-white'}`}>Nova</span>
           </a>
          </div>

          {/* Navigation links for large screens */}
          <div className="hidden md:flex space-x-8 rtl:space-x-reverse">
            <a href="#" className="font-medium hover:text-indigo-500 transition duration-300">Home</a>
            <a href="#about" className="font-medium hover:text-indigo-500 transition duration-300">About Us</a>
            <a href="#properties" className="font-medium hover:text-indigo-500 transition duration-300">Our Services</a>
            <a href="#features" className="font-medium hover:text-indigo-500 transition duration-300">Features</a>
            <a href="#testimonials" className="font-medium hover:text-indigo-500 transition duration-300">Testimonials</a>
            <a href="#contact" className="font-medium hover:text-indigo-500 transition duration-300">Contact Us</a>
          </div>

          {/* Cart button */}
          <div className="hidden md:flex items-center">
            {/* <button className={`p-2 rounded-full ${isScrolled ? 'bg-indigo-100 text-indigo-600' : 'bg-white bg-opacity-20 text-white'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white text-gray-900 rounded-b-lg shadow-lg py-4 px-2 absolute left-0 right-0 transition-all duration-300">
            <a href="#" className="block py-2 px-4 hover:bg-gray-100 rounded-md">Home</a>
            <a href="#about" className="block py-2 px-4 hover:bg-gray-100 rounded-md">About Us</a>
            <a href="#properties" className="block py-2 px-4 hover:bg-gray-100 rounded-md">Our Services</a>
            <a href="#features" className="block py-2 px-4 hover:bg-gray-100 rounded-md">Features</a>
            <a href="#testimonials" className="block py-2 px-4 hover:bg-gray-100 rounded-md">Testimonials</a>
            <a href="#contact" className="block py-2 px-4 hover:bg-gray-100 rounded-md">Contact Us</a>
            <div className="mt-2 pt-2 border-t border-gray-200">
              {/* <button className="flex items-center w-full py-2 px-4 hover:bg-gray-100 rounded-md">                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Cart</span>
              </button> */}
              
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;