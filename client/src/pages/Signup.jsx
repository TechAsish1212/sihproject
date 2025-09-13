import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const Signup = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        // ✅ Save user + token
        localStorage.setItem("user", JSON.stringify(data.newUser));
        if (data.token) localStorage.setItem("token", data.token);

        setMessage({ type: "success", text: data.message });
        setTimeout(() => (window.location.href = "/"), 1000);
      } else {
        setMessage({ type: "error", text: data.message });
      }
    } catch (err) {
      console.error("Signup error:", err);
      setMessage({ type: "error", text: "Something went wrong!" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20 pb-10">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden">
        
        {/* Left Image Section */}
        <div className="md:w-1/2 hidden md:block">
          <img
            src="https://as1.ftcdn.net/jpg/03/88/54/50/1000_F_388545000_s4RsrD79y9GA04jkCsM8SX3wOaO9nSOW.jpg"
            alt={t("signup_image_alt")}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form Section */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-green-700 mb-6">{t("signup")}</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">{t("name")}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("enter_name")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">{t("username")}</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder={t("enter_username")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">{t("password")}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={t("enter_password")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              {t("signup")}
            </button>
          </form>

          {message && (
            <p
              className={`mt-4 text-center ${
                message.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message.text}
            </p>
          )}

          <p className="mt-6 text-gray-600 text-center">
            {t("already_have_account")}{" "}
            <a href="/login" className="text-green-600 hover:underline">
              {t("login")}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
