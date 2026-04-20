import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthService from '../../services/auth';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const currentUser = AuthService.getCurrentUser();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    AuthService.logout();
    window.location.href = '/login';
  };

  const navLinks = [
    { 
      path: '/dashboard', 
      name: 'لوحة القيادة', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    { 
      path: '/dashboard/users', 
      name: 'إدارة المستخدمين', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    { 
      path: '/dashboard/all-properties', 
      name: 'إدارة العقارات', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    { 
      path: '/dashboard/pending-properties', 
      name: 'العقارات المعلقة', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      path: '/dashboard/property-requests', 
      name: 'طلبات المستخدمين', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    { 
      path: '/dashboard/payment', 
      name: "إدارة المدفوعات", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    { 
      path: '/change-password', 
      name: 'تغيير كلمة المرور', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
      )
    },
  ];

  return (
    <>
      {/* زر القائمة للشاشات الصغيرة */}
      <button
        className="md:hidden fixed top-4 left-4 z-[60] p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-gray-900 group"
        onClick={toggleSidebar}
      >
        {/* تأثير النبضة */}
        <div className="absolute inset-0 bg-blue-500 rounded-xl animate-ping opacity-20 group-hover:opacity-30"></div>
        
        <div className="relative z-10 transition-transform duration-300">
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </div>
      </button>

      {/* الخلفية الداكنة عند فتح القائمة في الشاشات الصغيرة */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-all duration-300"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* القائمة الجانبية */}
      <div 
        className={`fixed inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-all duration-300 ease-in-out bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 text-white w-80 z-50 md:relative md:flex md:flex-col md:h-auto shadow-2xl overflow-hidden border-r border-gray-700/50`}
      >
        {/* خلفية متحركة */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-purple-600/5 to-blue-600/5 animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col h-full">
          {/* رأس الشريط الجانبي */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center justify-center">
              <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-3 rounded-xl shadow-lg ml-3 relative overflow-hidden group">
                {/* تأثير الإضاءة */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200 bg-clip-text text-transparent">
                  لوحة التحكم
                </h2>
                <p className="text-sm text-gray-400 mt-1">إدارة النظام</p>
              </div>
            </div>
          </div>

          {/* روابط التنقل */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`group flex items-center py-4 px-4 rounded-xl transition-all duration-300 hover:scale-105 relative overflow-hidden ${
                  location.pathname === link.path
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setIsOpen(false)}
              >
                {/* خلفية متدرجة للعنصر النشط */}
                {location.pathname !== link.path && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/10 group-hover:via-blue-500/20 group-hover:to-blue-600/10 rounded-xl transition-all duration-300"></div>
                )}
                
                {/* أيقونة */}
                <div className={`${
                  location.pathname === link.path 
                    ? 'bg-blue-500 shadow-lg shadow-blue-500/25' 
                    : 'bg-gray-700 group-hover:bg-blue-600/20'
                } p-3 rounded-lg ml-4 transition-all duration-300 relative z-10 group-hover:scale-110`}>
                  {link.icon}
                </div>
                
                {/* النص */}
                <div className="flex-1 relative z-10">
                  <span className="font-medium text-sm">{link.name}</span>
                </div>
                
                {/* مؤشر العنصر النشط */}
                {location.pathname === link.path && (
                  <div className="w-2 h-2 rounded-full bg-blue-300 animate-pulse relative z-10"></div>
                )}
                
                {/* سهم للعنصر غير النشط */}
                {location.pathname !== link.path && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 relative z-10">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </Link>
            ))}
          </nav>

          {/* فاصل */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mx-4"></div>

          {/* معلومات المستخدم وزر تسجيل الخروج */}
          <div className="p-4">
            {/* معلومات المستخدم */}
            <div className="flex items-center p-4 mb-4 bg-gray-700/30 rounded-xl border border-gray-600/30 backdrop-blur-sm">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg relative overflow-hidden">
                  {/* تأثير اللمعان */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative z-10">{currentUser?.name?.charAt(0) || 'م'}</span>
                </div>
                {/* نقطة الحالة */}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-gray-800 rounded-full animate-pulse"></div>
              </div>
              <div className="mr-3 flex-1">
                <div className="font-semibold text-white text-sm">{currentUser?.name || 'مستخدم النظام'}</div>
                <div className="text-xs text-gray-400">{currentUser?.email || 'user@example.com'}</div>
                <div className="inline-block mt-1 px-2 py-0.5 bg-blue-600/20 text-blue-300 text-xs rounded-full">
                  {currentUser?.role === 'admin' ? 'مدير' : 'مستخدم'}
                </div>
              </div>
            </div>
            
            {/* زر العودة للموقع */}
            <Link 
              to="/" 
              className="group flex items-center w-full py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-300 mb-3 hover:scale-105"
            >
              <div className="bg-gray-700 group-hover:bg-green-600/20 p-2.5 rounded-lg ml-3 transition-all duration-300 group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m0 0v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-medium text-sm">العودة للموقع</span>
            </Link>
            
            {/* زر تسجيل الخروج */}
            <button 
              onClick={handleLogout}
              className="group flex items-center w-full py-3 px-4 rounded-xl text-gray-300 hover:text-red-300 hover:bg-red-600/20 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-gray-700 group-hover:bg-red-600/30 p-2.5 rounded-lg ml-3 transition-all duration-300 group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <span className="font-medium text-sm">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;