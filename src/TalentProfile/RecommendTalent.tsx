import React from 'react';
import talents from '../data/TentsData';
import TalentCard from '../FindTalentPage/TalentCard';

const RecommendTalent = () => {
  return (
    <><div className='px-16'>
      <div className="text-xl font-semibold  mb-5 items-center">Recommended Talent</div>

      <div className="flex flex-col flex-wrap gap-5">
        {talents.slice(0, 4).map((talent, index) => (
          <TalentCard
            key={index}
            {...talent}   // ✅ PASS SINGLE TALENT OBJECT
          />
        ))}
      </div>
      </div>
    </>
  );
};

export default RecommendTalent;
