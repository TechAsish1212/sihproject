  // // src/pages/Prediction.jsx
  // import React from "react";
  // import RecommendationForm from "../components/RecommendationForm";

  // const Prediction = () => {
  //   return (
  //     <div className="pt-16 px-4 md:px-8 min-h-screen bg-green-50 flex flex-col items-center">
  //       <RecommendationForm />
  //     </div>
  //   );
  // };

  // export default Prediction;



  // src/pages/Prediction.jsx
import React from "react";
import Navbar from "../components/Navbar"; // import Navbar
import RecommendationForm from "../components/RecommendationForm";

const Prediction = () => {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      {/* Navbar at top */}
      <Navbar />

      {/* Page content */}
      <main className="flex-grow pt-20 px-4 md:px-8 flex justify-center">
        <RecommendationForm />
      </main>
    </div>
  );
};

export default Prediction;

