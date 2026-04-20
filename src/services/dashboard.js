import api from './api';

// جلب الإحصائيات العامة
export const getStats = async (period = 'monthly') => {
  try {
    const response = await api.get(`/dashboard/stats?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
};

// جلب إحصائيات العقارات
export const getPropertyStats = async (period = 'monthly') => {
  try {
    const response = await api.get(`/dashboard/properties/stats?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching property stats:', error);
    throw error;
  }
};

// جلب إحصائيات المزادات
export const getAuctionStats = async (period = 'monthly') => {
  try {
    const response = await api.get(`/dashboard/auctions/stats?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching auction stats:', error);
    throw error;
  }
};

// جلب إحصائيات المستخدمين
export const getUserStats = async (period = 'monthly') => {
  try {
    const response = await api.get(`/dashboard/users/stats?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user stats:', error);
    throw error;
  }
};

// جلب إحصائيات المدفوعات
export const getPaymentStats = async (period = 'monthly') => {
  try {
    const response = await api.get(`/dashboard/payments/stats?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching payment stats:', error);
    throw error;
  }
};
