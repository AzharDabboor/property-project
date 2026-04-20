import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-600 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-lg rounded-xl p-8 max-w-md w-full shadow-xl"
      >
        <h1 className="text-6xl font-bold text-white text-center mb-4">404</h1>
        <p className="text-xl text-white/80 text-center mb-6">الصفحة غير موجودة</p>
        <Link
          to="/"
          className="block w-full bg-white text-blue-600 hover:bg-blue-50 text-center font-medium py-3 px-4 rounded-lg transition-colors duration-200"
        >
          العودة للصفحة الرئيسية
        </Link>
      </motion.div>
    </div>
  );
}