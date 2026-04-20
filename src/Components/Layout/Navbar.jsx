import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../../services/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = AuthService.isLoggedIn();
  const currentUser = AuthService.getCurrentUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };
  
  return (
    <header className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 shadow-2xl relative  animate-navbar-slide z-50">
      {/* خلفية متحركة */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 animate-pulse"></div>
      
      <div className="container mx-auto px-4 py-4 relative z-10">
        <div className="flex justify-between items-center">
          {/* الشعار */}
          <Link to="/" className="group flex items-center transition-all duration-300 hover:scale-105">
            <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-3 rounded-xl shadow-lg mr-3 group-hover:shadow-blue-500/25 group-hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              {/* تأثير الإضاءة */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white relative z-10" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </div>
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:via-blue-200 group-hover:to-blue-100 transition-all duration-300">
                عقارات العرب
              </span>
            </div>
        </Link>

        {/* زر القائمة للجوال */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-gray-800 group"
          >
              {/* تأثير النبضة */}
              <div className="absolute inset-0 bg-blue-500 rounded-xl animate-ping opacity-20 group-hover:opacity-30"></div>
              
              <div className="relative z-10 transition-transform duration-300">
            {isMobileMenuOpen ? (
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
        </div>

        {/* روابط التنقل للشاشات الكبيرة */}
          <nav className="hidden md:flex space-x-2 rtl:space-x-reverse">
            {[
              { to: "/", label: "الرئيسية", icon: "🏠" },
              { to: "/properties", label: "العقارات", icon: "🏢" },
              { to: "/my-properties", label: "عقاراتي", icon: "📋" },
              { to: "/about", label: "من نحن", icon: "ℹ️" },
              { to: "/contact", label: "اتصل بنا", icon: "📞" }
            ].map((item, index) => (
              <Link 
                key={item.to}
                to={item.to} 
                className="group relative px-4 py-2.5 rounded-lg text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 overflow-hidden navbar-link"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* خلفية متدرجة */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/0 to-blue-600/0 group-hover:from-blue-600/20 group-hover:via-blue-500/30 group-hover:to-blue-600/20 rounded-lg transition-all duration-300"></div>
                
                {/* حدود متوهجة */}
                <div className="absolute inset-0 border border-transparent group-hover:border-blue-400/30 rounded-lg transition-all duration-300"></div>
                
                {/* المحتوى */}
                <div className="relative z-10 flex items-center gap-2">
                  <span className="text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300">{item.icon}</span>
                  <span className="bg-gradient-to-r from-gray-300 to-gray-200 group-hover:from-white group-hover:to-blue-100 bg-clip-text text-transparent transition-all duration-300">
                    {item.label}
                  </span>
            </div>
            
                {/* شريط التحتي */}
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-300 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></div>
          </Link>
            ))}
        </nav>

        {/* أزرار تسجيل الدخول للشاشات الكبيرة */}
        <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
          {isLoggedIn ? (
            <div className="relative group">
                <button className="flex items-center gap-3 text-gray-300 hover:text-white bg-gray-700/50 hover:bg-gray-700/80 px-4 py-2.5 rounded-xl transition-all duration-300 hover:scale-105 border border-gray-600/50 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10">
                  {/* الصورة الرمزية */}
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg relative overflow-hidden">
                      {/* تأثير اللمعان */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      <span className="relative z-10">{currentUser?.name?.charAt(0) || 'م'}</span>
                    </div>
                    {/* نقطة الحالة */}
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-gray-800 rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* معلومات المستخدم */}
                  <div className="text-right">
                    <div className="font-medium text-sm">{currentUser?.name}</div>
                    <div className="text-xs text-gray-400">{currentUser?.role === 'admin' ? 'مدير' : 'مستخدم'}</div>
                </div>
                  
                  {/* سهم القائمة */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
                
                {/* القائمة المنسدلة */}
                <div className="absolute left-0 mt-3  w-56 bg-gray-800/95 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-700/50 py-2 z-[9999] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 dropdown-menu">
                  {/* سهم القائمة */}
                  <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-800 border-l border-t z-[9999] border-gray-700/50 transform rotate-45"></div>
                  
                  {[
                    { to: "/profile", label: "الملف الشخصي", icon: "👤" },
                    { to: "/change-password", label: "تغيير كلمة المرور", icon: "🔒" },
                    ...(currentUser?.role === 'admin' ? [{ to: "/dashboard", label: "لوحة القيادة", icon: "📊" }] : [])
                  ].map((item) => (
                    <Link 
                      key={item.to}
                      to={item.to} 
                      className="group/item flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-200"
                    >
                      <span className="text-base opacity-80 group-hover/item:opacity-100 transition-opacity">{item.icon}</span>
                      <span className="group-hover/item:translate-x-1 transition-transform duration-200">{item.label}</span>
                    </Link>
                  ))}
                  
                  {/* فاصل */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent my-2 mx-4"></div>
                  
                  {/* زر تسجيل الخروج */}
                  <button 
                    onClick={handleLogout} 
                    className="group/item flex items-center gap-3 w-full px-4 py-3 text-sm text-red-300 hover:text-red-200 hover:bg-red-600/20 transition-all duration-200"
                  >
                    <span className="text-base opacity-80 group-hover/item:opacity-100 transition-opacity">🚪</span>
                    <span className="group-hover/item:translate-x-1 transition-transform duration-200">تسجيل الخروج</span>
                  </button>
                </div>
            </div>
          ) : (
              <div className="flex space-x-3 rtl:space-x-reverse">
                <Link 
                  to="/login" 
                  className="group relative px-5 py-2.5 text-gray-300 hover:text-white border border-gray-600 hover:border-blue-500 rounded-lg font-medium transition-all duration-300 hover:scale-105 overflow-hidden btn-ripple"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/10 group-hover:to-blue-600/20 transition-all duration-300"></div>
                  <span className="relative z-10">تسجيل الدخول</span>
                </Link>
                
                <Link 
                  to="/register" 
                  className="group relative px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 rounded-lg font-medium shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 overflow-hidden btn-ripple"
                >
                  {/* تأثير اللمعان */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative z-10">إنشاء حساب</span>
                </Link>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* قائمة الجوال المحسنة */}
      <div className={`md:hidden bg-gray-800/95 backdrop-blur-sm border-t border-gray-700/50 transition-all duration-300 ${isMobileMenuOpen ? 'max-h-screen opacity-100 animate-mobile-menu' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="container mx-auto px-4 py-4">
          {/* روابط التنقل */}
          <nav className="space-y-2 mb-6">
            {[
              { to: "/", label: "الرئيسية", icon: "🏠" },
              { to: "/properties", label: "العقارات", icon: "🏢" },
              { to: "/my-properties", label: "عقاراتي", icon: "📋" },
              { to: "/about", label: "من نحن", icon: "ℹ️" },
              { to: "/contact", label: "اتصل بنا", icon: "📞" }
            ].map((item, index) => (
              <Link 
                key={item.to}
                to={item.to} 
                className="group flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-700/50 px-4 py-3 rounded-lg transition-all duration-200 hover:translate-x-2"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="w-10 h-10 bg-gray-700 group-hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <span className="font-medium">{item.label}</span>
                <div className="mr-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
            </nav>
            
          {/* فاصل */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-6"></div>
            
          {/* قسم المستخدم */}
              {isLoggedIn ? (
            <div className="space-y-3">
              {/* معلومات المستخدم */}
              <div className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-xl border border-gray-600/30">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {currentUser?.name?.charAt(0) || 'م'}
                    </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-gray-800 rounded-full"></div>
                    </div>
                <div className="flex-1">
                  <div className="font-semibold text-white text-lg">{currentUser?.name}</div>
                  <div className="text-sm text-gray-400">{currentUser?.email}</div>
                  <div className="inline-block mt-1 px-2 py-1 bg-blue-600/20 text-blue-300 text-xs rounded-full">
                    {currentUser?.role === 'admin' ? 'مدير' : 'مستخدم'}
                  </div>
                </div>
                    </div>
              
              {/* روابط المستخدم */}
              {[
                { to: "/profile", label: "الملف الشخصي", icon: "👤" },
                { to: "/change-password", label: "تغيير كلمة المرور", icon: "🔒" },
                ...(currentUser?.role === 'admin' ? [{ to: "/dashboard", label: "لوحة القيادة", icon: "📊" }] : [])
              ].map((item) => (
                <Link 
                  key={item.to}
                  to={item.to} 
                  className="group flex items-center gap-4 text-gray-300 hover:text-white hover:bg-gray-700/50 px-4 py-3 rounded-lg transition-all duration-200 hover:translate-x-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="w-10 h-10 bg-gray-700 group-hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                    <span className="text-lg">{item.icon}</span>
                    </div>
                  <span className="font-medium">{item.label}</span>
                  </Link>
              ))}
              
              {/* زر تسجيل الخروج */}
              <button 
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="group flex items-center gap-4 w-full text-red-300 hover:text-red-200 hover:bg-red-600/20 px-4 py-3 rounded-lg transition-all duration-200 hover:translate-x-2"
              >
                <div className="w-10 h-10 bg-gray-700 group-hover:bg-red-600 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                  <span className="text-lg">🚪</span>
                </div>
                <span className="font-medium">تسجيل الخروج</span>
              </button>
                </div>
              ) : (
            <div className="space-y-3">
              <Link 
                to="/login" 
                className="group flex items-center justify-center gap-3 w-full text-gray-300 hover:text-white border border-gray-600 hover:border-blue-500 px-4 py-3 rounded-lg font-medium transition-all duration-200 hover:bg-blue-600/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-lg">🔑</span>
                <span>تسجيل الدخول</span>
              </Link>
              
              <Link 
                to="/register" 
                className="group flex items-center justify-center gap-3 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-4 py-3 rounded-lg font-medium shadow-lg transition-all duration-200 hover:scale-105"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-lg">✨</span>
                <span>إنشاء حساب</span>
              </Link>
                </div>
              )}
            </div>
          </div>
    </header>
  );
};

export default Navbar;