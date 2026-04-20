import React, { useEffect, useState } from 'react';
import PropertiesService from '../../services/properties';
import { Link } from 'react-router-dom';

const statusOptions = [
  { value: '', label: 'الكل' },
  { value: 'pending', label: 'قيد الانتظار' },
  { value: 'accept', label: 'مقبول' },
  { value: 'reject', label: 'مرفوض' },
];

const requestStatusOptions = [
  { value: 'pending', label: 'تغير الحالة' },
  { value: 'accept', label: 'مقبول' },
  { value: 'reject', label: 'مرفوض' },
];

const PropertyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchRequests();
    // eslint-disable-next-line
  }, [status]);

  const fetchRequests = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await PropertiesService.getPropertyRequests(status);
      setRequests(response);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء جلب الطلبات');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await PropertiesService.updatePropertyRequestStatus(id, newStatus);
      fetchRequests();
    } catch (err) {
      alert(err.message || 'حدث خطأ أثناء تحديث حالة الطلب');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">طلبات المستخدم</h1>
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {statusOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>
      )}
      {loading ? (
        <div className="text-center py-12">جاري التحميل...</div>
      ) : requests.length === 0 ? (
        <div className="bg-gray-100 rounded-lg p-8 text-center">لا توجد طلبات</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map(req => (
            <div key={req.id} className="bg-white rounded-lg shadow-md p-4 flex flex-col">
              <div className="mb-2 flex justify-between items-center">
                <span className="font-bold text-blue-700">{req.action_type}</span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  req.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  req.status === 'accept' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {req.status === 'pending' ? 'قيد الانتظار' : req.status === 'accept' ? 'مقبول' : 'مرفوض'}
                </span>
              </div>
              <div className="mb-2 text-gray-700">{req.details}</div>
              {req.property && (
                <div className="mb-2">
                  <div className="font-bold text-gray-800">{req.property.title}</div>
                  <div className="text-gray-500 text-sm mb-1">{req.property.description}</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-blue-600 font-bold">{req.property.price} $</span>
                    <span className="text-gray-400">{req.property.location}</span>
                  </div>
                  {req.property.images && req.property.images.length > 0 && (
                    <img
                      src={import.meta.env.VITE_API_URL_STORAGE + req.property.images[0].image_path}
                      alt={req.property.title}
                      className="w-full h-32 object-cover rounded mb-2"
                    />
                  )}
                </div>
              )}
              <div className="mt-auto flex flex-col gap-2">
                <Link
                  to={`/dashboard/properties/${req.property_id}/edit`}
                  className="block text-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full mb-2"
                >
                  تعديل العقار
                </Link>
                <select
                  value={req.status === 'accept' ? 'approved' : req.status === 'reject' ? 'rejected' : 'pending'}
                  onChange={e => handleStatusChange(req.id, e.target.value)}
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {requestStatusOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertyRequests; 