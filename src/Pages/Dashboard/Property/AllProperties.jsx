import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertiesService from '../../../services/properties';

const AllProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    type: '',
    min_price: '',
    max_price: '',
    location: '',
    status: ''
  });

  // تحميل العقارات
  const loadProperties = async () => {
    try {
      setLoading(true);
      const response = await PropertiesService.getAllProperties(filters, currentPage);
      setProperties(response.data);
      setTotalPages(response.last_page);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب العقارات');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, [currentPage, filters]);

  // معالجة تغيير الفلاتر
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(1);
  };

  // معالجة تغيير الصفحة
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // تغيير حالة العقار
  const togglePropertyStatus = async (propertyId, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      await PropertiesService.updatePropertyStatus(propertyId, newStatus);
      
      // تحديث الحالة في القائمة
      setProperties(prev => prev.map(property => 
        property.id === propertyId 
          ? { ...property, status: newStatus }
          : property
      ));
    } catch {
      setError('حدث خطأ أثناء تغيير حالة العقار');
    }
  };

  // حذف العقار
  const deleteProperty = async (propertyId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا العقار؟')) {
      try {
        await PropertiesService.deleteProperty(propertyId);
        setProperties(prev => prev.filter(property => property.id !== propertyId));
      } catch {
        setError('حدث خطأ أثناء حذف العقار');
      }
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      {/* رأس الصفحة */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">إدارة العقارات</h1>
          <p className="text-gray-600">عرض وإدارة جميع العقارات في النظام</p>
        </div>
        <Link
          to="/dashboard/add-property"
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          إضافة عقار جديد
        </Link>
      </div>

      {/* قسم الفلترة */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 animate-fade-in-delay">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">فلترة العقارات</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              نوع العقار
            </label>
            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="">الكل</option>
              <option value="sale">بيع</option>
              <option value="rent">إيجار</option>
              <option value="auction">مزاد</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              الحد الأدنى للسعر
            </label>
            <input
              type="number"
              name="min_price"
              value={filters.min_price}
              onChange={handleFilterChange}
              placeholder="الحد الأدنى"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              الحد الأقصى للسعر
            </label>
            <input
              type="number"
              name="max_price"
              value={filters.max_price}
              onChange={handleFilterChange}
              placeholder="الحد الأقصى"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              الموقع
            </label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              placeholder="أدخل الموقع"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center">
          <label className="flex items-center space-x-2 space-x-reverse cursor-pointer">
            <input
              type="checkbox"
              name="status"
              checked={filters.status === 'active'}
              onChange={(e) => {
                setFilters(prev => ({
                  ...prev,
                  status: e.target.checked ? 'active' : ''
                }));
                setCurrentPage(1);
              }}
              className="form-checkbox h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="text-gray-700 font-medium">عرض العقارات النشطة فقط</span>
          </label>
        </div>
      </div>

      {/* رسائل الخطأ */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
          <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      {/* محتوى الصفحة */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          {/* جدول العقارات */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-fade-in-delay-2">
            <div className="overflow-x-auto">
              {/* عداد العقارات */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">
                    العقارات ({properties.length})
                  </h3>
                  <div className="text-sm text-gray-600">
                    الصفحة {currentPage} من {totalPages}
                  </div>
                </div>
              </div>
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      العقار
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      النوع
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      السعر
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الموقع
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {properties.map((property) => (
                    <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-16 w-16">
                            <img
                              className="h-16 w-16 rounded-lg object-cover"
                              src={property.images?.[0] ? 
                                `${import.meta.env.VITE_API_URL_STORAGE}${property.images[0].image_path}` : 
                                '/placeholder-property.jpg'
                              }
                              alt={property.title}
                              onError={(e) => {
                                e.target.src = '/placeholder-property.jpg';
                              }}
                            />
                          </div>
                          <div className="mr-4 max-w-xs">
                            <div className="text-sm font-medium text-gray-900 mb-1" title={property.title}>
                              {property.title && property.title.length > 30 
                                ? `${property.title.substring(0, 30)}...` 
                                : property.title}
                            </div>
                            <div className="text-xs text-gray-500 leading-relaxed" title={property.description}>
                              {property.description && property.description.length > 60 
                                ? `${property.description.substring(0, 60)}...` 
                                : property.description || 'لا يوجد وصف'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          property.type === 'sale' ? 'bg-blue-100 text-blue-800' :
                          property.type === 'rent' ? 'bg-green-100 text-green-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {property.type === 'sale' ? 'بيع' :
                           property.type === 'rent' ? 'إيجار' :
                           'مزاد'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {property.price?.toLocaleString()} دولار
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {property.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => togglePropertyStatus(property.id, property.status)}
                          className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
                            property.status === 'active' 
                              ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                              : 'bg-red-100 text-red-800 hover:bg-red-200'
                          }`}
                        >
                          {property.status === 'active' ? 'نشط' : 'غير نشط'}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-1 space-x-reverse">
                          {/* زر العرض */}
                          <Link
                            to={`/properties/${property.id}`}
                            className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
                            title="عرض التفاصيل"
                          >
                            <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            عرض
                          </Link>

                          {/* زر التعديل */}
                          <Link
                            to={`/dashboard/property/edit/${property.id}`}
                            className="inline-flex items-center px-2 py-1 text-xs font-medium text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded-md transition-colors"
                            title="تعديل العقار"
                          >
                            <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            تعديل
                          </Link>

                          {/* زر الحذف */}
                          {/* <button
                            onClick={() => deleteProperty(property.id)}
                            className="inline-flex items-center px-2 py-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                            title="حذف العقار"
                          >
                            <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            حذف
                          </button> */}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* رسالة عدم وجود عقارات */}
            {properties.length === 0 && (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد عقارات</h3>
                <p className="mt-1 text-sm text-gray-500">لم يتم العثور على عقارات تطابق معايير البحث</p>
              </div>
            )}
          </div>

          {/* الترقيم */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8 animate-fade-in-delay-3">
              <div className="flex space-x-1 space-x-reverse">
                {/* زر الصفحة السابقة */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-2 rounded-lg ${
                    currentPage === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                  }`}
                >
                  السابق
                </button>

                {/* أرقام الصفحات */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-2 rounded-lg ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* زر الصفحة التالية */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-2 rounded-lg ${
                    currentPage === totalPages
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                  }`}
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AllProperties; 