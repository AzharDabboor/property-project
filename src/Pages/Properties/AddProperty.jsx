import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertiesService from '../../services/properties';
import { motion } from 'framer-motion';
import { Loading } from '../../Components';

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  // حالة النموذج
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    type: 'sale', // القيمة الافتراضية
    location: '',
    address: '',
    floor_number: 0,
    rooms: 1,
    bathrooms: 1,
    area: '',
    additional_conditions: [''],
    images: []
  });

  // معالجة تغيير الحقول العادية
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // معالجة تغيير الشروط الإضافية
  const handleConditionChange = (index, value) => {
    const updatedConditions = [...formData.additional_conditions];
    updatedConditions[index] = value;
    setFormData({ ...formData, additional_conditions: updatedConditions });
  };

  // إضافة شرط إضافي جديد
  const addCondition = () => {
    setFormData({
      ...formData,
      additional_conditions: [...formData.additional_conditions, '']
    });
  };

  // حذف شرط إضافي
  const removeCondition = (index) => {
    const updatedConditions = [...formData.additional_conditions];
    updatedConditions.splice(index, 1);
    setFormData({ ...formData, additional_conditions: updatedConditions });
  };

  // معالجة تحميل الصور
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, images: [...formData.images, ...files] });
  };

  // حذف صورة
  const removeImage = (index) => {
    const updatedImages = [...formData.images];
    updatedImages.splice(index, 1);
    setFormData({ ...formData, images: updatedImages });
  };

  // إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await PropertiesService.addProperty(formData);
      setSuccess(true);
      // إعادة تعيين النموذج
      setFormData({
        title: '',
        description: '',
        price: '',
        type: 'sale',
        location: '',
        address: '',
        floor_number: 0,
        rooms: 1,
        bathrooms: 1,
        area: '',
        additional_conditions: [''],
        images: []
      });
      
      // التوجيه إلى صفحة العقارات الخاصة بالمستخدم بعد 1 ثانية
      setTimeout(() => {
        navigate('/my-properties');
      }, 1000);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء إضافة العقار. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };
  // if(loading){
  //   return <Loading/>
  // }
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* إضافة تأثيرات خلفية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-60 h-60 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-28 flex flex-col items-center relative z-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl"
        >
          <h1 className="text-right text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100 leading-tight py-2">إضافة عقار جديد</h1>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              تم إضافة العقار بنجاح! جاري التوجيه إلى صفحة العقارات الخاصة بك...
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="text-right bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* العنوان */}
              <div className="col-span-2">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="title">
                  عنوان العقار *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="title"
                  type="text"
                  name="title"
                  placeholder="أدخل عنوان العقار"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              
              {/* الوصف */}
              <div className="col-span-2">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="description">
                  وصف العقار *
                </label>
                <textarea
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="أدخل وصفاً تفصيلياً للعقار"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              {/* السعر */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="price">
                  السعر *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="price"
                  type="number"
                  name="price"
                  placeholder={formData.type === 'auction' ? "ادخل سعر الابتدائي للعقار" : "أدخل سعر العقار"}
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
              
              {/* النوع */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="type">
                  نوع العقار *
                </label>
                <select
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="sale">بيع</option>
                  <option value="rent">إيجار</option>
                  <option value="auction">مزاد</option>
                </select>
              </div>
              
              {/* الموقع */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="location">
                  الموقع *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="location"
                  type="text"
                  name="location"
                  placeholder="أدخل موقع العقار"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
              
              {/* العنوان التفصيلي */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="address">
                  العنوان التفصيلي *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="address"
                  type="text"
                  name="address"
                  placeholder="أدخل العنوان التفصيلي للعقار"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
              
              {/* رقم الطابق */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="floor_number">
                  رقم الطابق
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="floor_number"
                  type="number"
                  name="floor_number"
                  placeholder="أدخل رقم الطابق"
                  value={formData.floor_number}
                  onChange={handleChange}
                />
              </div>
              
              {/* عدد الغرف */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="rooms">
                  عدد الغرف *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="rooms"
                  type="number"
                  name="rooms"
                  placeholder="أدخل عدد الغرف"
                  value={formData.rooms}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>
              
              {/* عدد الحمامات */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="bathrooms">
                  عدد الحمامات *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="bathrooms"
                  type="number"
                  name="bathrooms"
                  placeholder="أدخل عدد الحمامات"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>
              
              {/* المساحة */}
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="area">
                  المساحة (متر مربع) *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  id="area"
                  type="number"
                  name="area"
                  placeholder="أدخل مساحة العقار"
                  value={formData.area}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>
              
              {/* الشروط الإضافية */}
              <div className="col-span-2">
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  الشروط الإضافية {formData.type === 'auction' ? "ادخل تاريخ بدء و انتهاء المزاد" : ""}
                </label>
                {formData.additional_conditions.map((condition, index) => (
                  <div key={index} className="flex mb-2">
                    <input
                      className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                      type="text"
                      placeholder={`الشرط الإضافي ${index + 1}`}
                      value={condition}
                      onChange={(e) => handleConditionChange(index, e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => removeCondition(index)}
                      className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline mr-2"
                    >
                      حذف
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addCondition}
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline"
                >
                  إضافة شرط
                </button>
              </div>
              
              {/* تحميل الصور */}
              <div className="col-span-2">
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  صور العقار *
                </label>
                <input
                  className="shadow appearance-none border border-gray-700 rounded-lg w-full py-2 px-3 text-gray-300 bg-gray-800 bg-opacity-50 leading-tight focus:outline-none focus:shadow-outline"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  required={formData.images.length === 0}
                />
                
                {/* عرض الصور المختارة */}
                {formData.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`صورة ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            {/* زر الإرسال */}
            <div className="mt-6">
              <button
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition duration-300 py-3 px-8 rounded-full font-bold text-lg shadow-lg w-full"
                type="submit"
                disabled={loading}
              >
                {loading ? 'جاري الإضافة...' : 'إضافة العقار'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddProperty;