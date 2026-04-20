import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import PropertiesService from '../../services/properties';
import Loading from '../../Components/Loading/Loading';
import AuctionPopup from '../../Components/Auction/AuctionPopup';

const PendingProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [processingId, setProcessingId] = useState(null);
  const [showAuctionPopup, setShowAuctionPopup] = useState(false);
  const [auctionProperty, setAuctionProperty] = useState(null);

  useEffect(() => {
    fetchUnavailableProperties();
  }, [currentPage]);

  const fetchUnavailableProperties = async () => {
    try {
      setLoading(true);
      const response = await PropertiesService.getUnavailableProperties(currentPage);
      console.log(response.properties.data)

      setProperties(Array.isArray(response.properties.data) ? response.properties.data : []);
      setTotalPages(response.last_page || 1);
    } catch (error) {
      console.error('Error fetching unavailable properties:', error);
      toast.error(error.message || 'حدث خطأ أثناء جلب العقارات');
      setProperties([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (propertyId, isApproved) => {
    try {
      setProcessingId(propertyId);
      if(isApproved){
        await PropertiesService.changePropertyAvailability(propertyId, isApproved);
      }else{
        await PropertiesService.rejectProperty(propertyId);
      }
      toast.success(isApproved ? 'تمت الموافقة على العقار بنجاح' : 'تم رفض العقار بنجاح');
      setProperties(prev => prev.filter(property => property.id !== propertyId));
    } catch (error) {
      console.error('Error changing property availability:', error);
      toast.error(error.message || 'حدث خطأ أثناء تغيير حالة العقار');
    } finally {
      setProcessingId(null);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ar-SA').format(price);
  };

  const getPropertyTypeText = (type) => {
    const types = {
      'apartment': 'شقة',
      'villa': 'فيلا',
      'office': 'مكتب',
      'shop': 'محل',
      'land': 'أرض'
    };
    return types[type] || type;
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">العقارات المعلقة</h1>
          <p className="text-gray-600">العقارات التي تحتاج موافقة من الإدارة</p>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">لا توجد عقارات معلقة</h3>
            <p className="text-gray-500">جميع العقارات تمت الموافقة عليها</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                {/* صورة العقار */}
                <div className="h-48 bg-gray-200 relative">
                  {property.images && property.images.length > 0 ? (
                    <img
                      src={import.meta.env.VITE_API_URL_STORAGE + property.images[0].image_path}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    في انتظار الموافقة
                  </div>
                </div>

                {/* معلومات العقار */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {property.title}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-green-600">
                      {formatPrice(property.price)} دولار
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {getPropertyTypeText(property.type)}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{property.location}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>الغرف: {property.rooms}</span>
                      <span>الحمامات: {property.bathrooms}</span>
                      <span>المساحة: {property.area} م²</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {property.description}
                  </div>

                  {/* معلومات المالك */}
                  <div className="border-t pt-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">المالك:</span>
                      <span className="font-medium">{property.user?.name || 'غير محدد'}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">تاريخ الإضافة:</span>
                      <span>{new Date(property.created_at).toLocaleDateString('ar-SA')}</span>
                    </div>
                  </div>

                  {/* أزرار الموافقة */}
                  <div className="flex gap-2">
                 { property.type === 'auction' ?
                  <button
                  onClick={() => { setAuctionProperty(property); setShowAuctionPopup(true); }}
                  disabled={processingId === property.id}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                >
                  {processingId === property.id ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      جاري...
                    </span>
                  ) : (
                   " إنشاء مزاد"
                  )}
                </button> 
                  :
                  <button
                  onClick={() => handleApproval(property.id, true)}
                  disabled={processingId === property.id}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                >
                  {processingId === property.id ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      جاري...
                    </span>
                  ) : (
                    'موافقة'
                  )}
                </button>}
                    
                    
                    <button
                      onClick={() => handleApproval(property.id, false)}
                      disabled={processingId === property.id}
                      className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                    >
                      {processingId === property.id ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          جاري...
                        </span>
                      ) : (
                        'رفض'
                      )}
                    </button>
                  </div>

                  
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ترقيم الصفحات */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                السابق
              </button>
              
              <span className="px-3 py-2 text-sm font-medium text-gray-700">
                صفحة {currentPage} من {totalPages}
              </span>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                التالي
              </button>
            </nav>
          </div>
        )}

        {/* Popup المزاد */}
        {showAuctionPopup && auctionProperty && (
          <AuctionPopup
            property={auctionProperty}
            onClose={() => setShowAuctionPopup(false)}
            onAuctionCreated={() => {
              setShowAuctionPopup(false);
              // يمكن تحديث القائمة أو عرض رسالة نجاح هنا
            }}
          />
        )}
      </div>
    </div>
  );
};

export default PendingProperties; 