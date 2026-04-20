import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AuctionService from '../../services/Auction';

const PropertyAuction = () => {
  const { id } = useParams();
  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showBidModal, setShowBidModal] = useState(false);
  const [bidAmount, setBidAmount] = useState('');
  const [bidLoading, setBidLoading] = useState(false);
  const [bidError, setBidError] = useState('');

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        setLoading(true);
        const response = await AuctionService.getAuctionById(id);
        setAuction(response.data);
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء جلب بيانات المزاد');
      } finally {
        setLoading(false);
      }
    };
    fetchAuction();
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setBidLoading(true);
    setBidError('');
    try {
      await AuctionService.addBid(auction.id, bidAmount);
      setShowBidModal(false);
      setBidAmount('');
      // إعادة تحميل بيانات المزاد بعد إضافة المزايدة
      const response = await AuctionService.getAuctionById(id);
      setAuction(response.data);
    } catch (err) {
      setBidError(err.message || 'حدث خطأ أثناء إضافة المزايدة');
    } finally {
      setBidLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="text-white text-xl">المزاد غير موجود</div>
      </div>
    );
  }

  const { property, highest_bid, bids, status_logs } = auction;

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden min-h-screen">
      {/* خلفية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-60 h-60 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-1">
        {/* عنوان المزاد */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-yellow-400 mb-2">{auction.title}</h1>
          <p className="text-gray-300 text-lg">{auction.description}</p>
        </div>

        {/* تفاصيل العقار */}
        {property && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 flex-shrink-0">
                {property.images && property.images.length > 0 ? (
                  <img
                    src={import.meta.env.VITE_API_URL_STORAGE + property.images[0].image_path}
                    alt={property.title}
                    className="w-full h-56 object-cover rounded-xl mb-4"
                  />
                ) : (
                  <div className="w-full h-56 bg-gray-700 rounded-xl flex items-center justify-center text-4xl text-gray-400">لا صورة</div>
                )}
                <div className="text-center mt-2 text-lg font-bold">{property.title}</div>
                <div className="text-center text-gray-400 text-sm">{property.location}</div>
              </div>
              <div className="md:w-2/3">
                <div className="mb-2 text-xl font-bold text-blue-400">{Number(auction.start_price).toLocaleString()} دولار (سعر البداية)</div>
                <div className="mb-2 text-lg">أقل زيادة: <span className="font-bold text-yellow-300">{Number(auction.min_increment).toLocaleString()} دولار</span></div>
                <div className="mb-2">تاريخ البداية: <span className="text-gray-300">{new Date(auction.start_date).toLocaleString('ar-EG')}</span></div>
                <div className="mb-2">تاريخ النهاية: <span className="text-gray-300">{new Date(auction.end_date).toLocaleString('ar-EG')}</span></div>
                <div className="mb-2">الحالة: <span className="font-bold text-green-400">{auction.status === 'active' ? 'نشط' : auction.status === 'ended' ? 'منتهي' : auction.status}</span></div>
                <div className="mb-2">عدد المزايدات: <span className="font-bold text-blue-300">{auction.total_bids}</span></div>
                <div className="mb-2">وصف العقار: <span className="text-gray-300">{property.description}</span></div>
                <div className="mb-2">المساحة: <span className="text-gray-300">{property.area} م²</span></div>
                <div className="mb-2">الغرف: <span className="text-gray-300">{property.rooms}</span> | الحمامات: <span className="text-gray-300">{property.bathrooms}</span></div>
                <div className="mb-2">العنوان: <span className="text-gray-300">{property.address}</span></div>
              </div>
            </div>
          </div>
        )}
        {/* زر إضافة مزايدة */}
        {auction.status === 'active' && (
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setShowBidModal(true)}
              className="bg-yellow-500 w-[50%] hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg text-lg transition-all duration-300"
            >
              إضافة مزايدة
            </button>
          </div>
        )}

        {/* أعلى مزايدة */}
        <div className="bg-gradient-to-br from-yellow-700 to-yellow-800 bg-opacity-30 rounded-2xl p-6 shadow-xl border border-yellow-700 border-opacity-30 mb-8">
          <h2 className="text-2xl font-bold mb-2 text-yellow-200">أعلى مزايدة حالية</h2>
          {highest_bid ? (
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="text-3xl font-bold text-green-300">{Number(highest_bid.amount).toLocaleString()} دولار</div>
              <div className="text-lg text-gray-200">بواسطة: {highest_bid.user_id}</div>
              <div className="text-sm text-gray-400">بتاريخ: {new Date(highest_bid.created_at).toLocaleString('ar-EG')}</div>
            </div>
          ) : (
            <div className="text-gray-400">لا توجد مزايدات بعد</div>
          )}
        </div>

        {/* قائمة المزايدات */}
        <div className="bg-gradient-to-br from-blue-800 to-blue-900 bg-opacity-30 rounded-2xl p-6 shadow-xl border border-blue-700 border-opacity-30 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-blue-200">جميع المزايدات</h2>
          {bids && bids.length > 0 ? (
            <ul className="space-y-4">
              {bids.map(bid => (
                <li key={bid.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-blue-900 bg-opacity-40 rounded-lg p-4">
                  <div className="text-xl font-bold text-green-300">{Number(bid.amount).toLocaleString()} دولار</div>
                  <div className="text-gray-200">{bid.user?.name || `مستخدم رقم ${bid.user_id}`}</div>
                  <div className="text-sm text-gray-400">{new Date(bid.created_at).toLocaleString('ar-EG')}</div>
                  {bid.notes && <div className="text-sm text-yellow-200 mt-2">{bid.notes}</div>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-400">لا توجد مزايدات بعد</div>
          )}
        </div>

        {/* سجل الحالة */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 rounded-2xl p-6 shadow-xl border border-gray-700 border-opacity-30 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-200">سجل حالة المزاد</h2>
          {status_logs && status_logs.length > 0 ? (
            <ul className="space-y-4">
              {status_logs.map(log => (
                <li key={log.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-gray-900 bg-opacity-40 rounded-lg p-4">
                  <div className="text-lg font-bold text-yellow-300">{log.notes}</div>
                  <div className="text-gray-400">{log.changed_by_user?.name || `مستخدم رقم ${log.changed_by}`}</div>
                  <div className="text-sm text-gray-500">{new Date(log.created_at).toLocaleString('ar-EG')}</div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-400">لا يوجد سجل للحالة</div>
          )}
        </div>

        

        {/* نافذة المزايدة */}
        {showBidModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-gray-900 relative">
              <button onClick={() => setShowBidModal(false)} className="absolute top-2 left-2 text-gray-400 hover:text-gray-700 text-2xl focus:outline-none">✕</button>
              <h2 className="text-2xl font-bold mb-4 text-center text-yellow-700">إضافة مزايدة</h2>
              <form onSubmit={handleBidSubmit} className="space-y-4">
                <div>
                  <label className="block mb-1 font-medium text-gray-700">قيمة المزايدة (دولار)</label>
                  <input
                    type="number"
                    min={Number(auction.highest_bid?.amount || auction.start_price) + Number(auction.min_increment)}
                    step="any"
                    value={bidAmount}
                    onChange={e => setBidAmount(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                    required
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    الحد الأدنى للمزايدة: {Number(auction.highest_bid?.amount || auction.start_price) + Number(auction.min_increment)} دولار
                  </div>
                </div>
                {bidError && <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded">{bidError}</div>}
                <button
                  type="submit"
                  disabled={bidLoading}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-bold mt-2 transition disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
                >
                  {bidLoading ? 'جاري الإرسال...' : 'تأكيد المزايدة'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyAuction;