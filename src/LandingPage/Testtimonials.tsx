import { Avatar, Rating } from "@mantine/core";
import React from "react";

const Testimonials = () => {
  const data = [
    {
      name: "Surajit Samanta",
      rating: 3.5,
      image: "/avatar1.png",
      desc: "Amazing platform! Very easy to use and helps me find jobs quickly.",
    },
    {
      name: "Amit Verma",
      rating: 4.5,
      image: "/avatar.png",
      desc: "Great experience! I found my first internship here.",
    },
    {
      name: "Sneha Roy",
      rating: 5,
      image: "/avatar4.png",
      desc: "The best job portal I have ever used. Highly recommended!",
    },
    {
      name: "Rahul Singh",
      rating: 3,
      image: "/avatar2.png",
      desc: "Good features. Could improve speed a bit, but overall nice!",
    },
  ];

  return (
    <section className="mt-20 pb-10 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-10 text-gray-100">
        What <span className="text-yellow-300">users</span> say about us
      </h2>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 bg-gray-900 border border-yellow-400 p-5 rounded-xl 
                       hover:shadow-yellow-400/40 hover:shadow-lg transition duration-300"
          >
            {/* User Info */}
            <div className="flex gap-3 items-center">
              <Avatar src={item.image} alt={item.name} radius="xl" size="md" />

              <div>
                <div className="text-base sm:text-lg text-amber-50 font-semibold">
                  {item.name}
                </div>
                <Rating value={item.rating} fractions={2} readOnly size="sm" />
              </div>
            </div>

            {/* Feedback */}
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
