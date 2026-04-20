import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth';
import { motion } from "framer-motion";
const ResetPassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    password: '',
    password_confirmation: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.password_confirmation) {
      setError('كلمات المرور غير متطابقة');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await AuthService.resetPassword(formData.email, formData.otp, formData.password);
      alert('تم إعادة تعيين كلمة المرور بنجاح');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'فشل إعادة تعيين كلمة المرور. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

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
          <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-lg">اعادة تعيين كلمو المرور</h2>
          <div className="p-6">
            {error && (
              <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="email">
                  البريد الإلكتروني
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-300 leading-tight focus:outline-none focus:shadow-outline"
                  id="email"
                  type="email"
                  name="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="otp">
                  رمز التحقق
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-300 leading-tight focus:outline-none focus:shadow-outline"
                  id="otp"
                  type="text"
                  name="otp"
                  placeholder="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني"
                  value={formData.otp}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="password">
                  كلمة المرور الجديدة
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-300 leading-tight focus:outline-none focus:shadow-outline"
                  id="password"
                  type="password"
                  name="password"
                  placeholder="أدخل كلمة المرور الجديدة"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="8"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 text-sm font-bold mb-2" htmlFor="password_confirmation">
                  تأكيد كلمة المرور الجديدة
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-300 leading-tight focus:outline-none focus:shadow-outline"
                  id="password_confirmation"
                  type="password"
                  name="password_confirmation"
                  placeholder="أعد إدخال كلمة المرور الجديدة"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  required
                  minLength="8"
                />
              </div>
              <div className="flex items-center justify-between mb-4">
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'جاري إعادة التعيين...' : 'إعادة تعيين كلمة المرور'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
  );
};

export default ResetPassword;
