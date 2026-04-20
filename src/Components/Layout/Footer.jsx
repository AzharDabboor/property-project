import React from 'react'
import {  Link  } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">عقارات العرب</h3>
          <p className="text-gray-300">نوفر لك أفضل العقارات في جميع أنحاء الوطن العربي بأسعار تنافسية وخدمة ممتازة.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-300 hover:text-white">الرئيسية</Link></li>
            <li><Link to="/properties" className="text-gray-300 hover:text-white">العقارات</Link></li>
            <li><Link to="/about" className="text-gray-300 hover:text-white">من نحن</Link></li>
            <li><Link to="/contact" className="text-gray-300 hover:text-white">اتصل بنا</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">اتصل بنا</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>العنوان</span>
            </li>
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>+963 123 456 789</span>
            </li>
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>info@arabproperties.com</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">تابعنا</h3>
          <div className="flex space-x-4 rtl:space-x-reverse">
            <a href="#" className="text-gray-300 hover:text-white">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-white">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.82 7.6c.004.1.007.198.007.298 0 3.045-2.318 6.56-6.56 6.56a6.529 6.529 0 01-3.532-1.033 4.618 4.618 0 003.407-.954 2.303 2.303 0 01-2.15-1.6 2.295 2.295 0 001.04-.04 2.302 2.302 0 01-1.847-2.256v-.029c.31.173.666.277 1.044.288a2.295 2.295 0 01-.713-3.07 6.54 6.54 0 004.749 2.407 2.302 2.302 0 013.926-2.098 4.602 4.602 0 001.463-.559 2.31 2.31 0 01-1.012 1.275 4.59 4.59 0 001.324-.363 4.66 4.66 0 01-1.147 1.195z" />
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-white">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.2 15.89h-2.48V9.85h2.48v8.04zm-1.24-9.13c-.79 0-1.42-.63-1.42-1.42s.63-1.42 1.42-1.42 1.42.63 1.42 1.42-.63 1.42-1.42 1.42zm10.48 9.13h-2.48v-3.91c0-.92-.02-2.1-1.28-2.1-1.28 0-1.48 1-1.48 2.04v3.97h-2.47V9.85h2.37v1.09h.03c.33-.62 1.13-1.27 2.32-1.27 2.48 0 2.94 1.63 2.94 3.76v4.46z" />
              </svg>
            </a>
            <a href="https://wa.me/963123456789" className="text-gray-300 hover:text-white">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-300">
        <p>© {new Date().getFullYear()} عقارات العرب. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  </footer>
  )
}

export default Footer
