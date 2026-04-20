import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../../services/auth';
import { motion } from "framer-motion";
const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await AuthService.forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء إرسال طلب استعادة كلمة المرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
      
      <div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto"
      >
        <div className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-700 border-opacity-50">
          <div className="py-6 px-6 bg-gradient-to-r from-blue-600 to-blue-800 text-center">
            <h2 className="text-3xl font-bold text-white">استعادة كلمة المرور</h2>
          </div>
          <div className="p-8">
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 bg-red-900/50 backdrop-blur-xl border border-red-500/50 text-red-200 px-4 py-3 rounded-lg"
              >
                {error}
              </motion.div>
            )}
            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-green-900/50 backdrop-blur-xl border border-green-500/50 text-green-200 px-4 py-3 rounded-lg"
              >
                <p>تم إرسال رمز التحقق إلى بريدك الإلكتروني. يرجى التحقق من بريدك الإلكتروني واتباع التعليمات لإعادة تعيين كلمة المرور.</p>
                <div className="mt-4 text-center">
                  <Link 
                    to="/reset-password" 
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                  >
                    انتقل إلى صفحة إعادة تعيين كلمة المرور
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2" htmlFor="email">
                    البريد الإلكتروني
                  </label>
                  <input
                    className="w-full bg-gray-700/50 border border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    id="email"
                    type="email"
                    placeholder="أدخل بريدك الإلكتروني"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
              </div>
              <div className="flex items-center justify-between mb-4">
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'جاري الإرسال...' : 'إرسال رابط إعادة التعيين'}
                </button>
              </div>
            </form>
          )}
          </div>
          <hr className="my-6 border-gray-300" />
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium">
                العودة إلى تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
        </div>
      </div>
  );
};

export default ForgotPassword;