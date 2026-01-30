import { Avatar } from "@mantine/core";
import React from "react";

const steps = [
  {
    id: 1,
    title: "Build Your Resume",
    desc: "Create an impressive resume that highlights your skills and achievements.",
    image: "images/icons/resume.png",
  },
  {
    id: 2,
    title: "Apply for Jobs",
    desc: "Find and apply for thousands of jobs that match your profile.",
    image: "images/icons/apply.png",
  },
  {
    id: 3,
    title: "Get Hired",
    desc: "Connect with employers, crack interviews, and start your career journey.",
    image: "images/icons/Hired.png",
  },
];

const Working = () => {
  return (
    <section className="mt-20 pb-10 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-3 text-gray-100">
        How it <span className="text-yellow-300">Works</span>
      </h2>

      <p className="text-sm sm:text-base md:text-lg text-gray-300 text-center max-w-2xl mx-auto mb-12">
        Effortlessly navigate through the process and land your dream job.
      </p>

      {/* Content */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-14">
        
        {/* Left Image */}
        <div className="relative w-full lg:w-1/2 flex justify-center">
          <img
            src="Girl1.png"
            alt="working process"
            className="w-full max-w-sm sm:max-w-md lg:max-w-lg object-contain"
          />

          {/* Floating Card (desktop only) */}
          <div className="hidden lg:flex absolute top-[20%] -right-16 w-44 flex-col items-center gap-1 
                          border border-amber-300 rounded-xl py-3 
                          backdrop-blur-md bg-gray-900/40">
            <Avatar size="lg" src="avatar.png" />
            <div className="text-sm font-semibold text-gray-200">
              Complete your profile
            </div>
            <div className="text-xs text-gray-300">70% completed</div>
          </div>
        </div>

        {/* Steps */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex gap-5 items-start bg-gray-900/60 p-4 rounded-xl border border-gray-800"
            >
              <div className="p-3 bg-amber-200 rounded-full shrink-0">
                <img
                  className="h-8 w-8 sm:h-10 sm:w-10"
                  src={step.image}
                  alt={step.title}
                />
              </div>

              <div>
                <h3 className="text-gray-200 text-base sm:text-lg font-semibold">
                  {step.id}. {step.title}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Working;
