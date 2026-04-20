import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import PurchaseService from "../../services/purchase";
import { useEffect, useState } from "react";

const PurchaseRequestDetails = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    payment_method: "",
    notes: "",
    payment_proof: null,
  });
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [remainingAmount, setRemainingAmount] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));
  const isBuyer = user && request?.buyer_id === user.id;
  const isSeller = user && request?.seller === user.id;

  useEffect(() => {
    const loadRequest = async () => {
      try {
        setLoading(true);
        const data = await PurchaseService.getPurchaseRequestDetails(id);
        setRequest(data);

        // حساب المبلغ المتبقي بناءً على الدفعات المقبولة فقط
        if (data.payments && data.payments.length > 0) {
          const verifiedPayments = data.payments.filter(payment => payment.status === 'verified');
          const totalPaid = verifiedPayments.reduce(
            (sum, payment) => sum + parseFloat(payment.amount),
            0
          );
          setRemainingAmount(parseFloat(data.total_amount) - totalPaid);
        } else {
          setRemainingAmount(parseFloat(data.total_amount));
        }
      } catch (err) {
        setError(err.message || "حدث خطأ أثناء جلب تفاصيل طلب الشراء");
      } finally {
        setLoading(false);
      }
    };

    loadRequest();
  }, [id]);

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      setPaymentLoading(true);
      setPaymentError("");
      await PurchaseService.addPayment(id, paymentForm);
      setPaymentSuccess(true);
      setShowPaymentModal(false);
      // إعادة تحميل البيانات
      const data = await PurchaseService.getPurchaseRequestDetails(id);
      setRequest(data);
      // تحديث المبلغ المتبقي بناءً على الدفعات المقبولة فقط
      if (data.payments && data.payments.length > 0) {
        const verifiedPayments = data.payments.filter(payment => payment.status === 'verified');
        const totalPaid = verifiedPayments.reduce(
          (sum, payment) => sum + parseFloat(payment.amount),
          0
        );
        setRemainingAmount(parseFloat(data.total_amount) - totalPaid);
      }
    } catch (err) {
      setPaymentError(err.message || "حدث خطأ أثناء إضافة الدفعة");
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPaymentForm((prev) => ({ ...prev, payment_proof: file }));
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

  if (!request) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">طلب الشراء غير موجود</div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "text-yellow-400";
      case "approved":
        return "text-green-400";
      case "rejected":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "قيد الانتظار";
      case "approved":
        return "تمت الموافقة";
      case "rejected":
        return "مرفوض";
      default:
        return status;
    }
  };

  return (
    <div className="relative text-right bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden min-h-screen">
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
          className="space-y-8"
        >
          {/* المبلغ المتبقي وإضافة دفعة جديدة */}

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">المبلغ المتبقي</h2>
                <p className="text-3xl font-bold text-blue-400">
                  {remainingAmount >0 ? remainingAmount.toLocaleString() : (remainingAmount * -1).toLocaleString() + " اضافي"} دولار
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  * يتم حساب المبلغ المتبقي بناءً على الدفعات المقبولة فقط
                </p>
              </div>
              {isBuyer && (
                remainingAmount <= 0 ? (
                  <div className="flex items-center gap-2">
                    <span className="text-green-400 text-lg">تم اكمال المبلغ</span>
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowPaymentModal(true)}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    إضافة دفعة جديدة
                  </button>
                )
              )}
            </div>
          </div>

          {/* معلومات العقار */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
            <h2 className="text-2xl font-bold mb-6">معلومات العقار</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">
                  {request.property.title}
                </h3>
                <p className="text-gray-300 mb-4">
                  {request.property.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-400">الموقع:</span>
                    <p className="font-bold">{request.property.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">العنوان:</span>
                    <p className="font-bold">{request.property.address}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">المساحة:</span>
                    <p className="font-bold">{request.property.area} م²</p>
                  </div>
                  <div>
                    <span className="text-gray-400">الغرف:</span>
                    <p className="font-bold">{request.property.rooms}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-400">السعر الكلي:</span>
                  <p className="text-2xl font-bold text-blue-400">
                    {request.total_amount} دولار
                  </p>
                </div>
                <div>
                  <span className="text-gray-400">الدفعة المقدمة:</span>
                  <p className="text-xl font-bold text-green-400">
                    {request.down_payment_amount} دولار
                  </p>
                </div>
                <div>
                  <span className="text-gray-400">طريقة الدفع:</span>
                  <p className="font-bold">
                    {request.payment_method === "bank_transfer"
                      ? "تحويل بنكي"
                      : request.payment_method === "cash"
                      ? "نقدي"
                      : "بطاقة ائتمان"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* معلومات الطلب */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
            <h2 className="text-2xl font-bold mb-6">معلومات الطلب</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="mb-4">
                  <span className="text-gray-400">حالة الطلب:</span>
                  <p className={`font-bold ${getStatusColor(request.status)}`}>
                    {getStatusText(request.status)}
                  </p>
                </div>
                <div className="mb-4">
                  <span className="text-gray-400">ملاحظات المشتري:</span>
                  <p className="font-bold">
                    {request.buyer_notes || "لا توجد ملاحظات"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-400">ملاحظات الإدارة:</span>
                  <p className="font-bold">
                    {request.admin_notes || "لا توجد ملاحظات"}
                  </p>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <span className="text-gray-400">تاريخ الطلب:</span>
                  <p className="font-bold">
                    {new Date(request.created_at).toLocaleDateString("ar-SA")}
                  </p>
                </div>
                <div className="mb-4">
                  <span className="text-gray-400">آخر تحديث:</span>
                  <p className="font-bold">
                    {new Date(request.updated_at).toLocaleDateString("ar-SA")}
                  </p>
                </div>
                {request.completion_date && (
                  <div>
                    <span className="text-gray-400">تاريخ الإكمال:</span>
                    <p className="font-bold">
                      {new Date(request.completion_date).toLocaleDateString(
                        "ar-SA"
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* معلومات المشتري والبائع */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
              <h2 className="text-2xl font-bold mb-6">معلومات المشتري</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-400">الاسم:</span>
                  <p className="font-bold">{request.buyer.name}</p>
                </div>
                <div>
                  <span className="text-gray-400">البريد الإلكتروني:</span>
                  <p className="font-bold">{request.buyer.email}</p>
                </div>
                <div>
                  <span className="text-gray-400">رقم الهاتف:</span>
                  <p className="font-bold">{request.buyer.phone}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
              <h2 className="text-2xl font-bold mb-6">معلومات البائع</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-400">الاسم:</span>
                  <p className="font-bold">{request.seller.name}</p>
                </div>
                <div>
                  <span className="text-gray-400">البريد الإلكتروني:</span>
                  <p className="font-bold">{request.seller.email}</p>
                </div>
                <div>
                  <span className="text-gray-400">رقم الهاتف:</span>
                  <p className="font-bold">{request.seller.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* سجل المدفوعات */}
          {request.payments && request.payments.length > 0 && (
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
              <h2 className="text-2xl font-bold mb-6">سجل المدفوعات</h2>
              
              {/* ملخص الدفعات */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* عدد الدفعات */}
                <div className="grid grid-cols-4 gap-2 p-4 bg-gray-700 bg-opacity-50 rounded-xl">
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">الإجمالي</p>
                    <p className="text-lg font-bold text-blue-400">{request.payments.length}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">مقبولة</p>
                    <p className="text-lg font-bold text-green-400">
                      {request.payments.filter(p => p.status === 'verified').length}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">مرفوضة</p>
                    <p className="text-lg font-bold text-red-400">
                      {request.payments.filter(p => p.status === 'rejected').length}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">قيد المراجعة</p>
                    <p className="text-lg font-bold text-yellow-400">
                      {request.payments.filter(p => p.status === 'pending').length}
                    </p>
                  </div>
                </div>
                
                {/* المبالغ */}
                <div className="grid grid-cols-3 gap-2 p-4 bg-gray-700 bg-opacity-50 rounded-xl">
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">مبلغ مقبول</p>
                    <p className="text-lg font-bold text-green-400">
                      {request.payments
                        .filter(p => p.status === 'verified')
                        .reduce((sum, p) => sum + parseFloat(p.amount), 0)
                        .toLocaleString()} دولار
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">مبلغ مرفوض</p>
                    <p className="text-lg font-bold text-red-400">
                      {request.payments
                        .filter(p => p.status === 'rejected')
                        .reduce((sum, p) => sum + parseFloat(p.amount), 0)
                        .toLocaleString()} دولار
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">قيد المراجعة</p>
                    <p className="text-lg font-bold text-yellow-400">
                      {request.payments
                        .filter(p => p.status === 'pending')
                        .reduce((sum, p) => sum + parseFloat(p.amount), 0)
                        .toLocaleString()} دولار
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {request.payments.map((payment) => (
                  <div
                    key={payment.id}
                    className={`bg-gray-800 bg-opacity-50 rounded-xl p-4 border-l-4 ${
                      payment.status === 'verified' 
                        ? 'border-green-500' 
                        : payment.status === 'rejected' 
                        ? 'border-red-500' 
                        : 'border-yellow-500'
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <span className="text-gray-400">المبلغ:</span>
                        <p className="font-bold">{payment.amount} دولار</p>
                      </div>
                      <div>
                        <span className="text-gray-400">طريقة الدفع:</span>
                        <p className="font-bold">
                          {payment.payment_method === "bank_transfer"
                            ? "تحويل بنكي"
                            : payment.payment_method === "cash"
                            ? "نقدي"
                            : "بطاقة ائتمان"}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-400">تاريخ الدفع:</span>
                        <p className="font-bold">
                          {new Date(payment.payment_date).toLocaleDateString(
                            "ar-SA"
                          )}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-400">الحالة:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          payment.status === 'verified' 
                            ? 'bg-green-500 text-white' 
                            : payment.status === 'rejected' 
                            ? 'bg-red-500 text-white' 
                            : 'bg-yellow-500 text-black'
                        }`}>
                          {payment.status === 'verified' 
                            ? 'مقبولة' 
                            : payment.status === 'rejected' 
                            ? 'مرفوضة' 
                            : 'قيد المراجعة'}
                        </span>
                      </div>
                    </div>
                    {payment.payment_proof && (
                      <div className="mt-4">
                        <span className="text-gray-400">إثبات الدفع:</span>
                        <div className="mt-2">
                          <img
                            src={
                              import.meta.env.VITE_API_URL_STORAGE +
                              payment.payment_proof
                            }
                            alt="إثبات الدفع"
                            className="max-w-xs rounded-lg"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* سجل الحالة */}
          {request.status_logs && request.status_logs.length > 0 && (
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 border-opacity-50">
              <h2 className="text-2xl font-bold mb-6">سجل الحالة</h2>
              <div className="space-y-4">
                {request.status_logs.map((log) => (
                  <div
                    key={log.id}
                    className="bg-gray-800 bg-opacity-50 rounded-xl p-4"
                  >
                    <div className="flex justify-between items-start">
                    <div>
                      {/* 
                        <span className="text-gray-400">الحالة:</span>
                        <p
                          className={`font-bold ${getStatusColor(log.status)}`}
                        >
                          {getStatusText(log.status)}
                        </p> */}
                      </div>
                      <div className="text-sm text-gray-400">
                        {new Date(log.created_at).toLocaleDateString("ar-SA")}
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="text-gray-400">الملاحظات:</span>
                      <p className="font-bold">{log.notes}</p>
                    </div>
                    <div className="mt-2">
                      <span className="text-gray-400">تم التغيير بواسطة:</span>
                      <p className="font-bold">{log.changed_by_user.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Modal إضافة دفعة جديدة */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6">إضافة دفعة جديدة</h2>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">المبلغ</label>
                <input
                  type="number"
                  value={paymentForm.amount}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({
                      ...prev,
                      amount: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  min="0"
                  max={remainingAmount}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  طريقة الدفع
                </label>
                <select
                  value={paymentForm.payment_method}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({
                      ...prev,
                      payment_method: e.target.value,
                    }))
                  }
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
                <label className="block text-sm font-medium mb-2">
                  ملاحظات
                </label>
                <textarea
                  value={paymentForm.notes}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({
                      ...prev,
                      notes: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  إثبات الدفع
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {paymentError && (
                <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-2 rounded-lg">
                  {paymentError}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={paymentLoading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  {paymentLoading ? "جاري الإضافة..." : "إضافة الدفعة"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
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
      {paymentSuccess && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          تم إضافة الدفعة بنجاح
        </div>
      )}
    </div>
  );
};

export default PurchaseRequestDetails;
