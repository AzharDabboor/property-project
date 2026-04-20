import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PropertiesService from '../../../services/properties';

const statusOptions = [
  { value: 'active', label: 'نشط' },
  { value: 'inactive', label: 'غير نشط' },
  { value: 'pending', label: 'قيد الانتظار' },
  { value: 'sold', label: 'تم البيع' },
  { value: 'rented', label: 'تم التأجير' },
];

const typeOptions = [
  { value: 'sale', label: 'بيع' },
  { value: 'auction', label: 'مزاد' },
  { value: 'rent', label: 'إيجار' },
];

const PropertyEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    type: '',
    location: '',
    address: '',
    floor_number: '',
    rooms: '',
    area: '',
    additional_conditions: [],
    status: 'active',
    delete_images: [],
    new_images: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProperty();
    // eslint-disable-next-line
  }, [id]);

  const fetchProperty = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await PropertiesService.getPropertyDetails(id);
      setProperty(data);
      setForm({
        title: data.title || '',
        description: data.description || '',
        price: data.price || '',
        type: data.type || '',
        location: data.location || '',
        address: data.address || '',
        floor_number: data.floor_number || '',
        rooms: data.rooms || '',
        area: data.area || '',
        additional_conditions: data.additional_conditions || [],
        status: data.status || 'active',
        delete_images: [],
        new_images: [],
      });
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب بيانات العقار');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleConditionChange = (index, value) => {
    setForm(prev => {
      const arr = [...prev.additional_conditions];
      arr[index] = value;
      return { ...prev, additional_conditions: arr };
    });
  };

  const handleAddCondition = () => {
    setForm(prev => ({ ...prev, additional_conditions: [...prev.additional_conditions, ''] }));
  };

  const handleRemoveCondition = index => {
    setForm(prev => {
      const arr = [...prev.additional_conditions];
      arr.splice(index, 1);
      return { ...prev, additional_conditions: arr };
    });
  };

  const handleDeleteImage = imgId => {
    setForm(prev => ({ ...prev, delete_images: [...prev.delete_images, imgId] }));
  };

  const handleNewImages = e => {
    setForm(prev => ({ ...prev, new_images: [...prev.new_images, ...Array.from(e.target.files)] }));
  };

  const handleRemoveNewImage = idx => {
    setForm(prev => {
      const arr = [...prev.new_images];
      arr.splice(idx, 1);
      return { ...prev, new_images: arr };
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await PropertiesService.updateProperty(id, form);
      setSuccess('تم تحديث العقار بنجاح');
      setTimeout(() => navigate(-1), 1500);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء تحديث العقار');
    }
  };

  if (loading) return <div className="text-center py-12">جاري التحميل...</div>;
  if (error) return <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold mb-8 text-blue-700 text-center">تعديل العقار</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">العنوان</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" required />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">نوع العقار</label>
              <select name="type" value={form.type} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" required>
                {typeOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">الوصف</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition min-h-[80px]" required />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">السعر</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" required />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">الحالة</label>
              <select name="status" value={form.status} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition">
                {statusOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">الموقع</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" required />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">العنوان التفصيلي</label>
              <input type="text" name="address" value={form.address} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" required />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">الطابق</label>
              <input type="number" name="floor_number" value={form.floor_number} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">الغرف</label>
              <input type="number" name="rooms" value={form.rooms} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">المساحة (م²)</label>
              <input type="number" name="area" value={form.area} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition" />
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">الشروط الإضافية</label>
            <div className="space-y-2">
              {form.additional_conditions.map((cond, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cond}
                    onChange={e => handleConditionChange(idx, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                  />
                  <button type="button" onClick={() => handleRemoveCondition(idx)} className="text-red-500 hover:text-white hover:bg-red-500 rounded px-2 py-1 transition">حذف</button>
                </div>
              ))}
              <button type="button" onClick={handleAddCondition} className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded transition">إضافة شرط</button>
            </div>
          </div>
          {/* الصور */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">الصور الحالية</label>
            <div className="flex flex-wrap gap-3 mb-2">
              {property.images && property.images.length > 0 ? property.images.filter(img => !form.delete_images.includes(img.id)).length > 0 ? property.images.filter(img => !form.delete_images.includes(img.id)).map(img => (
                <div key={img.id} className="relative group border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">
                  <img src={import.meta.env.VITE_API_URL_STORAGE + img.image_path} alt="img" className="w-32 h-32 object-cover rounded" />
                  <button type="button" onClick={() => handleDeleteImage(img.id)} className="absolute top-1 left-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-7 h-7 flex items-center justify-center text-base opacity-80 group-hover:opacity-100 transition">✕</button>
                </div>
              )) : <span className="text-gray-400">لا توجد صور</span> : <span className="text-gray-400">لا توجد صور</span>}
            </div>
            <label className="block mb-1 font-medium text-gray-700">إضافة صور جديدة</label>
            <input type="file" multiple accept="image/*" onChange={handleNewImages} className="block" />
            {form.new_images.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-2">
                {form.new_images.map((img, idx) => {
                  const url = URL.createObjectURL(img);
                  return (
                    <div key={idx} className="relative group border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">
                      <img src={url} alt={img.name} className="w-24 h-24 object-cover rounded" />
                      <button type="button" onClick={() => handleRemoveNewImage(idx)} className="absolute top-1 left-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-80 group-hover:opacity-100 transition">✕</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded">{error}</div>}
          {success && <div className="bg-green-100 border border-green-400 text-green-700 px-3 py-2 rounded">{success}</div>}
          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white py-3 rounded-lg font-bold mt-2 shadow-lg transition">حفظ التعديلات</button>
        </form>
      </div>
    </div>
  );
};

export default PropertyEdit;