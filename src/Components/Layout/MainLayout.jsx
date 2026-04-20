import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = ({ children }) => {
  

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Pulsing gradient background */}
     
      <main className="flex-grow w-full mx-auto  bg-gradient-to-r from-gray-800 to-gray-900">
      <Outlet />
      </main>

      {/* الفوتر */}
        <Footer />
    </div>
  );
};

export default MainLayout;