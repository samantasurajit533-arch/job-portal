// src/Pages/HomePage.tsx
import React from "react";
import DremJob from "../LandingPage/DremJob";
import Companies from "../LandingPage/Companies";
import JobCategory from "../LandingPage/JobCategory";
import Working from "../LandingPage/Working";
import Testtimonials from "../LandingPage/Testtimonials";
import Suscribe from "../LandingPage/Suscribe";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <DremJob />
        <Companies />
        <JobCategory />
        <Working />
        <Testtimonials />
        <Suscribe />
      </div>
    </div>
  );
};

export default Homepage;
