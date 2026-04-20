import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const MainDashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* الشريط الجانبي */}
      <Sidebar />

      {/* المحتوى الرئيسي */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* يمكن إضافة شريط علوي هنا إذا لزم الأمر */}
        {/* <header className="w-full shadow bg-white p-4">
          <h1 className="text-xl font-semibold text-gray-800">عنوان الصفحة</h1>
        </header> */}

        {/* منطقة عرض الصفحات الفرعية */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainDashboard;