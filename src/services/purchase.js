import api from './api';

const PurchaseService = {
  createPurchaseRequest: async (propertyId, data) => {
    try {
      const formData = new FormData();
      formData.append('payment_method', data.payment_method);
      formData.append('notes', data.notes);
      if (data.payment_proof) {
        formData.append('payment_proof', data.payment_proof);
      }

      const response = await api.post(`/purchase-requests/${propertyId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تقديم طلب الشراء' };
    }
  },
  
  // الحصول على طلبات الشراء الخاصة بالمستخدم
  getMyPurchaseRequestsBuyer: async (page = 1) => {
    try {
      const response = await api.get(`/purchase-requests?buyer=true&page=${page}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب طلبات الشراء' };
    }
  },
  // الحصول على طلبات البيع الخاصة بالمستخدم
  getMyPurchaseRequestSeller: async (page = 1) => {
    try {
      const response = await api.get(`/purchase-requests?seller=true&page=${page}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب طلبات الشراء' };
    }
  },
  
  // الحصول على تفاصيل طلب شراء محدد
  getPurchaseRequestDetails: async (requestId) => {
    try {
      const response = await api.get(`/purchase-requests/${requestId}`);
      return response.data.purchase_request;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب تفاصيل طلب الشراء' };
    }
  },

  // إضافة دفعة جديدة
  addPayment: async (requestId, data) => {
    try {
      const formData = new FormData();
      formData.append('amount', data.amount);
      formData.append('payment_method', data.payment_method);
      formData.append('notes', data.notes);
      if (data.payment_proof) {
        formData.append('payment_proof', data.payment_proof);
      }

      const response = await api.post(`/purchase-requests/${requestId}/payments`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء إضافة الدفعة' };
    }
  },

  // تحديث حالة طلب الشراء
  updatePurchaseRequestStatus: async (requestId, status) => {
    try {
      const response = await api.post(`/purchase-requests/update/${requestId}`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تحديث حالة طلب الشراء' };
    }
  },
};

export default PurchaseService; 