import api from "./api";

const AuctionService = {


  // إنشاء مزاد جديد
  createAuction: async (id , auctionData) => {
    try {
      const response = await api.post('/auctions/'+id, auctionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء إنشاء المزاد' };
    }
  },

  // جلب مزاد حسب المعرف
  getAuctionById: async (id) => {
    try {
      const response = await api.get('/auctions/property/' + id);
      console.log(response.data)
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء جلب بيانات المزاد' };
    }
  },

  // إضافة مزايدة جديدة
  addBid: async (id, amount) => {
    try {
      const response = await api.post('/auctions/' + id + '/bids', { amount });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'حدث خطأ أثناء إضافة المزايدة' };
    }
  },
}

export default AuctionService;