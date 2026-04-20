import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { getStats, getPropertyStats } from '../../services/dashboard';
import StatsCard from '../../Components/Dashboard/StatsCard';
import ActivityList from '../../Components/Dashboard/ActivityList';
import {
  GrowthChart,
  RevenueChart,
  PropertyDistribution,
  PriceDistributionChart,
  PropertiesTimelineChart,
  PropertyStatusChart,
  AuctionTimelineChart,
  BidActivityChart,
  UserGrowthChart,
  UserActivityChart,
  RevenueTimelineChart,
  TransactionTrendsChart,
  PaymentMethodsChart
} from '../../Components/Dashboard/Charts';

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [propertyStats, setPropertyStats] = useState(null);
  const [period, setPeriod] = useState('monthly');
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    
    try {
      const generalResponse = await getStats(period);
      setStats(generalResponse.data);

      try {
        const propertyResponse = await getPropertyStats(period);
        setPropertyStats(propertyResponse.data);
      } catch (propertyError) {
        console.error('Error fetching property stats:', propertyError);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">خطأ في تحميل البيانات</h2>
          <p className="text-gray-600 mb-4">حدث خطأ أثناء تحميل بيانات لوحة القيادة</p>
          <button 
            onClick={fetchStats}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                لوحة القيادة
              </h1>
              <p className="text-gray-600">نظرة شاملة على أداء منصة العقارات</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>📊</span>
                <span>آخر تحديث: {new Date().toLocaleString('ar-SA', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <select 
                value={period} 
                onChange={(e) => setPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              >
                <option value="daily">يومي</option>
                <option value="weekly">أسبوعي</option>
                <option value="monthly">شهري</option>
                <option value="yearly">سنوي</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* الإحصائيات الرئيسية */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></span>
            الإحصائيات الرئيسية
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <StatsCard title="إجمالي المستخدمين" value={stats.overview.total_users} icon="👥" color="blue" />
            <StatsCard title="إجمالي العقارات" value={stats.overview.total_properties} icon="🏠" color="green" />
            <StatsCard title="المزادات النشطة" value={stats.overview.active_auctions} icon="🔨" color="yellow" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard title="المستخدمين النشطين" value={stats.overview.active_users} icon="⚡" color="indigo" />
            <StatsCard title="العقارات النشطة" value={stats.overview.active_properties} icon="✅" color="green" />
            <StatsCard title="الطلبات المعلقة" value={stats.overview.pending_requests} icon="⏳" color="yellow" />
            <StatsCard title="معدل نجاح المزادات" value={`${stats.auction_performance?.rate || 0}%`} icon="📈" color="green" />
          </div>
        </section>

        {/* نظرة عامة */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></span>
            نظرة عامة
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  📈 مخطط النمو
                </h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">آخر 12 شهر</span>
              </div>
              <GrowthChart data={stats.growth_data} />
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  🏠 توزيع العقارات
                </h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">حسب النوع</span>
              </div>
              <PropertyDistribution data={stats.property_distribution} />
            </div>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  💰 الإيرادات الشهرية
                </h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">بالدولار الأمريكي</span>
              </div>
              <RevenueChart data={stats.revenue_chart} />
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  🔔 الأنشطة الأخيرة
                </h3>
                <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">عرض الكل</button>
              </div>
              <ActivityList activities={stats.recent_activities} />
            </div>
          </div>
        </section>

        {/* أفضل الأداء */}
        {stats.top_performers && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-yellow-500 to-yellow-600 rounded-full"></span>
              أفضل الأداء
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                  🏆 أفضل العقارات
                </h3>
                <div className="space-y-4">
                  {stats.top_performers.top_properties?.slice(0, 5).map((property) => (
                    <div key={property.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-100 hover:shadow-md transition-all">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{property.title}</h4>
                        <p className="text-sm text-gray-600">{property.location}</p>
                        <p className="text-sm text-blue-600 font-semibold">{property.price ? property.price.toLocaleString() : '0'} دولار</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          property.status === 'active' ? 'bg-green-100 text-green-800' :
                          property.status === 'sold' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {property.status === 'active' ? 'نشط' : property.status === 'sold' ? 'مباع' : 'معلق'}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          {property.type === 'sale' ? 'للبيع' : property.type === 'rent' ? 'للإيجار' : 'مزاد'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                  👑 المستخدمين الأكثر نشاطاً
                </h3>
                <div className="space-y-4">
                  {stats.top_performers.most_active_users?.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-purple-50 rounded-lg border border-gray-100 hover:shadow-md transition-all">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{user.name}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role === 'admin' ? 'مدير' : 'مستخدم'}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{user.properties_count} عقار</p>
                        <p className="text-xs text-gray-500">{user.auction_bids_count} مزايدة</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* الإحصائيات التفصيلية */}
        <div className="space-y-12">
          {/* إحصائيات العقارات */}
          {propertyStats && (
            <section className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6">
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                  🏠 إحصائيات العقارات
                </h2>
                <p className="text-green-100">تحليل شامل لأداء العقارات على المنصة</p>
              </div>
              <div className="p-6 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <StatsCard title="متوسط السعر" value={propertyStats.overview.average_price ? `${propertyStats.overview.average_price.toLocaleString()} دولار` : '0 دولار'} icon="💲" color="blue" />
                  <StatsCard title="القيمة الإجمالية" value={propertyStats.overview.total_value ? `${propertyStats.overview.total_value.toLocaleString()} دولار` : '0 دولار'} icon="💰" color="green" />
                  <StatsCard title="العقارات المباعة" value={propertyStats.overview.sold_properties || 0} icon="✅" color="purple" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">توزيع الأسعار</h3>
                    <PriceDistributionChart data={propertyStats.price_distribution} />
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">حسب الحالة</h3>
                    <PropertyStatusChart data={propertyStats.properties_by_status} />
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">الجدول الزمني للعقارات</h3>
                  <PropertiesTimelineChart data={propertyStats.properties_timeline} />
                </div>
              </div>
            </section>
          )}

          {/* Footer */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center">
              <div className="text-blue-600 text-3xl mr-4">💡</div>
              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-1">نصيحة</h4>
                <p className="text-blue-800">
                  يتم تحديث جميع البيانات تلقائياً عند تغيير الفترة الزمنية. 
                  للحصول على أفضل النتائج، قم بمراجعة البيانات بشكل دوري.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome; 