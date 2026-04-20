import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const PaymentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [showImageModal, setShowImageModal] = useState(false);

  // التحقق من وجود البيانات في location state
  if (!location.state?.payment) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">لم يتم العثور على تفاصيل الدفعة</p>
        <button
          onClick={() => navigate('/dashboard/payment')}
          className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          العودة
        </button>
      </div>
    );
  }

  const payment = location.state.payment;

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-xl sm:text-2xl font-bold">تفاصيل الدفعة</h1>
          <button
            onClick={() => navigate('/dashboard/payment')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 w-full sm:w-auto"
          >
            العودة
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* معلومات الدفعة */}
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h2 className="text-lg font-semibold mb-4">معلومات الدفعة</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">رقم الدفعة</p>
                  <p className="font-medium">{payment.id}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">المبلغ</p>
                  <p className="font-medium">{payment.amount}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">طريقة الدفع</p>
                  <p className="font-medium">{payment.payment_method}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">تاريخ الدفع</p>
                  <p className="font-medium">
                    {new Date(payment.payment_date).toLocaleDateString('ar-SA')}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">الحالة</p>
                  <span className={`px-2 py-1 rounded-full text-sm ${
                    payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    payment.status === 'verified' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {payment.status}
                  </span>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">الملاحظات</p>
                  <p className="font-medium">{payment.notes || 'لا توجد ملاحظات'}</p>
                </div>
              </div>
            </div>

            {/* معلومات طلب الشراء */}
            <div className="border-b pb-4">
              <h2 className="text-lg font-semibold mb-4">معلومات طلب الشراء</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">رقم الطلب</p>
                  <p className="font-medium">{payment.purchase_request.id}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">المبلغ الإجمالي</p>
                  <p className="font-medium">{payment.purchase_request.total_amount}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">الدفعة المقدمة</p>
                  <p className="font-medium">{payment.purchase_request.down_payment_amount}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">حالة الطلب</p>
                  <span className={`px-2 py-1 rounded-full text-sm ${
                    payment.purchase_request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    payment.purchase_request.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {payment.purchase_request.status}
                  </span>
                </div>
              </div>
            </div>

            {/* معلومات العقار */}
            <div>
              <h2 className="text-lg font-semibold mb-4">معلومات العقار</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">عنوان العقار</p>
                  <p className="font-medium">{payment.purchase_request.property.title}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">السعر</p>
                  <p className="font-medium">{payment.purchase_request.property.price}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">الموقع</p>
                  <p className="font-medium">{payment.purchase_request.property.location}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">المساحة</p>
                  <p className="font-medium">{payment.purchase_request.property.area} متر مربع</p>
                </div>
              </div>
            </div>
          </div>

          {/* صورة إثبات الدفع */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">إثبات الدفع</h2>
            <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={`${import.meta.env.VITE_API_URL_STORAGE}${payment.payment_proof}`}
                alt="إثبات الدفع"
                className="w-full h-full object-contain cursor-pointer"
                onClick={() => setShowImageModal(true)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal for full-size image */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={`${process.env.REACT_APP_API_URL}/storage/${payment.payment_proof}`}
              alt="إثبات الدفع"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentDetails;