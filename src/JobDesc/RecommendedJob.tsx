import React from 'react'
import JobCard from '../Findjobs/JobCard';
import Jobs from '../Findjobs/Jobs';
import jobList from '../data/jobData';

const RecommendedJob = () => {
  return (
    <><div className='px-16'>
      <div className="text-xl font-semibold  mb-5 items-center">Recommended Jobs</div>

      <div className="flex flex-col flex-wrap gap-5">
        {jobList.slice(0, 6).map((Jobs, index) => (
          <JobCard
            key={index}
            {...Jobs}   // ✅ PASS SINGLE TALENT OBJECT
          />
        ))}
      </div>
      </div>
    </>
  );
};
   
export default RecommendedJob