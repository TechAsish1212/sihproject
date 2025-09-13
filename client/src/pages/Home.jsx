// import React, { useRef } from "react";
// import { FaCloudSun, FaRobot } from "react-icons/fa";
// import { MdTranslate } from "react-icons/md";
// import HowItWorks from "../components/HowItWorks";
// import Footer from "../components/Footer";
// import { useTranslation } from "react-i18next";
// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const { t } = useTranslation();
//   const featuresRef = useRef(null);
//   const navigate = useNavigate();

//   const scrollToFeatures = () => {
//     featuresRef.current.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <div className="pt-16">
//       {/* Hero Section */}
//       <section className="bg-gray-700 text-white flex flex-col items-center justify-center h-screen text-center">
//         <h1 className="text-4xl md:text-6xl font-bold mb-4">{t("hero_title")}</h1>
//         <p className="text-lg md:text-xl mb-6">{t("hero_sub")}</p>
//         <div className="space-x-4">
//           <button
//             onClick={() => {
//               const isLoggedIn = !!localStorage.getItem("token");
//               if (isLoggedIn) {
//                 navigate("/prediction");
//               } else {
//                 navigate("/login"); // redirect to login page
//               }
//             }}
//             className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-md font-semibold cursor-pointer"
//           >
//             {t("get_started")}
//           </button>
//           <button
//             onClick={scrollToFeatures}
//             className="border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-gray-800"
//           >
//             {t("learn_more")}
//           </button>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section ref={featuresRef} className="py-16 bg-gray-50">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("features_title")}</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
//           <div className="bg-white shadow-md rounded-2xl p-6 text-center">
//             <FaCloudSun className="text-green-700 text-4xl mx-auto mb-4" />
//             <h3 className="text-xl font-semibold mb-2">{t("feature1_title")}</h3>
//             <p className="text-gray-600">{t("feature1_desc")}</p>
//           </div>

//           <div className="bg-white shadow-md rounded-2xl p-6 text-center">
//             <FaRobot className="text-green-700 text-4xl mx-auto mb-4" />
//             <h3 className="text-xl font-semibold mb-2">{t("feature2_title")}</h3>
//             <p className="text-gray-600">{t("feature2_desc")}</p>
//           </div>

//           <div className="bg-white shadow-md rounded-2xl p-6 text-center">
//             <MdTranslate className="text-green-700 text-4xl mx-auto mb-4" />
//             <h3 className="text-xl font-semibold mb-2">{t("feature3_title")}</h3>
//             <p className="text-gray-600">{t("feature3_desc")}</p>
//           </div>
//         </div>
//       </section>

//       <section>
//         <HowItWorks />
//       </section>

//       <section>
//         <Footer />
//       </section>
//     </div>
//   );
// };

// export default Home;


import React, { useRef } from "react";
import { FaCloudSun, FaRobot } from "react-icons/fa";
import { MdTranslate } from "react-icons/md";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { t } = useTranslation();
  const featuresRef = useRef(null);
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    featuresRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gray-700 text-white flex flex-col items-center justify-center h-screen text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{t("hero_title")}</h1>
        <p className="text-lg md:text-xl mb-6">{t("hero_sub")}</p>
        <div className="space-x-4">
          {/* Get Started */}
          <button
            onClick={() => {
              const isLoggedIn = !!localStorage.getItem("token");
              if (isLoggedIn) {
                navigate("/prediction");
              } else {
                navigate("/login");
              }
            }}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-md font-semibold cursor-pointer"
          >
            {t("get_started")}
          </button>

          {/* Learn More */}
          <button
            onClick={scrollToFeatures}
            className="border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-gray-800"
          >
            {t("learn_more")}
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-16 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("features_title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <FaCloudSun className="text-green-700 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">{t("feature1_title")}</h3>
            <p className="text-gray-600">{t("feature1_desc")}</p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <FaRobot className="text-green-700 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">{t("feature2_title")}</h3>
            <p className="text-gray-600">{t("feature2_desc")}</p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <MdTranslate className="text-green-700 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">{t("feature3_title")}</h3>
            <p className="text-gray-600">{t("feature3_desc")}</p>
          </div>
        </div>
      </section>

      <section>
        <HowItWorks />
      </section>

      <section>
        <Footer />
      </section>

      {/* Floating AI Button - Bottom Right */}
      <button
        onClick={() => navigate("/ai-assistant")}
        className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center cursor-pointer"
      >
        <FaRobot className="text-2xl" />
      </button>
    </div>
  );
};

export default Home;
