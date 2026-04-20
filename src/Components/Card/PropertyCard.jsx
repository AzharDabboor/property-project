import React from 'react';
import { motion } from 'framer-motion';

const PropertyCard = (props) => {
  return (
    <motion.div
      key={props.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: props.index * 0.1 }}
      className="group bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 border border-gray-700 border-opacity-50"
    >
      <div className="h-64 overflow-hidden relative">
        <img 
          src={props.image} 
          alt={props.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-tr-lg text-sm font-bold">
          {props.price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-xl mb-3 text-blue-100 group-hover:text-blue-300 transition-colors">{props.name}</h3>
        <p className="text-gray-300 mb-4 line-clamp-2">{props.description}</p>
        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-xl hover:shadow-lg transition duration-300 transform active:scale-95">
          عرض التفاصيل
        </button>
      </div>
    </motion.div>
  );
};

export default PropertyCard; 