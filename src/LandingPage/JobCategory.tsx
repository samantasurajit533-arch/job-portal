import React from "react";
import { Carousel } from "@mantine/carousel";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

const categoryList = [
  {
    name: "Business Analytics",
    image: "/Categories/business.png",
    jobs: "1.1K+ new jobs posted",
    desc: "Analyze business data to improve strategy and performance.",
  },
  {
    name: "Cloud Computing",
    image: "/Categories/cloud.png",
    jobs: "1.2K+ new jobs posted",
    desc: "Work with AWS, Azure, and Google Cloud platforms.",
  },
  {
    name: "Customer Support",
    image: "/Categories/customer.png",
    jobs: "600+ new jobs posted",
    desc: "Assist customers through email, chat, and phone.",
  },
  {
    name: "Cyber Security",
    image: "/Categories/cyber.png",
    jobs: "800+ new jobs posted",
    desc: "Protect systems, networks, and data from cyber threats.",
  },
  {
    name: "Data Science",
    image: "/Categories/data.png",
    jobs: "1.5K+ new jobs posted",
    desc: "AI, ML, and data analytics roles.",
  },
  {
    name: "Digital Marketing",
    image: "/Categories/digital.png",
    jobs: "1K+ new jobs posted",
    desc: "Explore digital ads, SEO, and social media marketing roles.",
  },
  {
    name: "Finance & Banking",
    image: "/Categories/finance.png",
    jobs: "1K+ new jobs posted",
    desc: "Roles in investment, accounting, and financial analysis.",
  },
  {
    name: "Graphic Designing",
    image: "/Categories/graph.png",
    jobs: "900+ new jobs posted",
    desc: "Creative UI/UX & graphic design opportunities.",
  },
  {
    name: "Human Resources",
    image: "/Categories/hr.png",
    jobs: "650+ new jobs posted",
    desc: "Manage hiring, training, and organizational development.",
  },
  {
    name: "Sales & Marketing",
    image: "/Categories/marketing.png",
    jobs: "1.8K+ new jobs posted",
    desc: "Lead generation, brand promotion, and client engagement.",
  },
  {
    name: "Mobile App Development",
    image: "/Categories/mobile.png",
    jobs: "700+ new jobs posted",
    desc: "Develop Android and iOS mobile applications.",
  },
  {
    name: "Project Management",
    image: "/Categories/project.png",
    jobs: "900+ new jobs posted",
    desc: "Plan, execute, and deliver business projects efficiently.",
  },
  {
    name: "Web Development",
    image: "/Categories/web.png",
    jobs: "2K+ new jobs posted",
    desc: "Frontend, backend, and full-stack developer jobs.",
  },
  {
    name: "Content Writing",
    image: "/Categories/writing.png",
    jobs: "500+ new jobs posted",
    desc: "Creative writing, blogs, SEO content, and storytelling.",
  },
];

const JobCategory = () => {
  return (
    <section className="mt-20 pb-10">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-gray-100 mb-3">
        Browse <span className="text-yellow-400">Job</span> Categories
      </h2>

      <p className="text-sm sm:text-base md:text-lg text-gray-300 text-center max-w-2xl mx-auto mb-10 px-4">
        Explore diverse job opportunities tailored to your skills. Start your
        career journey today!
      </p>

      {/* Carousel */}
      <Carousel
        slideSize="90%"
        breakpoints={[
          { maxWidth: "sm", slideSize: "90%", slideGap: "md" },
          { maxWidth: "md", slideSize: "45%", slideGap: "lg" },
          { minWidth: "md", slideSize: "22%", slideGap: "lg" },
        ]}
        align="center"
        loop
        dragFree={false}
        height="auto"
        className="[&_button]:!bg-amber-300 [&_button]:!border-none focus-visible:[&_button]:!outline-none"
        nextControlIcon={
          <IconArrowRight className="h-7 w-7 text-gray-900" />
        }
        previousControlIcon={
          <IconArrowLeft className="h-7 w-7 text-gray-900" />
        }
      >
        {categoryList.map((category, index) => (
          <Carousel.Slide key={index}>
            <div className="flex flex-col items-center gap-3 border border-amber-400 p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition duration-300 cursor-pointer h-full">
              <div className="p-3 bg-amber-300 rounded-full">
                <img
                  className="h-8 w-8 object-contain"
                  src={category.image}
                  alt={category.name}
                />
              </div>

              <h3 className="text-gray-100 text-lg font-semibold text-center">
                {category.name}
              </h3>

              <p className="text-sm text-gray-400 text-center">
                {category.desc}
              </p>

              <span className="text-yellow-300 text-sm font-medium">
                {category.jobs}
              </span>
            </div>
          </Carousel.Slide>
        ))}
      </Carousel>
    </section>
  );
};

export default JobCategory;
