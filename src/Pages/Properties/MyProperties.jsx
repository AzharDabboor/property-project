import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertiesService from '../../services/properties';
import { Loading } from '../../Components';
import { motion } from 'framer-motion';
import SendRequestPopup from '../../Components/Property/SendRequestPopup';

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  // جلب العقارات الخاصة بالمستخدم
  const fetchMyProperties = async (page = 1) => {
    setLoading(true);
    try {
      const response = await  PropertiesService.getMyProperties(page);
      setProperties(response.data);
      setCurrentPage(response.current_page);
      setTotalPages(response.last_page);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب العقارات');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  // تغيير الصفحة
  const handlePageChange = (page) => {
    fetchMyProperties(page);
  };

  // تحويل نوع العقار إلى نص عربي
  const getPropertyTypeText = (type) => {
    switch (type) {
      case 'sale':
        return 'بيع';
      case 'rent':
        return 'إيجار';
      case 'auction':
        return 'مزاد';
      default:
        return type;
    }
  };

  // تحويل حالة العقار إلى نص عربي
  const getPropertyStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'متاح';
      case 'sold':
        return 'تم البيع';
      case 'rented':
        return 'تم التأجير';
      default:
        return status;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">عقاراتي</h1>
          <Link
            to="/add-properties"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            إضافة عقار جديد 
          </Link>
          <Link
            to="/my-purchase/buyer"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            طلبات الشراء  
          </Link>
          <Link
            to="/my-purchase/seller"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            طلبات البيع 
          </Link>
        </div>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        {loading ? (
          <Loading/>
        ) : properties.length === 0 ? (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">لا توجد عقارات خاصة بك حالياً</p>
            <Link
              to="/dashboard/add-property"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              إضافة عقار جديد
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className=" rounded-lg shadow-md overflow-hidden"
                >
                  <div className="relative h-48">
                    {property.images && property.images.length > 0 ? (
                      <img
                        src={`${import.meta.env.VITE_API_URL_STORAGE}${property.images[0].image_path}`}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <p className="text-gray-500">لا توجد صورة</p>
                      </div>
                    )}
                    <div className="absolute top-0 left-0 bg-blue-500 text-white px-2 py-1 m-2 rounded">
                      {getPropertyTypeText(property.type)}
                    </div>
                    <div className={`absolute top-0 right-0 px-2 py-1 m-2 rounded ${
                      property.status === 'sold' ? 'bg-red-500' : 
                      property.status === 'rented' ? 'bg-orange-500' : 'bg-green-500'
                    } text-white`}>
                      {getPropertyStatusText(property.status)}
                    </div>
                  </div>
                  <div className="p-4">
                    <h2 className="text-xl font-semibold mb-2">{property.title}</h2>
                    <p className="text-gray-600 mb-2 line-clamp-2">{property.description}</p>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">
                        <i className="fas fa-map-marker-alt ml-1"></i>
                        {property.location}
                      </span>
                      <span className="font-bold text-blue-600">{property.price} $</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <span>{property.rooms} غرف</span>
                      <span>{property.bathrooms} حمامات</span>
                      <span>{property.area} م²</span>
                    </div>
                    <Link
                      to={`/properties/${property.id}`}
                      className="block text-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full mb-2"
                    >
                      عرض التفاصيل
                    </Link>
                    <button
                      onClick={() => { setSelectedPropertyId(property.id); setShowRequestPopup(true); }}
                      className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                    >
                      إرسال طلب إلى المشرف
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* ترقيم الصفحات */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <nav className="flex items-center">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`mx-1 px-3 py-1 rounded ${
                      currentPage === 1
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    السابق
                  </button>
                  
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handlePageChange(index + 1)}
                      className={`mx-1 px-3 py-1 rounded ${
                        currentPage === index + 1
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`mx-1 px-3 py-1 rounded ${
                      currentPage === totalPages
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    التالي
                  </button>
                </nav>
              </div>
            )}
            {/* Popup إرسال الطلب */}
            {showRequestPopup && selectedPropertyId && (
              <SendRequestPopup
                propertyId={selectedPropertyId}
                onClose={() => setShowRequestPopup(false)}
                onSuccess={() => {}}
              />
            )}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default MyProperties;