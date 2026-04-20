import React, { useState, useEffect } from 'react';
import PropertiesService from '../../services/properties';
import { Link } from 'react-router-dom';

const PropertiesList = () => {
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
    setCurrentPage(1); // إعادة تعيين الصفحة عند تغيير الفلاتر
  };

  // معالجة تغيير الصفحة
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden min-h-screen">
      {/* إضافة تأثيرات خلفية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-60 h-60 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-1">
        <div className="animate-fade-in">
          <h1 className=" text-right text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100 leading-tight py-4">
            العقارات 
          </h1>

          {/* قسم الفلترة */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  نوع العقار
                </label>
                <select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="">الكل</option>
                  <option value="sale">بيع</option>
                  <option value="rent">إيجار</option>
                  <option value="auction">مزاد</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  الحد الأدنى للسعر
                </label>
                <input
                  type="number"
                  name="min_price"
                  value={filters.min_price}
                  onChange={handleFilterChange}
                  placeholder="الحد الأدنى"
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  الحد الأقصى للسعر
                </label>
                <input
                  type="number"
                  name="max_price"
                  value={filters.max_price}
                  onChange={handleFilterChange}
                  placeholder="الحد الأقصى"
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  الموقع
                </label>
                <input
                  type="text"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="أدخل الموقع"
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
            </div>

            {/* إضافة فلتر الحالة */}
            <div className="mt-4 flex items-center justify-end">
              <label className="flex items-center space-x-2 space-x-reverse cursor-pointer ">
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
                  className="form-checkbox h-5 w-5 text-blue-600 mx-2 rounded border-gray-700 bg-gray-800 focus:ring-blue-500"
                />
                <span className="text-gray-300 font-bold">عرض العقارات المتاحة فقط</span>
              </label>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            </div>
          ) : (
            <>
              {/* عرض العقارات */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-gray-700 border-opacity-50 animate-fade-in-delay"
                  >
                    {/* صورة العقار */}
                    <div className="relative h-48">
                      <img
                        src={import.meta.env.VITE_API_URL_STORAGE + property.images[0]?.image_path}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                          property.type === 'sale' ? 'bg-blue-600' :
                          property.type === 'rent' ? 'bg-green-600' :
                          'bg-purple-600'
                        }`}>
                          {property.type === 'sale' ? 'بيع' :
                           property.type === 'rent' ? 'إيجار' :
                           'مزاد'}
                        </span>
                      </div>
                    </div>

                    {/* تفاصيل العقار */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{property.title}</h3>
                      <p className="text-gray-300 mb-4 line-clamp-2">{property.description}</p>
                      
                      <div className="flex items-center text-gray-300 mb-4">
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {property.location}
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-gray-300 text-sm">الغرف</div>
                          <div className="font-bold">{property.rooms}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-300 text-sm">الحمامات</div>
                          <div className="font-bold">{property.bathrooms}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-300 text-sm">المساحة</div>
                          <div className="font-bold">{property.area} م²</div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="text-xl font-bold">
                          {property.price.toLocaleString()} دولار
                        </div>
                        {property.type === 'auction' ?
                         <Link to={`/properties/auction/${property.id}`} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition duration-300 py-2 px-4 rounded-full font-bold text-sm">
                          عرض التفاصيل
                       </Link> :
                          <Link to={`/properties/${property.id}`} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition duration-300 py-2 px-4 rounded-full font-bold text-sm">
                          عرض التفاصيل
                        </Link>
                          }
                        
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* الترقيم */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <div className="flex space-x-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-4 py-2 rounded-lg ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertiesList; 