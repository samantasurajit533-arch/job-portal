import {
  IconBriefcase,
  IconMapPin,
  IconTimeline,
  IconClock,
} from "@tabler/icons-react";
import MultiInput from "./MultiInput";
import { Slider } from "@mantine/core";
import { useState } from "react";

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
  experience: ["Entry Level", "Junior", "Mid Level", "Senior", "Expert"],
  jobType: ["Full Time", "Part Time", "Contract", "Internship", "Remote"],
};

const JobFilters = () => {
  // Salary stored in LPA
  const [salary, setSalary] = useState<[number, number]>([1, 10]);

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 text-white w-full max-w-7xl mx-auto mt-5 px-4">
      {/* Job Title */}
      <div className="flex-1">
        <MultiInput
          placeholder="Job Title..."
          icon={<IconBriefcase size={18} />}
          dataList={datasets.jobTitle}
        />
      </div>

      {/* Location */}
      <div className="flex-1">
        <MultiInput
          placeholder="Location..."
          icon={<IconMapPin size={18} />}
          dataList={datasets.location}
        />
      </div>

      {/* Experience */}
      <div className="flex-1">
        <MultiInput
          placeholder="Experience..."
          icon={<IconTimeline size={18} />}
          dataList={datasets.experience}
        />
      </div>

      {/* Job Type */}
      <div className="flex-1">
        <MultiInput
          placeholder="Job Type..."
          icon={<IconClock size={18} />}
          dataList={datasets.jobType}
        />
      </div>

      {/* Salary Range */}
      <div className="w-64 text-white">
        <p className="mb-1 text-sm text-yellow-400 font-semibold">
          Salary: {salary[0]} LPA - {salary[1]} LPA
        </p>

        <Slider
          value={salary}
          onChange={(val) => setSalary(val as [number, number])} // LIVE update
          min={1}
          max={200}
          step={1}
          range
          color="yellow"
          size="sm"
          thumbSize={16}
          withinPortal={false}
        />

        <div className="flex justify-between text-gray-300 text-xs mt-1">
          <span>1 LPA</span>
          <span>200 LPA</span>
        </div>
      </div>
    </div>
  );
};

export default JobFilters;
