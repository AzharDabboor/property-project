import React from 'react';

const ActivityList = ({ activities }) => {
  const formatTime = (timeString) => {
    const date = new Date(timeString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `منذ ${minutes} دقيقة`;
    } else if (hours < 24) {
      return `منذ ${hours} ساعة`;
    } else {
      return `منذ ${days} يوم`;
    }
  };

  const getActivityColor = (type) => {
    const colors = {
      user_registered: 'bg-blue-100 text-blue-800',
      property_created: 'bg-green-100 text-green-800',
      auction_created: 'bg-yellow-100 text-yellow-800',
      payment_received: 'bg-purple-100 text-purple-800',
      default: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || colors.default;
  };

  const getActivityIcon = (icon, type) => {
    // إذا كان الأيقون رمز تعبيري، استخدمه مباشرة
    if (icon && icon.length <= 2) {
      return icon;
    }
    
    // تحويل أيقونات API إلى رموز تعبيرية
    const iconMap = {
      'user-plus': '👥',
      'home': '🏠',
      'gavel': '🔨',
      'dollar-sign': '💰',
      'bell': '🔔',
      'check': '✅',
      'x': '❌'
    };
    
    return iconMap[icon] || iconMap[type] || '📊';
  };

  return (
    <div className="space-y-4">
      {activities && activities.length > 0 ? (
        activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-4 space-x-reverse">
            <div className={`p-2 rounded-full ${getActivityColor(activity.type)}`}>
              <span className="text-lg">{getActivityIcon(activity.icon, activity.type)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">
                  {activity.title}
                </p>
                <p className="text-xs text-gray-500">
                  {formatTime(activity.time)}
                </p>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {activity.description}
              </p>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-8">
          <div className="text-gray-400 text-4xl mb-4">📊</div>
          <p className="text-gray-500">لا توجد أنشطة حديثة</p>
        </div>
      )}
    </div>
  );
};

export default ActivityList; 