// import React, { useState, useEffect } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [user, setUser] = useState(null); // store logged-in user
//   const { t, i18n } = useTranslation();

//   // useEffect(() => {
//   //   const storedUser = localStorage.getItem("user");
//   //   if (storedUser) {
//   //     setUser(JSON.parse(storedUser));
//   //   }

//   //   // Listen to storage changes (triggered by login/logout)
//   //   const handleStorageChange = () => {
//   //     const updatedUser = localStorage.getItem("user");
//   //     setUser(updatedUser ? JSON.parse(updatedUser) : null);
//   //   };

//   //   window.addEventListener("storage", handleStorageChange);

//   //   return () => {
//   //     window.removeEventListener("storage", handleStorageChange);
//   //   };
//   // }, []);


//   useEffect(() => {
//   const loadUser = () => {
//     try {
//       const storedUser = localStorage.getItem("user");
//       if (storedUser) {
//         setUser(JSON.parse(storedUser));
//       } else {
//         setUser(null);
//       }
//     } catch (error) {
//       console.error("Failed to parse user from localStorage:", error);
//       setUser(null);
//     }
//   };

//   loadUser();

//   const handleStorageChange = () => {
//     loadUser();
//   };

//   window.addEventListener("storage", handleStorageChange);

//   return () => {
//     window.removeEventListener("storage", handleStorageChange);
//   };
// }, []);


//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
//   const toggleDropdown = (dropdown) => {
//     setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
//   };

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     setActiveDropdown(null);
//     setIsMenuOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   const navItems = [
//     { name: t("home"), path: "/" },
//     {
//       name: t("languages"),
//       path: "#",
//       dropdown: [
//         { name: "English", icon: "🌱", lng: "en" },
//         { name: "हिंदी", icon: "🛒", lng: "hi" },
//         { name: "বাংলা", icon: "📚", lng: "bn" },
//       ],
//     },
//     { name: t("about"), path: "/about" },
//   ];

//   return (
//     <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/" className="flex items-center">
//               <span className="text-green-600 text-2xl">🌱</span>
//               <span className="ml-2 text-xl font-bold text-green-800">
//                 AgriConnect Hub
//               </span>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-1">
//             {navItems.map((item) => (
//               <div key={item.name} className="relative">
//                 {item.dropdown ? (
//                   <>
//                     <button
//                       onClick={() => toggleDropdown(item.name)}
//                       className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     >
//                       {item.name} ⬇
//                     </button>
//                     {activeDropdown === item.name && (
//                       <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1">
//                         <div className="py-1">
//                           {item.dropdown.map((dropdownItem) => (
//                             <button
//                               key={dropdownItem.lng}
//                               onClick={() => changeLanguage(dropdownItem.lng)}
//                               className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:text-green-600 hover:bg-green-50"
//                             >
//                               <span className="mr-2">{dropdownItem.icon}</span>
//                               {dropdownItem.name}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </>
//                 ) : (
//                   <NavLink
//                     to={item.path}
//                     className={({ isActive }) =>
//                       `px-3 py-2 rounded-md text-sm font-medium ${
//                         isActive
//                           ? "text-green-600 bg-green-50"
//                           : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                       }`
//                     }
//                   >
//                     {item.name}
//                   </NavLink>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Auth/User Section (Desktop) */}
//           <div className="hidden md:flex items-center space-x-2">
//             {user ? (
//               <div className="relative">
//                 <button
//                   onClick={() => toggleDropdown("user")}
//                   className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold"
//                 >
//                   {user.name.charAt(0).toUpperCase()}
//                 </button>
//                 {activeDropdown === "user" && (
//                   <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1">
//                     <button
//                       onClick={handleLogout}
//                       className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-red-600 hover:bg-red-50"
//                     >
//                       {t("logout")}
//                     </button>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <>
//                 <NavLink
//                   to="/login"
//                   className="px-4 py-2 rounded-md text-sm font-medium text-green-600 border border-green-600 hover:bg-green-50"
//                 >
//                   {t("login")}
//                 </NavLink>
//                 <NavLink
//                   to="/signup"
//                   className="px-4 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700"
//                 >
//                   {t("signup")}
//                 </NavLink>
//               </>
//             )}
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="flex md:hidden items-center">
//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 hover:text-green-600 focus:outline-none"
//             >
//               {isMenuOpen ? "✖" : "☰"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white shadow-lg">
//           <div className="px-4 pt-2 pb-3 space-y-1">
//             {navItems.map((item) =>
//               item.dropdown ? (
//                 <div key={item.name}>
//                   <button
//                     onClick={() => toggleDropdown(item.name)}
//                     className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50"
//                   >
//                     {item.name} ⬇
//                   </button>
//                   {activeDropdown === item.name && (
//                     <div className="pl-4">
//                       {item.dropdown.map((dropdownItem) => (
//                         <button
//                           key={dropdownItem.lng}
//                           onClick={() => changeLanguage(dropdownItem.lng)}
//                           className="block w-full text-left px-3 py-2 rounded-md text-sm text-gray-700 hover:text-green-600 hover:bg-green-50"
//                         >
//                           <span className="mr-2">{dropdownItem.icon}</span>
//                           {dropdownItem.name}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <NavLink
//                   key={item.name}
//                   to={item.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={({ isActive }) =>
//                     `block px-3 py-2 rounded-md text-sm font-medium ${
//                       isActive
//                         ? "text-green-600 bg-green-50"
//                         : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     }`
//                   }
//                 >
//                   {item.name}
//                 </NavLink>
//               )
//             )}
//           </div>

