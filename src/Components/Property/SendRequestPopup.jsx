import React, { useState } from 'react';
import { toast } from 'react-toastify';
import PropertiesService from '../../services/properties';

const SendRequestPopup = ({ propertyId, onClose, onSuccess }) => {
  const [actionType, setActionType] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await PropertiesService.sendPropertyRequest(propertyId, actionType, details);
      toast.success('تم إرسال الطلب بنجاح');
      onSuccess && onSuccess();
      onClose();
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء إرسال الطلب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md text-gray-900 relative">
        <button onClick={onClose} className="absolute top-2 left-2 text-gray-400 hover:text-gray-700 text-2xl focus:outline-none">✕</button>
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">إرسال طلب إلى المشرف</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">نوع الطلب</label>
            <input
              type="text"
              value={actionType}
              onChange={e => setActionType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              placeholder="مثال: تعديل، حذف، ..."
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">تفاصيل الطلب</label>
            <textarea
              value={details}
              onChange={e => setDetails(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition min-h-[60px]"
              placeholder="اكتب تفاصيل الطلب هنا"
              required
            />
          </div>
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-bold mt-2 transition disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
          >
            {loading ? 'جاري الإرسال...' : 'إرسال الطلب'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SendRequestPopup; 