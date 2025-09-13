// import React from "react";
// import Footer from "../components/Footer";

// const About = () => {
//   return (
//     <section className="bg-gray-50 py-16">
//       <div className="max-w-6xl mx-auto px-6 lg:px-12">
//         {/* Heading */}
//         <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
//           About Us
//         </h2>
//         <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
//           At <span className="font-semibold text-green-700">AgriConnect Hub</span>,
//           we are committed to empowering farmers with technology-driven solutions.  
//           Our mission is to provide farmers with real-time insights, AI-powered 
//           recommendations, and multilingual support to make agriculture smarter, 
//           sustainable, and profitable.
//         </p>

//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           {/* Left - Image */}
//           <div className="flex justify-center">
//             <img
//               src="https://media.istockphoto.com/id/1291334092/photo/farmer-busy-checking-the-crop-yield-and-pests-by-using-mobile-phone-concept-of-farmer-using.jpg?s=612x612&w=0&k=20&c=iNt3RDjEGhRzkSNZMAbNNGIeR03DzmiRkr-m-pCFpCU="
//               alt="Farmers working"
//               className="rounded-lg shadow-lg w-full md:w-[90%] object-cover"
//             />
//           </div>

//           {/* Right - Content */}
//           <div className="space-y-6">
//             <div>
//               <h3 className="text-2xl font-semibold text-gray-800">
//                 🌱 Our Vision
//               </h3>
//               <p className="text-gray-600">
//                 To revolutionize agriculture by combining Artificial Intelligence,
//                 IoT, and satellite technologies, ensuring farmers have access to 
//                 data-driven decision-making tools that increase yield and reduce risks.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-2xl font-semibold text-gray-800">
//                 🤝 Our Mission
//               </h3>
//               <p className="text-gray-600">
//                 To provide easy-to-use digital tools that break language barriers,
//                 make smart recommendations, and support sustainable farming practices
//                 across diverse regions.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-2xl font-semibold text-gray-800">
//                 🚜 Why Choose Us
//               </h3>
//               <ul className="list-disc pl-6 text-gray-600">
//                 <li>AI-driven crop and soil recommendations</li>
//                 <li>Localized multilingual support</li>
//                 <li>Market and weather insights for better planning</li>
//                 <li>Focus on farmer-friendly, simple technology</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;



import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";

const About = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          {t("about")}
        </h2>

        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          {t("about_text_part1")}{" "}
          <span className="font-semibold text-green-700">AgriConnect Hub</span>,{" "}
          {t("about_text_part2")}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="flex justify-center">
            <img
              src="https://media.istockphoto.com/id/1291334092/photo/farmer-busy-checking-the-crop-yield-and-pests-by-using-mobile-phone-concept-of-farmer-using.jpg?s=612x612&w=0&k=20&c=iNt3RDjEGhRzkSNZMAbNNGIeR03DzmiRkr-m-pCFpCU="
              alt={t("about_image_alt")}
              className="rounded-lg shadow-lg w-full md:w-[90%] object-cover"
            />
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                🌱 {t("vision_title")}
              </h3>
              <p className="text-gray-600">{t("vision_desc")}</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                🤝 {t("mission_title")}
              </h3>
              <p className="text-gray-600">{t("mission_desc")}</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                🚜 {t("why_choose_title")}
              </h3>
              <ul className="list-disc pl-6 text-gray-600">
                <li>{t("why_choose_1")}</li>
                <li>{t("why_choose_2")}</li>
                <li>{t("why_choose_3")}</li>
                <li>{t("why_choose_4")}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
