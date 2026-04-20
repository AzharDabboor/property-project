import React from 'react';
import { motion } from 'framer-motion';
import PropertyCard from '../Card/PropertyCard';
import { useNavigate } from 'react-router-dom';

const FeaturedProperties = () => {
  const nav = useNavigate()
  const featuredProperties = [
    {
      id: 1,
      name: 'فيلا فاخرة ',
      description: 'فيلا مساحة 400م² في حي الرائد، 4 غرف نوم، 3 حمامات، مسبح خاص',
      price: '2,500,000 $',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'شقة للبيع ',
      description: 'شقة حديثة 180م² في حي الصفا، 3 غرف نوم، دورتين مياه، مواقف متعددة',
      price: '1,200,000 $',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      name: 'أرض سكنية ',
      description: 'أرض سكنية 600م² في حي الجلوية، موقع مميز قريب من الخدمات والمرافق',
      price: '850,000 $',
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      name: 'مكتب تجاري ',
      description: 'مكتب فاخر 150م² في الحي التجاري، مدخل مستقل، نظام أمن متكامل',
      price: '1,800,000 $',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80'
    },
  ];

  return (
    <section id="properties" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-500 rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100 leading-tight md:leading-tight lg:leading-tight py-2">عقارات مميزة</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">اكتشف مجموعة مختارة من أفضل العقارات في المملكة</p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProperties.map((property, index) => (
            <React.Fragment key={index}>

              <PropertyCard index={index}  id ={property.id} image ={property.image}  name={property.name} price={property.price} description={property.description} />
            </React.Fragment>

       

          ))}

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-16"
        >
          <button
          onClick={()=> nav('/properties') }
          className="bg-transparent border-2 border-blue-400 text-blue-300 hover:bg-blue-900 hover:bg-opacity-30 font-bold py-3 px-8 rounded-xl hover:shadow-lg transition duration-300 transform active:scale-95">
            عرض المزيد من العقارات
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProperties;