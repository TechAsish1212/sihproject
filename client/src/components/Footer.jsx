// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-green-900 text-white py-10 px-4">
//       <div className="container mx-auto max-w-6xl">
//         <div className="flex flex-col md:flex-row justify-between">
//           {/* Brand Section */}
//           <div className="mb-8 md:mb-0 md:w-1/3">
//             <div className="flex items-center mb-4">
//               <span className='text-green-600 text-2xl'>🌱</span>
//               <h2 className="text-2xl font-bold">AgriConnect Hub</h2>
//             </div>
//             <p className="text-green-100 max-w-xs">
//               Empowering farmers with AI-driven insights for better agricultural decisions and sustainable farming practices.
//             </p>
//           </div>

//           {/* Quick Links Section */}
//           <div className="mb-8 md:mb-0">
//             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-green-100 hover:text-white transition-colors">Home</a></li>
//               <li><a href="#" className="text-green-100 hover:text-white transition-colors">Features</a></li>
//               <li><a href="#" className="text-green-100 hover:text-white transition-colors">Get Advice</a></li>
//               <li><a href="#" className="text-green-100 hover:text-white transition-colors">About Us</a></li>
//             </ul>
//           </div>

//           {/* Contact Section */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
//             <ul className="space-y-3">
//               <li className="flex items-start">
//                 <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                   <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                 </svg>
//                 <span className="text-green-100">info@agriadvisor.ai</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//                 </svg>
//                 <span className="text-green-100">+1 (555) 123-4567</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                 </svg>
//                 <span className="text-green-100">Agriculture Innovation Center, Suite 300</span>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Copyright Section */}
//         <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-200">
//           <p>© 2023 AgriAdvisor AI. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-green-900 text-white py-10 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Brand Section */}
          <div className="mb-8 md:mb-0 md:w-1/3">
            <div className="flex items-center mb-4">
              <span className="text-green-600 text-2xl">🌱</span>
              <h2 className="text-2xl font-bold">AgriConnect Hub</h2>
            </div>
            <p className="text-green-100 max-w-xs">
              {t("footer_text")}
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-lg font-semibold mb-4">{t("quick_links")}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-green-100 hover:text-white transition-colors">
                  {t("home")}
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100 hover:text-white transition-colors">
                  {t("features_title")}
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100 hover:text-white transition-colors">
                  {t("recom_title")}
                </a>
              </li>
              <li>
                <a href="/about" className="text-green-100 hover:text-white transition-colors">
                  {t("about")}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t("contact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-green-100">info@Agriconnecthub.ai</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="text-green-100">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-green-100">Agriculture Innovation Center, Suite 300</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-200">
          <p>{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
