import React from "react";
import Header from "./Header"; // your header code
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="pt-20"> {/* padding so content isn't under the fixed header */}
        <Outlet />
      </main>
    </>
  );
}
