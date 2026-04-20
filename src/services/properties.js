import api from './api';

// خدمات العقارات
const PropertiesService = {
  // الحصول على العقارات الخاصة بالمستخدم
  getMyProperties: async (page = 1) => {
    try {
      const response = await api.get(`/properties?my_properties=true&page=${page}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب العقارات' };
    }
  },

  // الحصول على جميع العقارات
  getAllProperties: async (filters = {}, page = 1) => {
    try {
      
      const queryParams = new URLSearchParams({
        page,
        ...filters
      });
      console.log(`/properties?${queryParams.toString()}`)
      const response = await api.get(`/properties?${queryParams.toString()}`);
      console.log(response)
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب العقارات' };
    }
  },

  // إضافة عقار جديد
  addProperty: async (propertyData) => {
    try {
      const formData = new FormData();
      
      // إضافة البيانات الأساسية
      formData.append('title', propertyData.title);
      formData.append('description', propertyData.description);
      formData.append('price', propertyData.price);
      formData.append('type', propertyData.type);
      formData.append('location', propertyData.location);
      formData.append('address', propertyData.address);
      formData.append('floor_number', propertyData.floor_number);
      formData.append('rooms', propertyData.rooms);
      formData.append('bathrooms', propertyData.bathrooms);
      formData.append('area', propertyData.area);
      
      // إضافة الشروط الإضافية
      if (propertyData.additional_conditions && propertyData.additional_conditions.length > 0) {
        propertyData.additional_conditions.forEach((condition, index) => {
          formData.append(`additional_conditions[${index}]`, condition);
        });
      }
      
      // إضافة الصور
      if (propertyData.images && propertyData.images.length > 0) {
        propertyData.images.forEach((image, index) => {
          formData.append(`images[${index}]`, image);
        });
      }
      
      const response = await api.post('/properties', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء إضافة العقار' };
    }
  },
  // الحصول على تفاصيل عقار محدد
  getPropertyDetails: async (id) => {
    try {
      const response = await api.get(`/properties/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب تفاصيل العقار' };
    }
  },

  // الحصول على العقارات غير المتاحة (تحتاج موافقة)
  getUnavailableProperties: async (page = 1) => {
    try {
      const response = await api.get(`/admin/properties/unavailable?page=${page}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب العقارات غير المتاحة' };
    }
  },

  // تغيير حالة توفر العقار (الموافقة)
  changePropertyAvailability: async (propertyId, isAvailable) => {
    try {
      const response = await api.get(`/properties/availability/${propertyId}`, {
        params: { available: isAvailable }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تغيير حالة العقار' };
    }
  },

  // رفض العقار
  rejectProperty: async (propertyId) => {
    try {
      const response = await api.get(`/properties/availability/${propertyId}`,{
        'status': 'inactive'
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء رفض العقار' };
    }
  },

  // إرسال طلب إلى المشرف
  sendPropertyRequest: async (property_id, action_type, details) => {
    try {
      const response = await api.post('properties-requests/send', {
        property_id,
        action_type,
        details
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء إرسال الطلب' };
    }
  },

  // جلب طلبات المستخدم
  getPropertyRequests: async (status) => {
    try {
      const params = status ? { status } : {};
      const response = await api.get('properties-requests', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب الطلبات' };
    }
  },

  // تحديث حالة طلب العقار
  updatePropertyRequestStatus: async (id, status) => {
    try {
      const response = await api.post(`properties-requests/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تحديث حالة الطلب' };
    }
  },

  // تعديل عقار
  updateProperty: async (id, propertyData) => {
    try {
      const formData = new FormData();
      formData.append('title', propertyData.title);
      formData.append('description', propertyData.description);
      formData.append('price', propertyData.price);
      formData.append('type', propertyData.type);
      formData.append('location', propertyData.location);
      formData.append('address', propertyData.address);
      formData.append('floor_number', propertyData.floor_number);
      formData.append('rooms', propertyData.rooms);
      formData.append('area', propertyData.area);
      formData.append('status', propertyData.status);
      // الشروط الإضافية
      if (propertyData.additional_conditions && propertyData.additional_conditions.length > 0) {
        propertyData.additional_conditions.forEach((condition, index) => {
          formData.append(`additional_conditions[${index}]`, condition);
        });
      }
      // حذف الصور
      if (propertyData.delete_images && propertyData.delete_images.length > 0) {
        propertyData.delete_images.forEach((imgId, index) => {
          formData.append(`delete_images[${index}]`, imgId);
        });
      }
      // إضافة صور جديدة
      if (propertyData.new_images && propertyData.new_images.length > 0) {
        propertyData.new_images.forEach((img, index) => {
          formData.append(`new_images[${index}]`, img);
        });
      }
      const response = await api.post(`properties/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تعديل العقار' };
    }
  },

  // تحديث حالة العقار (تفعيل/إلغاء تفعيل)
  updatePropertyStatus: async (id, status) => {
    try {
      const response = await api.patch(`/properties/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء تحديث حالة العقار' };
    }
  },

  // حذف عقار
  deleteProperty: async (id) => {
    try {
      const response = await api.delete(`/properties/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء حذف العقار' };
    }
  },
  
};

export default PropertiesService;