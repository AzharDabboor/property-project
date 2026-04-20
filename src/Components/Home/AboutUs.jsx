import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100 leading-tight md:leading-tight lg:leading-tight py-2">من نحن</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">خبرة سنوات في تقديم الحلول العقارية المبتكرة</p>
        </motion.div>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:w-1/2 relative"
          >
            <div className="relative z-10 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl p-4 shadow-2xl border border-gray-700 border-opacity-50 transform hover:scale-105 transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" 
                alt="شركة عقارية" 
                className="rounded-xl w-full h-auto object-cover shadow-lg"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:w-1/2"
          >
            <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">الريادة في مجال العقارات منذ 2010</h3>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">بدأت رحلتنا في تقديم الحلول العقارية قبل أكثر من عقد من الزمان، عندما أدركنا الحاجة الماسة لمنصة متكاملة تخدم جميع متطلبات السوق العقاري.</p>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">نؤمن في شركة "دارك" أن النجاح العقاري لا يعتمد فقط على توفير العقارات، بل على تقديم تجربة متكاملة تبدأ بالبحث وتنتهي بالتملك بكل يسر وسهولة.</p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg p-6 rounded-xl shadow-lg border border-gray-700 border-opacity-50"
              >
                <h4 className="font-bold text-xl mb-3 text-blue-300">رؤيتنا</h4>
                <p className="text-gray-300">أن نكون الوجهة الأولى لكل باحث عن حلول عقارية مبتكرة وموثوقة</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg p-6 rounded-xl shadow-lg border border-gray-700 border-opacity-50"
              >
                <h4 className="font-bold text-xl mb-3 text-blue-300">رسالتنا</h4>
                <p className="text-gray-300">تسهيل عملية البحث والتملك العقاري من خلال حلول تقنية متكاملة</p>
              </motion.div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center p-4 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg border border-gray-700 border-opacity-50"
              >
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">10+</div>
                <div className="text-gray-300 mt-2">سنوات خبرة</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center p-4 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg border border-gray-700 border-opacity-50"
              >
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">5,000+</div>
                <div className="text-gray-300 mt-2">عقار متاح</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center p-4 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg border border-gray-700 border-opacity-50"
              >
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">98%</div>
                <div className="text-gray-300 mt-2">رضا العملاء</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;