import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PurchaseService from '../../services/purchase';
import { toast } from 'react-toastify';

const MyPurchaseRequests = () => {
  const [purchaseRequests, setPurchaseRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // جلب طلبات البيع الخاصة بالمستخدم
  const fetchMyPurchaseRequests = async (page = 1) => {
    setLoading(true);
    try {
      const response = await PurchaseService.getMyPurchaseRequestSeller(page);
      console.log(response);
      setPurchaseRequests(response.purchase_requests.data);
      setCurrentPage(response.purchase_requests.current_page);
      setTotalPages(response.purchase_requests.last_page);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب طلبات الشراء');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPurchaseRequests();
  }, []);

  const handlePageChange = (page) => {
    fetchMyPurchaseRequests(page);
  };

  // تحديث حالة طلب الشراء
  const handleStatusUpdate = async (requestId, status) => {
    try {
      setUpdatingStatus(true);
      await PurchaseService.updatePurchaseRequestStatus(requestId, status);
      toast.success('تم تحديث حالة الطلب بنجاح');
      fetchMyPurchaseRequests(currentPage); // تحديث القائمة
    } catch (err) {
      toast.error(err.message || 'حدث خطأ أثناء تحديث حالة الطلب');
    } finally {
      setUpdatingStatus(false);
    }
  };

  // تحريك العناصر عند ظهورها
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  // تصميم الدوائر المتحركة في الخلفية
  const circles = Array.from({ length: 8 }).map((_, index) => (
    <motion.div
      key={index}
      className="absolute rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-20"
      style={{
        width: `${Math.random() * 300 + 50}px`,
        height: `${Math.random() * 300 + 50}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        zIndex: 0
      }}
      animate={{
        x: [0, Math.random() * 100 - 50],
        y: [0, Math.random() * 100 - 50],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    />
  ));

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      {/* الدوائر المتحركة في الخلفية */}
      {circles}
      
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">طلبات البيع الخاصة بي</h1>
          <p className="text-gray-600">عرض جميع طلبات البيع التي قمت بتقديمها</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
            role="alert"
          >
            <span className="block sm:inline">{error}</span>
          </motion.div>
        ) : purchaseRequests?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-8 bg-white bg-opacity-60 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg"
          >
            <p className="text-gray-600 mb-4">لا توجد طلبات شراء حالياً</p>
            <Link
              to="/properties"
              className="inline-block px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium text-sm rounded-lg shadow-md hover:shadow-lg transition duration-300 ease-in-out"
            >
              تصفح العقارات المتاحة
            </Link>
          </motion.div>
        ) : (
          <>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {purchaseRequests?.map((request) => (
                <motion.div
                  key={request.id}
                  variants={itemVariants}
                  className="bg-white bg-opacity-60 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{request.property.title}</h3>
                    <div className="flex items-center mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : request.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {request.status === 'pending' ? 'قيد الانتظار' : request.status === 'approved' ? 'تمت الموافقة' : 'مرفوض'}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-2">{request.property.description}</p>
                    <div className="flex justify-between items-center text-gray-700">
                      <span className="font-bold text-blue-600">{request.property.price} $</span>
                      <span>{new Date(request.created_at).toLocaleDateString('ar-EG')}</span>
                    </div>
                  </div>
                  <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-2 justify-between items-center">
                      <Link
                        to={`/my-purchase/${request.id}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors duration-300 font-medium"
                      >
                        عرض تفاصيل العقار
                      </Link>
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatusUpdate(request.id, 'approved')}
                            disabled={updatingStatus}
                            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors duration-300 disabled:opacity-50"
                          >
                            قبول
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(request.id, 'rejected')}
                            disabled={updatingStatus}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors duration-300 disabled:opacity-50"
                          >
                            رفض
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* ترقيم الصفحات */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
                  >
                    التالي
                  </button>
                  
                  {[...Array(totalPages).keys()].map(page => (
                    <button
                      key={page + 1}
                      onClick={() => handlePageChange(page + 1)}
                      className={`relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium ${currentPage === page + 1 ? 'bg-blue-50 border-blue-500 text-blue-600 z-10' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      {page + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
                  >
                    السابق
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MyPurchaseRequests;