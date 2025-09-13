// src/components/Layout.jsx
import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main> {/* pushes content below navbar */}
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
