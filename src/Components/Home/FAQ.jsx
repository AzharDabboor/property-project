import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const faqData = [
    {
      id: 1,
      question: "ما هي أنواع الخدمات العقارية التي تقدمونها؟",
      answer: "نقدم خدمات متكاملة تشمل التسويق العقاري، إدارة الممتلكات، تقييم العقارات، الوساطة في البيع والشراء، وخدمات التأجير للأفراد والشركات."
    },
    {
      id: 2,
      question: "هل توفرون خدمات التقييم العقاري المعتمدة؟",
      answer: "نعم، لدينا فريق من المثمنين العقاريين المعتمدين من الجهات المختصة لتقديم تقييمات دقيقة ومعتمدة للممتلكات."
    },
    {
      id: 3,
      question: "ما هي الرسوم على خدمات البيع أو التأجير؟",
      answer: "تختلف الرسوم حسب نوع الخدمة والعقار، ولكننا نعمل بشفافية تامة ويتم توضيح جميع التكاليف مقدمًا قبل البدء بالإجراءات."
    },
    {
      id: 4,
      question: "هل يمكن إدارة العقارات عن بعد من خلال منصتكم؟",
      answer: "نعم، نتيح لعملائنا إمكانية إدارة عقاراتهم إلكترونيًا، بما يشمل تتبع الإيجارات، الصيانة، تقارير الأداء، والتواصل مع المستأجرين من خلال لوحة تحكم مخصصة."
    },
    {
      id: 5,
      question: "هل تساعدون في استخراج التراخيص والمستندات الرسمية؟",
      answer: "نعم، نوفر خدمات استخراج التراخيص والتصاريح اللازمة سواء للبيع أو البناء أو التجديد، بالتعاون مع جهات رسمية."
    },
    {
      id: 6,
      question: "هل تقدمون دعماً فنياً أو استشارات عقارية؟",
      answer: "بالتأكيد، لدينا فريق متخصص لتقديم الدعم الفني واستشارات عقارية مخصصة بحسب نوع العقار واحتياجات العميل."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* تأثيرات الخلفية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 left-1/3 w-60 h-60 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">الأسئلة الشائعة</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">إجابات عن أكثر الاستفسارات تكرارًا حول خدماتنا العقارية</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          {faqData.map((faq, index) => (
            <motion.div 
              key={faq.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-4"
            >
              <motion.button
                className="w-full text-right p-6 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg rounded-xl border border-gray-700 border-opacity-50 flex justify-between items-center focus:outline-none hover:bg-gray-700 hover:bg-opacity-50 transition-all duration-300"
                onClick={() => toggleQuestion(index)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="font-medium text-lg text-blue-300">{faq.question}</span>
                <motion.svg
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  className="w-5 h-5 text-blue-400 transform transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </motion.button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-b-xl border-t border-gray-700 border-opacity-50">
                      <p className="text-gray-300">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
