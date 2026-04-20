import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth';
import { motion } from "framer-motion";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // التحقق من تسجيل الدخول
    if (!AuthService.isLoggedIn()) {
      navigate('/login');
      return;
    }

    // الحصول على بيانات المستخدم الحالي
    const currentUser = AuthService.getCurrentUser();
    setUser(currentUser);
  }, [navigate]);

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  const handleChangePassword = () => {
    navigate('/change-password');
  };

  if (!user) {
    return (
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden p-6">
          <p className="text-center">جاري تحميل البيانات...</p>
        </div>
    );
  }

  return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-blue-700 relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-30 blur-2xl animate-pulse z-0" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-br from-pink-400 to-blue-600 rounded-full opacity-30 blur-2xl animate-pulse z-0" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">الملف الشخصي</h2>
          
          <div className="p-6">
            <div className="mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-3xl font-bold">
                  {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                </div>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">{user.name}</h3>
              <p className="text-gray-300 text-center">{user.email}</p>
            </div>
  
            <div className="space-y-3">
              <button
                onClick={handleChangePassword}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
              >
                تغيير كلمة المرور
              </button>
              
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
              >
                تسجيل الخروج
              </button>
            </div>
          </div>
          </motion.div>
      </div>
  );
};

export default Profile;