//           <div className="px-4 pb-3 space-y-2">
//             {user ? (
//               <button
//                 onClick={handleLogout}
//                 className="block w-full text-center px-4 py-2 rounded-md text-sm font-medium bg-red-600 text-white hover:bg-red-700"
//               >
//                 {t("logout")}
//               </button>
//             ) : (
//               <>
//                 <NavLink
//                   to="/login"
//                   onClick={() => setIsMenuOpen(false)}
//                   className="block text-center px-4 py-2 rounded-md text-sm font-medium text-green-600 border border-green-600 hover:bg-green-50"
//                 >
//                   {t("login")}
//                 </NavLink>
//                 <NavLink
//                   to="/signup"
//                   onClick={() => setIsMenuOpen(false)}
//                   className="block text-center px-4 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700"
//                 >
//                   {t("signup")}
//                 </NavLink>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [user, setUser] = useState(null); // store logged-in user
  const { t, i18n } = useTranslation();

  // Load user from localStorage safely
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser && parsedUser.name ? parsedUser : null);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
        setUser(null);
      }
    };

    loadUser();

    // Listen for storage changes (login/logout in same tab)
    const handleStorageChange = () => loadUser();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setActiveDropdown(null);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: t("home"), path: "/" },
    {
      name: t("languages"),
      path: "#",
      dropdown: [
        { name: "English", lng: "en" },
        { name: "हिंदी", lng: "hi" },
        { name: "বাংলা", lng: "bn" },
      ],
    },
    { name: t("about"), path: "/about" },

  ];

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-green-600 text-2xl">🌱</span>
              <span className="ml-2 text-xl font-bold text-green-800">
                AgriConnect Hub
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 cursor-pointer"
                    >
                      {item.name} ⬇
                    </button>
                    {activeDropdown === item.name && (
                      <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1">
                        <div className="py-1">
                          {item.dropdown.map((dropdownItem) => (
                            <button
                              key={dropdownItem.lng}
                              onClick={() => changeLanguage(dropdownItem.lng)}
                              className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:text-green-600 hover:bg-green-50"
                            >
                              <span className="mr-2">{dropdownItem.icon}</span>
                              {dropdownItem.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md text-sm font-medium ${
                        isActive
                          ? "text-green-600 bg-green-50"
                          : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                )}
              </div>
            ))}
          </div>

          {/* Auth/User Section (Desktop) */}
          <div className="hidden md:flex items-center space-x-2">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("user")}
                  className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold cursor-pointer"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {activeDropdown === "user" && (
                  <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      {t("logout")}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium text-green-600 border border-green-600 hover:bg-green-50"
                >
                  {t("login")}
                </NavLink>
                <NavLink
                  to="/signup"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                >
                  {t("signup")}
                </NavLink>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-green-600 focus:outline-none"
            >
              {isMenuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 pt-2 pb-3 space-y-1">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.name}>
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50"
                  >
                    {item.name} ⬇
                  </button>
                  {activeDropdown === item.name && (
                    <div className="pl-4">
                      {item.dropdown.map((dropdownItem) => (
                        <button
                          key={dropdownItem.lng}
                          onClick={() => changeLanguage(dropdownItem.lng)}
                          className="block w-full text-left px-3 py-2 rounded-md text-sm text-gray-700 hover:text-green-600 hover:bg-green-50"
                        >
                          <span className="mr-2">{dropdownItem.icon}</span>
                          {dropdownItem.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-sm font-medium ${
                      isActive
                        ? "text-green-600 bg-green-50"
                        : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              )
            )}
          </div>

          <div className="px-4 pb-3 space-y-2">
            {user ? (
              <button
                onClick={handleLogout}
                className="block w-full text-center px-4 py-2 rounded-md text-sm font-medium bg-red-600 text-white hover:bg-red-700"
              >
                {t("logout")}
              </button>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-center px-4 py-2 rounded-md text-sm font-medium text-green-600 border border-green-600 hover:bg-green-50"
                >
                  {t("login")}
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-center px-4 py-2 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                >
                  {t("signup")}
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
