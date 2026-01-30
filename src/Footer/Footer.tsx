 import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandX,
  IconBriefcaseFilled,
  IconStack2Filled,
  IconStackFilled,
} from "@tabler/icons-react";
import React from "react";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();

  const footerData = [
    {
      title: "Product",
      links: ["Find Job", "Find Company", "Find Employee", "Post a Job"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Contact Us", "Blog"],
    },
    {
      title: "Support",
      links: ["Help Center", "Feedback", "FAQs", "Privacy Policy"],
    },
  ];

  if (location.pathname === "/sign-up") return null;

  return (
    <footer className="pt-16 pb-6 bg-gray-900 text-gray-300 rounded-t-2xl px-6 sm:px-10 lg:px-20">
      {/* Main Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Section */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-2xl font-bold">
            <IconStackFilled className="h-10 w-10 text-yellow-400" />
            <span className="text-yellow-400">JobStack</span>
          </div>

          <p className="text-sm text-gray-400 max-w-sm">
            Job portal with user profiles, skill updates, certifications,
            work experience and admin job postings.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 text-yellow-400">
            {[IconBrandFacebook, IconBrandInstagram, IconBrandX].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="bg-gray-800 p-2 rounded-full cursor-pointer 
                             hover:bg-gray-600 transition"
                >
                  <Icon size={18} />
                </div>
              )
            )}
          </div>
        </div>

        {/* Footer Links */}
        {footerData.map((section, index) => (
          <div key={index} className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-yellow-300">
              {section.title}
            </h3>

            {section.links.map((link, i) => (
              <span
                key={i}
                className="cursor-pointer text-sm hover:text-yellow-400 
                           hover:translate-x-1 transition duration-300"
              >
                {link}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 mt-10 border-t border-gray-700 pt-5 text-sm">
        © {new Date().getFullYear()} JobHook. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;