import React, { useEffect } from 'react'

import * as Components from '../../Components'

const Home = () => {



    // إضافة تأثير حركي عند التمرير
    useEffect(() => {
      const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;
          
          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-active');
          }
        });
      };
      
      window.addEventListener('scroll', animateOnScroll);
      // تشغيل التأثير عند تحميل الصفحة
      animateOnScroll();
      
      return () => window.removeEventListener('scroll', animateOnScroll);
    }, []);
  return (


    <div className="min-h-screen">
      
      <Components.Hero/>
      <div className="animate-on-scroll mb-5 mt-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.AboutUs/>
      </div>
      <div className="animate-on-scroll mb-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.FeaturedProducts/>
      </div>
      <div className="animate-on-scroll mb-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.Features/>
      </div>
      <div className="animate-on-scroll mb-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.Testimonials/>
      </div>
      <div className="animate-on-scroll mb-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.FAQ/>
      </div>
      <div className="animate-on-scroll mb-5 opacity-0 transition-all duration-1000 transform translate-y-10">
        <Components.Contact/>
      </div>
      

    </div>


  )
}

export default Home
