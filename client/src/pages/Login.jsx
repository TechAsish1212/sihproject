// import React from "react";
// import { useTranslation } from "react-i18next";

// const Login = () => {
//   const { t } = useTranslation();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: Add your login API call here
//     console.log("Login submitted");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
//         {/* Heading */}
//         <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
//           {t("login")}
//         </h2>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-5">
//           {/* Email */}
//           <div>
//             <label
//               htmlFor="email"
//               className="block text-sm font-medium text-gray-700"
//             >
//               {t("email")}
//             </label>
//             <input
//               type="email"
//               id="email"
//               required
//               placeholder={t("email_placeholder")}
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium text-gray-700"
//             >
//               {t("password")}
//             </label>
//             <input
//               type="password"
//               id="password"
//               required
//               placeholder={t("password_placeholder")}
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
//             />
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
//           >
//             {t("login")}
//           </button>
//         </form>

//         {/* Footer */}
//         <p className="mt-6 text-center text-sm text-gray-600">
//           {t("no_account")}{" "}
//           <a href="/signup" className="text-green-600 hover:underline">
//             {t("signup")}
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { motion } from "framer-motion";

// const Login = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });

//   const [error, setError] = useState("");

//   // handle form changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // handle submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await fetch("http://localhost:3000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setError(data.message || t("login_failed"));
//         return;
//       }

//       // Save user & token safely
//       if (data.user && data.token) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//         localStorage.setItem("token", data.token);
//       }

//       navigate("/"); // go home
//       window.location.reload(); // refresh navbar
//     } catch (err) {
//       setError(t("network_error"));
//     }
//   };

//   return (
//     <section className="min-h-screen flex items-center justify-center bg-gray-50 pt-24 pb-12">
//       <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">
//         {/* Left Side - Image */}
//         <div className="md:w-1/2 hidden md:block">
//           <img
//             src="https://as1.ftcdn.net/jpg/03/88/54/50/1000_F_388545000_s4RsrD79y9GA04jkCsM8SX3wOaO9nSOW.jpg"
//             alt={t("login_image_alt")}
//             className="h-full w-full object-cover"
//           />
//         </div>

//         {/* Right Side - Login Form */}
//         <motion.div
//           className="md:w-1/2 w-full flex flex-col justify-center p-8"
//           initial={{ x: 100, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
//             {t("login")}
//           </h2>

//           {/* Error Message */}
//           {error && (
//             <p className="text-red-600 mb-4 text-center font-medium">{error}</p>
//           )}

//           <form className="space-y-5" onSubmit={handleSubmit}>
//             {/* Username */}
//             <div>
//               <label className="block text-gray-700 mb-1">{t("username")}</label>
//               <input
//                 type="text"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 placeholder={t("enter_username")}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//                 required
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-gray-700 mb-1">{t("password")}</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder={t("enter_password")}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//                 required
//               />
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
//             >
//               {t("login")}
//             </button>
//           </form>

//           {/* Signup Link */}
//           <p className="text-center text-gray-600 mt-6">
//             {t("no_account")}{" "}
//             <a
//               href="/signup"
//               className="text-green-600 font-semibold hover:underline"
//             >
//               {t("signup")}
//             </a>
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Login;




import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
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
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Save user & token to localStorage
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);

        setMessage({ type: "success", text: t("login_success") });

        // 🔹 Dispatch a storage event manually to trigger Navbar update in same tab
        window.dispatchEvent(new Event("storage"));

        // 🔹 Redirect to home after 1s
        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage({ type: "error", text: data.message });
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage({ type: "error", text: t("something_wrong") });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 pt-24 pb-12">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Left Image */}
        <div className="md:w-1/2 hidden md:block">
          <img
            src="https://as1.ftcdn.net/jpg/03/88/54/50/1000_F_388545000_s4RsrD79y9GA04jkCsM8SX3wOaO9nSOW.jpg"
            alt={t("login_image_alt")}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Form */}
        <motion.div
          className="md:w-1/2 w-full flex flex-col justify-center p-8"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
            {t("login")}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-gray-700 mb-1">{t("username")}</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder={t("enter_username")}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-1">{t("password")}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={t("enter_password")}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              {t("login")}
            </button>

            {/* Message */}
            {message && (
              <p
                className={`mt-4 text-center ${
                  message.type === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {message.text}
              </p>
            )}
          </form>

          {/* Signup Link */}
          <p className="text-center text-gray-600 mt-6">
            {t("no_account")}{" "}
            <a href="/signup" className="text-green-600 font-semibold hover:underline">
              {t("signup")}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Login;
