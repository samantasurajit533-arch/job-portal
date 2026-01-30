import React from "react";
import { NavLink } from "react-router-dom";

interface NavLinksProps {
  mobile?: boolean;
  onClick?: () => void;
}

const Navelinks = ({ mobile = false, onClick }: NavLinksProps) => {
  const links = [
    { name: "Find Job", url: "find-jobs" },
    { name: "Find Talent", url: "find-talent" },
    { name: "Post Job", url: "post-job" },
    { name: "Posted Job", url: "posted-job" },
    { name: "Job History", url: "job-history" },
    { name: "Sign Up", url: "sign-up" },
  ];

  return (
    <div
      className={`${
        mobile
          ? "flex flex-col gap-4"
          : "flex gap-8 h-full items-center"
      }`}
    >
      {links.map((link, index) => (
        <NavLink
          key={index}
          to={`/${link.url}`}
          onClick={onClick}
          className={({ isActive }) =>
            `
            transition-all duration-200
            ${
              mobile
                ? "py-3 px-4 rounded-lg text-lg"
                : "h-full flex items-center px-2 py-2 border-t-4"
            }
            ${
              isActive
                ? "text-yellow-400 border-yellow-400 bg-gray-800"
                : "text-white border-transparent hover:text-yellow-300 hover:bg-gray-800"
            }
            `
          }
        >
          {link.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Navelinks;
