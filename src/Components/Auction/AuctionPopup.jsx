import React, { useState } from 'react';
import { toast } from 'react-toastify';
import AuctionService from '../../services/Auction';

const AuctionPopup = ({ property, onClose, onAuctionCreated }) => {
  const [form, setForm] = useState({
    title: property.title || '',
    description: property.description || '',
    start_price: property.price || '',
    min_increment: '',
    start_date: '',
    end_date: '',
    admin_notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(property)
    try {
      await AuctionService.createAuction(property.id,form);
      toast.success('تم إنشاء المزاد بنجاح');
      onAuctionCreated && onAuctionCreated();
    } catch (error) {
      toast.error(error.message || 'حدث خطأ أثناء إنشاء المزاد');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md sm:max-w-lg p-4 sm:p-6 relative overflow-y-auto max-h-[90vh] animate-fadeIn">
        <button onClick={onClose} className="absolute top-2 left-2 text-gray-400 hover:text-gray-700 text-2xl focus:outline-none">✕</button>
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-yellow-700">إنشاء مزاد للعقار</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block mb-1 font-medium text-gray-700">عنوان المزاد</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition" required />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">وصف المزاد</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition resize-none min-h-[60px]" required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 font-medium text-gray-700">سعر البداية</label>
              <input type="number" name="start_price" value={form.start_price} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition" required />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">أقل زيادة</label>
              <input type="number" name="min_increment" value={form.min_increment} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition" required />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 font-medium text-gray-700">تاريخ البداية</label>
              <input type="datetime-local" name="start_date" value={form.start_date} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition" required />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">تاريخ النهاية</label>
              <input type="datetime-local" name="end_date" value={form.end_date} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition" required />
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">ملاحظات الإدارة</label>
            <textarea name="admin_notes" value={form.admin_notes} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition resize-none min-h-[40px]" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-bold mt-2 transition disabled:opacity-60 disabled:cursor-not-allowed shadow-sm">
            {loading ? 'جاري الإنشاء...' : 'إنشاء المزاد'}
          </button>
        </form>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default AuctionPopup; 