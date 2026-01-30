import { Button, TextInput } from "@mantine/core";
import React from "react";

const Subscribe = () => {
  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 
                      bg-gray-700 rounded-2xl p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-100 text-center md:text-left md:w-1/2">
          Never miss any <span className="text-yellow-300">job updates</span>
        </h2>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto bg-gray-600 px-4 py-3 rounded-xl">
          <TextInput
            className="w-full sm:w-72"
            variant="unstyled"
            placeholder="your@email.com"
            size="md"
          />

          <Button
            size="md"
            color="yellow"
            className="!text-black font-semibold w-full sm:w-auto"
          >
            Subscribe
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Subscribe;
