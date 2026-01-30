import React from "react";
import { companyData } from "../data/CompanyData";

const AboutComp = () => {
  return (
    <div className="flex flex-col gap-5">
      {Object.keys(companyData).map(
        (key, index) =>
          key !== "name" && (
            <div key={index}>
              <div className="text-xl mb-3 ml-4 font-semibold capitalize">
                {key}
              </div>

              {key !== "website" && (
                <div className="text-sm text-gray-300 text-justify flex gap-2 ml-4">
                  {key !== "specialties"
                    ? companyData[key]
                    : companyData[key].map((item, i) => (
                        <div key={i}>&bull; {item}</div>
                      ))}
                </div>
              )}

              {key === "website" && (
                <a
                  href={companyData[key]}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-yellow-300 ml-4"
                >
                  {companyData[key]}
                </a>
              )}
            </div>
          )
      )}
    </div>
  );
};

export default AboutComp;
