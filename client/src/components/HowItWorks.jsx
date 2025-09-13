// import React from "react";

// const HowItWorks = () => {
//   return (
//     <section className="bg-gray-50 py-16">
//       <div className="max-w-6xl mx-auto px-6 lg:px-12">
//         {/* Section Title */}
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
//           How It Works
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           {/* Left Side - Image */}
//           <div className="flex justify-center">
//             <img
//               src="https://media.istockphoto.com/id/1330214199/photo/indian-farmer-busy-using-mobile-phone-while-sitting-in-between-the-crop-seedlings-inside.jpg?s=612x612&w=0&k=20&c=PmGOwjZlQdOhETmjVwBoT4thL3mJn3VfEm5q9doj4aU="
//               alt="Farmer using mobile"
//               className="rounded-lg shadow-md w-full md:w-[90%] object-cover"
//             />
//           </div>

//           {/* Right Side - Steps */}
//           <div className="space-y-8">
//             {/* Step 1 */}
//             <div className="flex items-start space-x-4">
//               <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
//                 1
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">
//                   Input Your Data
//                 </h3>
//                 <p className="text-gray-600">
//                   Enter your farm details, soil information, and resource
//                   availability through our simple interface.
//                 </p>
//               </div>
//             </div>

//             {/* Step 2 */}
//             <div className="flex items-start space-x-4">
//               <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
//                 2
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">
//                   AI Analysis
//                 </h3>
//                 <p className="text-gray-600">
//                   Our system analyzes your data along with satellite imagery,
//                   weather forecasts, and market trends.
//                 </p>
//               </div>
//             </div>

//             {/* Step 3 */}
//             <div className="flex items-start space-x-4">
//               <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
//                 3
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">
//                   Get Recommendations
//                 </h3>
//                 <p className="text-gray-600">
//                   Receive personalized crop recommendations with expected yield,
//                   profit margins, and sustainability scores.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;



// src/components/HowItWorks.js
import React from "react";
import { useTranslation } from "react-i18next";

const HowItWorks = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          {t("how_it_works")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img
              src="https://media.istockphoto.com/id/1330214199/photo/indian-farmer-busy-using-mobile-phone-while-sitting-in-between-the-crop-seedlings-inside.jpg?s=612x612&w=0&k=20&c=PmGOwjZlQdOhETmjVwBoT4thL3mJn3VfEm5q9doj4aU="
              alt="Farmer using mobile"
              className="rounded-lg shadow-md w-full md:w-[90%] object-cover"
            />
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {t("step1_title")}
                </h3>
                <p className="text-gray-600">{t("step1_desc")}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {t("step2_title")}
                </h3>
                <p className="text-gray-600">{t("step2_desc")}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white font-bold rounded-full">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {t("step3_title")}
                </h3>
                <p className="text-gray-600">{t("step3_desc")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
