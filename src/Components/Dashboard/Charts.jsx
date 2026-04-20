import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// الألوان المستخدمة في المخططات
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// مخطط النمو العام
export const GrowthChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="users" 
          stroke="#8884d8" 
          name="المستخدمين" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="properties" 
          stroke="#82ca9d" 
          name="العقارات" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="auctions" 
          stroke="#ffc658" 
          name="المزادات" 
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// مخطط الإيرادات
export const RevenueChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip 
          formatter={(value) => [`${value.toLocaleString()} دولار`, 'الإيرادات']} 
        />
        <Area 
          type="monotone" 
          dataKey="revenue" 
          stroke="#8884d8" 
          fill="#8884d8" 
          fillOpacity={0.6}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// توزيع العقارات (مخطط دائري)
export const PropertyDistribution = ({ data }) => {
  const renderLabel = ({ name, percent }) => {
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderLabel}
          outerRadius={120}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

// مخطط توزيع الأسعار
export const PriceDistributionChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="range" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// مخطط الجدول الزمني للعقارات
export const PropertiesTimelineChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="created" 
          stroke="#82ca9d" 
          name="تم إنشاؤها" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="sold" 
          stroke="#8884d8" 
          name="تم بيعها" 
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// مخطط توزيع العقارات حسب الحالة
export const PropertyStatusChart = ({ data }) => {
  const renderLabel = ({ name, percent }) => {
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderLabel}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

// مخطط الجدول الزمني للمزادات
export const AuctionTimelineChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="created" 
          stroke="#82ca9d" 
          name="تم إنشاؤها" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="ended" 
          stroke="#8884d8" 
          name="انتهت" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="total_bids" 
          stroke="#ffc658" 
          name="إجمالي المزايدات" 
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// مخطط نشاط المزايدة
export const BidActivityChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip 
          formatter={(value, name) => {
            if (name === 'avg_amount') {
              return [`${value.toLocaleString()} دولار`, 'متوسط المبلغ'];
            }
            return [value, name === 'bids' ? 'المزايدات' : 'المزايدون'];
          }}
        />
        <Legend />
        <Bar dataKey="bids" fill="#8884d8" name="المزايدات" />
        <Bar dataKey="unique_bidders" fill="#82ca9d" name="المزايدون" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// مخطط نمو المستخدمين
export const UserGrowthChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="new_users" 
          stackId="1"
          stroke="#82ca9d" 
          fill="#82ca9d" 
          name="مستخدمون جدد"
        />
        <Area 
          type="monotone" 
          dataKey="total_users" 
          stackId="2"
          stroke="#8884d8" 
          fill="#8884d8" 
          name="إجمالي المستخدمين"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// مخطط نشاط المستخدمين
export const UserActivityChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="active_users" 
          stroke="#8884d8" 
          name="المستخدمون النشطون" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="new_properties" 
          stroke="#82ca9d" 
          name="العقارات الجديدة" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="new_bids" 
          stroke="#ffc658" 
          name="المزايدات الجديدة" 
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// مخطط الإيرادات الزمني
export const RevenueTimelineChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip 
          formatter={(value, name) => {
            if (name === 'revenue') {
              return [`${value.toLocaleString()} دولار`, 'الإيرادات'];
            } else if (name === 'avg_transaction') {
              return [`${value.toLocaleString()} دولار`, 'متوسط المعاملة'];
            }
            return [value, 'المعاملات'];
          }}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="revenue" 
          stroke="#8884d8" 
          fill="#8884d8" 
          fillOpacity={0.6}
          name="الإيرادات"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// مخطط اتجاهات المعاملات
export const TransactionTrendsChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="period" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="completed" fill="#22c55e" name="مكتملة" />
        <Bar dataKey="pending" fill="#f59e0b" name="معلقة" />
        <Bar dataKey="failed" fill="#ef4444" name="فاشلة" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// مخطط طرق الدفع
export const PaymentMethodsChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-gray-500">
        <div className="text-center">
          <div className="text-4xl mb-2">💳</div>
          <p>لا توجد بيانات لطرق الدفع</p>
        </div>
      </div>
    );
  }

  const renderLabel = ({ name, percent }) => {
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderLabel}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}; 