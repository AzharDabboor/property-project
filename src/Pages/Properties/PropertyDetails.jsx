import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PropertiesService from '../../services/properties';
import PurchaseService from '../../services/purchase';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [purchaseForm, setPurchaseForm] = useState({
    payment_method: '',
    notes: '',
    payment_proof: null
  });
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseError, setPurchaseError] = useState('');
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  useEffect(() => {
    const loadProperty = async () => {
      try {
        setLoading(true);
        const response = await PropertiesService.getPropertyDetails(id);
        setProperty(response);
        if (response.images && response.images.length > 0) {
          setSelectedImage(0);
        }
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء جلب تفاصيل العقار');
      } finally {
        setLoading(false);
      }
    };

    loadProperty();
  }, [id]);

  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();
    try {
      setPurchaseLoading(true);
      setPurchaseError('');
      await PurchaseService.createPurchaseRequest(id, purchaseForm);
      setPurchaseSuccess(true);
      setShowPurchaseModal(false);
    } catch (err) {
      setPurchaseError(err.message || 'حدث خطأ أثناء تقديم طلب الشراء');
    } finally {
      setPurchaseLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPurchaseForm(prev => ({ ...prev, payment_proof: file }));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">العقار غير موجود</div>
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden min-h-screen">
      {/* إضافة تأثيرات خلفية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-60 h-60 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* معرض الصور */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50 mb-8">
            <div className="relative h-[400px] mb-4">
              <img
                src={import.meta.env.VITE_API_URL_STORAGE + property.images[selectedImage]?.image_path}
                alt={property.title}
                className="w-full h-full object-cover rounded-xl"
              />
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage(prev => (prev > 0 ? prev - 1 : property.images.length - 1))}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => (prev < property.images.length - 1 ? prev + 1 : 0))}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>
            
            {/* الصور المصغرة */}
            {property.images.length > 1 && (
              <div className="grid grid-cols-6 gap-4">
                {property.images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-20 rounded-lg overflow-hidden ${
                      selectedImage === index ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <img
                      src={import.meta.env.VITE_API_URL_STORAGE + image.image_path}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* تفاصيل العقار */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* المعلومات الرئيسية */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
                <div className="flex justify-between items-start mb-6">
                  <h1 className="text-3xl font-bold">{property.title}</h1>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                    property.type === 'sale' ? 'bg-blue-600' :
                    property.type === 'rent' ? 'bg-green-600' :
                    'bg-purple-600'
                  }`}>
                    {property.type === 'sale' ? 'بيع' :
                     property.type === 'rent' ? 'إيجار' :
                     'مزاد'}
                  </span>
                </div>

                <div className="text-2xl font-bold text-blue-400 mb-6">
                  {property.price.toLocaleString()} دولار
                </div>

                <p className="text-gray-300 mb-6">{property.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">الغرف</div>
                    <div className="text-xl font-bold">{property.rooms}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">الحمامات</div>
                    <div className="text-xl font-bold">{property.bathrooms}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">المساحة</div>
                    <div className="text-xl font-bold">{property.area} م²</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">الطابق</div>
                    <div className="text-xl font-bold">{property.floor_number}</div>
                  </div>
                </div>

                <div className="flex items-center text-gray-300 mb-6">
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{property.location}</span>
                </div>

                <div className="text-gray-300">
                  <div className="font-bold mb-2">العنوان التفصيلي:</div>
                  <p>{property.address}</p>
                </div>

                {property.status === 'active' && (
                  <div className="mt-6">
                    <button
                      onClick={() => setShowPurchaseModal(true)}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      تقديم طلب شراء
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* الشروط الإضافية */}
            <div>
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
                <h2 className="text-xl font-bold mb-4">الشروط الإضافية</h2>
                {property.additional_conditions && property.additional_conditions.length > 0 ? (
                  <ul className="space-y-2">
                    {property.additional_conditions.map((condition, index) => (
                      <li key={index} className="flex items-center text-gray-300">
                        <svg className="w-5 h-5 ml-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {condition}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-400">لا توجد شروط إضافية</p>
                )}
              </div>

              {/* معلومات إضافية */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50 mt-6">
                <h2 className="text-xl font-bold mb-4">معلومات إضافية</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">الحالة:</span>
                    <span className={`font-bold ${
                      property.status === 'active' ? 'text-green-400' :
                      property.status === 'sold' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {property.status === 'active' ? 'متاح' :
                       property.status === 'sold' ? 'تم البيع' :
                       'قيد الانتظار'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">تاريخ الإضافة:</span>
                    <span>{new Date(property.created_at).toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">آخر تحديث:</span>
                    <span>{new Date(property.updated_at).toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal تقديم طلب الشراء */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">تقديم طلب شراء</h2>
            
            <div className="bg-blue-900 bg-opacity-30 p-4 rounded-xl mb-6">
              <p className="text-sm mb-2">يرجى إيداع 10% من قيمة العقار ({property.price * 0.1} دولار) عبر:</p>
              <p className="font-bold mb-2">الحساب البنكي: 12456751564</p>
              <p className="text-sm">أو زيارة موقع الشركة</p>
            </div>

            <form onSubmit={handlePurchaseSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">طريقة الدفع</label>
                <select
                  value={purchaseForm.payment_method}
                  onChange={(e) => setPurchaseForm(prev => ({ ...prev, payment_method: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">اختر طريقة الدفع</option>
                  <option value="bank_transfer">تحويل بنكي</option>
                  <option value="cash">نقدي</option>
                  <option value="credit_card">بطاقة ائتمان</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ملاحظات</label>
                <textarea
                  value={purchaseForm.notes}
                  onChange={(e) => setPurchaseForm(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">إثبات الدفع</label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {purchaseError && (
                <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-2 rounded-lg">
                  {purchaseError}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={purchaseLoading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  {purchaseLoading ? 'جاري التقديم...' : 'تقديم الطلب'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* رسالة نجاح */}
      {purchaseSuccess && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          تم تقديم طلب الشراء بنجاح
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;