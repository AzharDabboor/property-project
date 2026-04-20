import api from './api';

const PaymentsService = {
  // Get all payments with optional status filter
  getPayments: async (status = null, page = 1) => {
    try {
      const url = status 
        ? `/payments?status=${status}&page=${page}`
        : `/payments?page=${page}`;
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب المدفوعات' };
    }
  },

  // Get payment details
  getPaymentDetails: async (paymentId) => {
    try {
      const response = await api.get(`/payments/${paymentId}`);
      return response.data.payment;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب تفاصيل الدفعة' };
    }
  },

  // Update payment status
  updatePaymentStatus: async (paymentId, data) => {
    try {
      const response = await api.post(`/payments/${paymentId}/verify`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تحديث حالة الدفع' };
    }
  }
};

export default PaymentsService; 