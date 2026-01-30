import { IconBriefcase, IconMapPin, IconTools, IconUserCircle } from "@tabler/icons-react";
import { RangeSlider, Input, Divider } from "@mantine/core";
import { useState } from "react";
import MultiInput from "../Findjobs/MultiInput";

const datasets = {
  jobTitle: [
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Product Manager",
    "React Developer",
    "Java Developer",
    "Full Stack Developer",
  ],
  location: [
    "Delhi",
    "Kolkata",
    "Mumbai",
    "Hyderabad",
    "Bangalore",
    "Chennai",
    "Pune",
  ],
  skills: ["Frontend", "Backend", "Data Science", "DevOps", "Cloud", "ML"],
};

const JobFilters = () => {
  const [salary, setSalary] = useState<[number, number]>([400000, 1200000]);

  return (
    <div className="w-full max-w-7xl  mx-auto px-4 mt-5 text-white">

      {/* Filters Row */}
      <div className="flex flex-wrap items-center  justify-between gap-3">

        {/* Talent Name */}
        <div className="flex items-center bg-black border border-gray-500 rounded-lg px-3 py-2 flex-shrink-0 w-44">
          <div className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-300 mr-2">
  <IconUserCircle size={22} stroke={2}/>
</div>

          <Input
            placeholder="Talent Name..."
            variant="unstyled"
            className="[&_input]:!text-white [&_input]:!placeholder-gray-300"
          />
        </div>

        {/* Job Title */}
        <div className="flex-shrink-0 w-44">
          <MultiInput
            placeholder="Job Title..."
            icon={<IconBriefcase size={18} />}
            dataList={datasets.jobTitle}
          />
        </div>

        {/* Location */}
        <div className="flex-shrink-0 w-44">
          <MultiInput
            placeholder="Location..."
            icon={<IconMapPin size={18} />}
            dataList={datasets.location}
          />
        </div>

        {/* Skills */}
        <div className="flex-shrink-0 w-44">
          <MultiInput
            placeholder="Skills..."
            icon={<IconTools size={18} />}
            dataList={datasets.skills}
          />
        </div>

        {/* Salary Slider */}
        <div className="flex-shrink-0 w-56">
          <p className="text-sm font-semibold text-yellow-400 mb-1 text-center">
            Salary: <span>{(salary[0] / 100000).toFixed(1)} LPA</span> - <span>{(salary[1] / 100000).toFixed(1)} LPA</span>
          </p>
          <RangeSlider
            value={salary}
            onChange={setSalary}
            min={0}
            max={20000000}
            step={50000}
            color="yellow"
            size="sm"
            thumbSize={18}
          />
        </div>
      </div>

      {/* Divider below filters */}
      <Divider size="sm" className="mt-4 border-gray-500" />

    </div>
  );
};

export default JobFilters;
