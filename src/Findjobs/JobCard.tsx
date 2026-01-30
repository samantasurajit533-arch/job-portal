import { Divider, Progress } from "@mantine/core";
import { Link } from "react-router-dom";
import { IconBookmark, IconClockHour3, IconCheck } from "@tabler/icons-react";

const JobCard = ({
  Jobtitle,
  company,
  companyLogo,
  applications,
  experience,
  JobType,
  location,
  description,
  matchPercent = 0,
  matchedSkills = [],
  package: salary,
  postdatedago,
}: any) => {
  return (
    <Link
      to="/jobs"
      className="bg-gray-700 p-4 w-72 flex flex-col gap-3 rounded-xl
      hover:shadow-[0_0_5px_1px_yellow] !shadow-yellow-500
      transition duration-300 ease-in-out"
    >
      {/* Top Section */}
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-gray-900 rounded-md">
            <img
              className="h-7"
              src={`/icons/${companyLogo}.png`}
              alt={company}
            />
          </div>

          <div>
            <div className="font-semibold">{Jobtitle}</div>
            <div className="text-xs text-gray-300">
              {company} • {applications} Applications
            </div>
          </div>
        </div>

        <IconBookmark className="cursor-pointer text-gray-300" />
      </div>

      {/* Tags */}
      <div
        className="flex gap-2 [&>div]:py-1 [&>div]:px-2
        [&>div]:bg-gray-800 [&>div]:text-yellow-500
        [&>div]:rounded text-xs"
      >
        <div>{experience}</div>
        <div>{JobType}</div>
        <div>{location}</div>
      </div>

      {/* Description */}
      <p className="line-clamp-3 text-xs text-justify text-gray-400">
        {description}
      </p>

      {/* Job Match Section */}
      <div className="bg-gray-800 p-2 rounded-md">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-300 font-medium">Job Match</span>
          <span className="text-yellow-400 font-semibold">
            {matchPercent}% Match
          </span>
        </div>

        <Progress value={matchPercent} size="sm" color="yellow" />

        {matchedSkills.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {matchedSkills.map((skill: string, index: number) => (
              <div
                key={index}
                className="flex items-center gap-1 bg-gray-700
                text-green-400 px-2 py-[2px] rounded text-[10px]"
              >
                <IconCheck size={12} />
                {skill}
              </div>
            ))}
          </div>
        )}
      </div>

      <Divider size="xs" mx="md" />

      {/* Bottom Section */}
      <div className="flex justify-between">
        <div className="font-semibold text-gray-300">₹ {salary}</div>

        <div className="flex gap-1 text-xs items-center text-gray-300">
          <IconClockHour3 className="h-5 w-5" stroke={1.5} />
          {postdatedago} days ago
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
