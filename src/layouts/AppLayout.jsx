import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/custom/Header";

const AppLayout = () => {
  return (
    <div>
      <main className="container min-h-screen px-20 mx-auto">
        <Header />
        <Outlet />
      </main>
      <div className="p-10 text-xl text-center bg-gray-900 mt-10 text-white">
        Made with ❤️ by{" "}
        <a
          href="https://github.com/vishalgupta-02"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Vishal Gupta
        </a>
      </div>
    </div>
  );
};

export default AppLayout;
