import { Avatar, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import React from "react";

const DremJob = () => {
  return (
    <section className="flex flex-col md:flex-row items-center px-4 sm:px-6 lg:px-16 py-12 gap-10">
      
      {/* Left Content */}
      <div className="flex flex-col w-full md:w-1/2 gap-4">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight text-gray-200">
          Stack your <span className="text-yellow-400">skills</span>, land your{" "}
          <span className="text-indigo-400">dream job</span> with{" "}
          <span className="text-green-400">JobStack</span>
        </h1>

        <p className="text-base sm:text-lg text-gray-300">
          Good life begins with a good company. Start exploring thousands of jobs
          in one place.
        </p>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <TextInput
            className="bg-gray-700 rounded-lg p-1 [&_input]:!text-gray-100"
            variant="unstyled"
            label="Job title"
            placeholder="Software Engineer"
          />

          <TextInput
            className="bg-gray-700 rounded-lg p-1 [&_input]:!text-gray-100"
            variant="unstyled"
            label="Job Type"
            placeholder="Full-time"
          />

          <button className="flex items-center justify-center h-[42px] sm:h-auto sm:w-16 bg-amber-400 text-gray-900 rounded-lg hover:bg-yellow-500 transition">
            <IconSearch className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center relative">
        <img
          src="Man3.png"
          alt="Job search"
          className="w-full max-w-md sm:max-w-lg md:max-w-xl"
        />

        {/* Right Floating Card (hide on mobile) */}
        <div className="hidden lg:block absolute -right-10 top-1/2 border border-yellow-400 rounded-lg p-3 backdrop-blur-md bg-black/30">
          <div className="text-center mb-1 text-sm text-gray-100">
            10k+ got jobs
          </div>
          <Avatar.Group>
            <Avatar src="avatar.png" />
            <Avatar src="avatar2.png" />
            <Avatar src="avatar1.png" />
            <Avatar>+9K</Avatar>
          </Avatar.Group>
        </div>

        {/* Left Floating Card (hide on mobile) */}
        <div className="hidden lg:block absolute -left-5 top-[26%] border border-yellow-400 rounded-lg p-3 backdrop-blur-md bg-black/30 flex flex-col gap-3">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 p-1 bg-gray-700 rounded-lg">
              <img src="/Google2.png" alt="google logo" />
            </div>
            <div className="text-sm text-gray-300">
              <div>Software Engineer</div>
              <div className="text-gray-400 text-xs">New York</div>
            </div>
          </div>
          <div className="flex gap-2 text-gray-300 text-xs">
            <span>1 day ago</span>
            <span>120 Applications</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DremJob;
