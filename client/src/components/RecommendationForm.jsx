// src/components/RecommendationForm.jsx
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaRobot } from "react-icons/fa";

const RecommendationForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    location: "",
    farmSize: "",
    soilType: "Sandy",
    waterSource: "Rainfall",
    previousCrops: "",
    resources: [],
    file: null,
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        const updatedResources = checked
          ? [...prev.resources, value]
          : prev.resources.filter((res) => res !== value);
        return { ...prev, resources: updatedResources };
      });
    } else if (type === "file") {
      setFormData((prev) => ({ ...prev, file: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Mock AI API response
    setTimeout(() => {
      setPrediction({
        crops: ["Rice", "Maize"],
        expectedYield: "5 tons/acre",
        profitMargin: "20%",
        sustainabilityScore: "High",
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-center mb-6">{t("recom_title")}</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Farm Location & Size */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t("farm_location")}</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder={t("farm_location")}
              className="mt-1 w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t("farm_size")}</label>
            <input
              type="number"
              name="farmSize"
              value={formData.farmSize}
              onChange={handleChange}
              placeholder="e.g. 5"
              className="mt-1 w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        {/* Soil Type & Water Source */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t("soil_type")}</label>
            <select
              name="soilType"
              value={formData.soilType}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
            >
              <option>Sandy</option>
              <option>Loamy</option>
              <option>Clay</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t("water_source")}</label>
            <select
              name="waterSource"
              value={formData.waterSource}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
            >
              <option>Rainfall</option>
              <option>Irrigation</option>
              <option>Groundwater</option>
            </select>
          </div>
        </div>

        {/* Previous Crops */}
        <div>
          <label className="block text-sm font-medium text-gray-700">{t("previous_crops")}</label>
          <input
            type="text"
            name="previousCrops"
            value={formData.previousCrops}
            onChange={handleChange}
            placeholder="e.g. rice, wheat"
            className="mt-1 w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700">{t("upload")}</label>
          <input
            type="file"
            name="file"
            onChange={handleChange}
            className="mt-1 w-full text-gray-700"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            {loading ? t("loading") : t("submit")}
          </button>
        </div>
      </form>

      {/* Prediction Results */}
      {prediction && (
        <div className="mt-6 p-4 bg-green-100 rounded-md">
          <h2 className="text-xl font-bold mb-2">{t("recommendation_result")}</h2>
          <p><strong>{t("crops")}:</strong> {prediction.crops.join(", ")}</p>
          <p><strong>{t("expected_yield")}:</strong> {prediction.expectedYield}</p>
          <p><strong>{t("profit_margin")}:</strong> {prediction.profitMargin}</p>
          <p><strong>{t("sustainability_score")}:</strong> {prediction.sustainabilityScore}</p>
        </div>
      )}

      <button
              onClick={() => navigate("/ai-assistant")}
              className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center cursor-pointer"
            >
              <FaRobot className="text-2xl" />
            </button>
    </div>
  );
};

export default RecommendationForm;
