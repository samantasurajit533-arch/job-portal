import React from "react";
import Short from "../Findjobs/Short";
import TalentCard from "./TalentCard";
import talents from "../data/TentsData"; // <-- imported data list

const Talent = () => {
  return (
    <div className="px-5 py-5">
      <div className="flex justify-between">
        <div className="font-semibold text-lg text-white">
          Recommended Talents
        </div>
        <Short />
      </div>

      <div className="mt-10 flex flex-wrap gap-20">
        {talents.map((talent, index) => (
          <TalentCard key={index} {...talent} />
        ))}
      </div>
    </div>
  );
};

export default Talent;
